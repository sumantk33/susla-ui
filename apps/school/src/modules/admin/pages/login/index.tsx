import {
  CookieUtils,
  FieldGroup,
  If,
  LoginLayout,
  Typography,
  useApi,
  useAppForm,
  useAPIContext,
  STATIC,
  LoadingButton,
  getToken,
} from "@core/ui";
import { adminLoginSchema, type AdminLoginSchemaType } from "./utils";
import { API_ROUTES } from "@/config/api-routes";
import { useNavigate, useSearchParams } from "react-router-dom";
import { PAGE_ROUTES } from "@/config/routes";
import { useDashboard } from "@/hooks/use-dashboard";
import { useEffect } from "react";

type LoginPayloadProps = {
  email: string;
  password: string;
  org_name: string;
};

type LoginResponseProps = {
  access_token?: string;
  message?: string;
};

const LoginForm = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { disableForceLogout, method, url } = API_ROUTES.AUTH.ADMIN_LOGIN;

  const { orgName } = useDashboard();

  const {
    apiCall: login,
    loading,
    error,
  } = useApi<LoginResponseProps, LoginPayloadProps>({
    url: url(),
    method: method,
    disableForceLogout: disableForceLogout,
  });

  const { tokenKey } = useAPIContext();

  const token = getToken(tokenKey);

  const redirectRoute = decodeURIComponent(
    searchParams.get(STATIC.REDIRECT_KEY) ?? ""
  );

  const form = useAppForm({
    defaultValues: {
      email: "",
      password: "",
    } satisfies AdminLoginSchemaType as AdminLoginSchemaType,
    validators: {
      onSubmit: adminLoginSchema,
    },
    onSubmit: async ({ value }) => {
      const payload = {
        email: value.email,
        password: value.password,
        org_name: orgName || 'cpps',
      };
      const { apiData, apiError } = await login({
        body: payload,
      });
      if (apiError) return;

      CookieUtils.setCookie(tokenKey, apiData?.access_token as string);
      navigate(redirectRoute || PAGE_ROUTES.ADMIN.DASHBOARD);
    },
  });

  useEffect(() => {
    if (token) {
      navigate(redirectRoute || PAGE_ROUTES.ADMIN.DASHBOARD);
    }
  }, [token, redirectRoute, navigate]);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        form.handleSubmit();
      }}
    >
      <FieldGroup className="grid grid-cols-1 gap-2">
        <form.AppField name="email">
          {(field) => (
            <field.Input
              label="Enter your email address to sign in"
              placeholder="your.email@gmail.com"
              labelClassName="text-muted-foreground"
            />
          )}
        </form.AppField>
        <form.AppField name="password">
          {(field) => (
            <field.Input
              label="Enter your password"
              placeholder="******"
              labelClassName="text-muted-foreground"
              type="password"
            />
          )}
        </form.AppField>
        <LoadingButton type="submit" className="mt-4" loading={loading}>
          Login
        </LoadingButton>
        <If test={!!error}>
          <Typography.error className="mt-2 mx-auto">{error}</Typography.error>
        </If>
      </FieldGroup>
    </form>
  );
};

const Login = () => {
  return (
    <LoginLayout subtitle="login to access the admin's dashboard.">
      <LoginForm />
    </LoginLayout>
  );
};

export default Login;
