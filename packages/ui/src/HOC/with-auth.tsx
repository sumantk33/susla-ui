import type { FC } from "react";
import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { STATIC } from "@/constants";
import { getToken } from "@/lib/cookie-utils";
import { useAPIContext } from "@/hooks/use-api-context";

/**
 * A higher-order component (HOC) that ensures authentication before rendering a component.
 * If the user is not authenticated, they are redirected to the login page.
 *
 * @template P - The props type of the wrapped component.
 * @param {FC<P>} WrappedComponent - The component that requires authentication.
 * @returns {FC<P>} A component that checks authentication before rendering the wrapped component.
 */
const withAuth = <P extends object>(WrappedComponent: FC<P>): FC<P> => {
  const AuthenticatedComponent: FC<P> = function AuthenticatedComponent(props) {
    const { tokenKey, redirectPath } = useAPIContext();
    const token = getToken(tokenKey);
    const location = useLocation();
    const navigate = useNavigate();

    const currentPath = `${location.pathname}${location.search}${location.hash}`;

    useEffect(() => {
      if (!token) {
        const searchParams = new URLSearchParams(location.search);
        const hasRedirectKey = searchParams.has(STATIC.REDIRECT_KEY);

        navigate(
          `${redirectPath}${
            currentPath && !hasRedirectKey
              ? `?${STATIC.REDIRECT_KEY}=${encodeURIComponent(currentPath)}`
              : ""
          }`
        );
      }
    }, [token, currentPath, navigate, redirectPath, location.search]);

    return <WrappedComponent {...props} />;
  };

  return AuthenticatedComponent;
};

export { withAuth };
