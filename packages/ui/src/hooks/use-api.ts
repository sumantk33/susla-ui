import { STATIC } from "@/constants";
import axios, { AxiosError } from "axios";
import { useCallback, useContext, useState } from "react";
import { apiCache, generateApiCacheKey } from "@/lib/cache-utils";
import { CookieUtils, getToken } from "@/lib/cookie-utils";
import { APIContext } from "@/context/api-context";

export const REQ_TYPES = {
  GET: "get",
  POST: "post",
  PUT: "put",
  DELETE: "delete",
} as const;

type HttpMethod = (typeof REQ_TYPES)[keyof typeof REQ_TYPES];

interface ApiOptions<T> {
  body?: T;
  headers?: Record<string, string>;
  disableCache?: boolean;
  url?: string;
}

type UseApiProps = {
  url: string;
  method?: HttpMethod;
  isLoadingOnMount?: boolean;
  disableForceLogout?: boolean;
};

type ValidationErrorMessageType = {
  field: string;
  msg: string;
}[];

/**
 * Represents an error response from the API.
 */
interface ErrorResponseData {
  message?: string | ValidationErrorMessageType;

  // eslint-disable-next-line
  [key: string]: any;
}

const useAPIContext = () => {
  const apiContext = useContext(APIContext);

  if (apiContext === undefined) {
    throw new Error("useAPIContext must be used within an apiContextProvider");
  }

  return apiContext;
};

/**
 * Custom hook for making API requests.
 *
 * @template TResponse The expected response data type.
 * @template TRequest The request payload type (default is `undefined`).
 *
 * @param {UseApiProps} props - The API configuration options.
 * @returns {{
 *   data: TResponse | null;
 *   loading: boolean;
 *   error: string;
 *   apiCall: (options?: ApiOptions<TRequest>) => Promise<{ apiData: TResponse | null; apiError: string; }>;
 * }} API response state and the `apiCall` function to trigger requests.
 */
const useApi = <TResponse, TRequest = undefined>({
  url,
  isLoadingOnMount = false,
  method = REQ_TYPES.GET,
  disableForceLogout = false,
}: UseApiProps) => {
  const [data, setData] = useState<TResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(isLoadingOnMount);
  const [error, setError] = useState<string>("");

  const { redirectPath: baseRedirectPath, tokenKey } = useAPIContext();

  const apiCall = useCallback(
    async (options?: ApiOptions<TRequest>) => {
      let apiData: TResponse | null = null;
      let apiError: string = "";

      const cacheKey = generateApiCacheKey(url);
      if (apiCache.has(cacheKey) && !options?.disableCache) {
        /**
         * Retrieve the API response from the local cache
         */
        const cachedData = JSON.parse(apiCache.get(cacheKey) ?? "{}");
        apiData = cachedData as TResponse;
        setData(apiData);
        setLoading(false);
      } else {
        setLoading(true);
        setError("");

        try {
          const response = await axios({
            method,
            url: options?.url ?? url,
            headers: {
              "Content-Type": "application/json",
              ...(getToken(tokenKey)
                ? { Authorization: `Bearer ${getToken(tokenKey)}` }
                : {}),
              ...(options ? options.headers : {}),
            },
            data: options?.body ?? {},
            baseURL: "lol.com", // Todo: Need to update this
          });

          apiData = response.data as TResponse;
          setData(apiData);
          if (method === REQ_TYPES.GET) {
            apiCache.set(cacheKey, JSON.stringify(apiData));
          } else {
            /**
             * Invalidate the cache in case of any methods other than GET.
             * This is done so that local cache shoudn't serve invalid API response once the data has been updated.
             */
            apiCache.invalidate();
          }
        } catch (err) {
          if (axios.isAxiosError(err)) {
            const axiosError = err as AxiosError<ErrorResponseData>;
            const { response } = axiosError;

            if (
              (response?.status === 403 || response?.status === 401) &&
              !disableForceLogout
            ) {
              /**
               * Cookie expired or unauthorized access.
               */
              const { location } = window;
              const currentPath = `${location.pathname}${location.search}${location.hash}`;
              const redirectPath = currentPath
                ? `?${STATIC.REDIRECT_KEY}=${encodeURIComponent(currentPath)}`
                : "";
              CookieUtils.deleteCookie(tokenKey);
              window.location.href = `${baseRedirectPath}/${redirectPath}`;
            }

            const apiErrorMessageObj = response?.data
              ?.message as ValidationErrorMessageType;
            if (typeof apiErrorMessageObj === "string") {
              apiError = apiErrorMessageObj;
            } else {
              try {
                apiError = apiErrorMessageObj?.[0]?.field
                  ? `${apiErrorMessageObj?.[0]?.field} - ${apiErrorMessageObj?.[0]?.msg}`
                  : STATIC.GENERIC_ERROR;
                // eslint-disable-next-line @typescript-eslint/no-unused-vars
              } catch (err) {
                apiError = STATIC.GENERIC_ERROR;
              }
            }
          } else {
            apiError = STATIC.GENERIC_ERROR;
          }
          setError(apiError);
        } finally {
          setLoading(false);
        }
      }
      return { apiData, apiError };
    },
    [url, method, tokenKey, disableForceLogout, baseRedirectPath]
  );

  return { data, loading, error, apiCall };
};

export default useApi;
