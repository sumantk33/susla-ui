import {
  CookieUtils,
  FieldGroup,
  getToken,
  If,
  LoadingButton,
  LoginLayout,
  Typography,
  useApi,
  useAPIContext,
  useAppForm,
} from "@core/ui";
import { adminLoginSchema, type AdminLoginSchemaType } from "./utils";
import { API_ROUTES } from "@/config/api-routes";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { PAGE_ROUTES } from "@/config/routes";

type LoginPayloadProps = {
  email: string;
  password: string;
  is_backend_admin: boolean;
};

type LoginResponseProps = {
  access_token?: string;
  message?: string;
};

const LoginForm = () => {
  const navigate = useNavigate();
  const { disableForceLogout, method, url } = API_ROUTES.AUTH.LOGIN;

  const { tokenKey } = useAPIContext();

  const token = getToken(tokenKey);

  const {
    apiCall: login,
    loading,
    error,
  } = useApi<LoginResponseProps, LoginPayloadProps>({
    url: url(),
    method: method,
    disableForceLogout: disableForceLogout,
  });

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
        is_backend_admin: true,
      };
      const { apiData, apiError } = await login({
        body: payload,
      });
      if (apiError) return;

      CookieUtils.setCookie(tokenKey, apiData?.access_token as string);
      navigate(PAGE_ROUTES.ORG);
    },
  });

  useEffect(() => {
    if (token) {
      navigate(PAGE_ROUTES.ORG);
    }
  }, [token, navigate]);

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
    <LoginLayout subtitle="login to access the super-admin's dashboard.">
      <LoginForm />
    </LoginLayout>
  );
};

export default Login;
