import { Button, FieldGroup, LoginLayout, useAppForm } from "@core/ui";
import { teacherLoginSchema, type TeacherLoginSchemaType } from "./utils";
import { PAGE_ROUTES } from "@/config/routes";
import { useNavigate } from "react-router-dom";

const LoginForm = () => {
  const navigate = useNavigate();

  const form = useAppForm({
    defaultValues: {
      email: "",
      password: "",
      submitError: "",
    } satisfies TeacherLoginSchemaType as TeacherLoginSchemaType,
    validators: {
      onSubmit: teacherLoginSchema,
    },
    onSubmit: async ({ value }) => {
      const { email, password } = value;
      if (email === "teacher@gmail.com" && password === "password") {
        navigate(PAGE_ROUTES.TEACHER.DASHBOARD);
      } else {
        form.setFieldValue("submitError", "Invalid email or password");
      }
    },
  });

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
        <Button type="submit" className="mt-4">
          Login
        </Button>
        <form.AppField name="submitError">
          {(field) => <field.Error />}
        </form.AppField>
      </FieldGroup>
    </form>
  );
};

const Login = () => {
  return (
    <LoginLayout subtitle="login to access the teacher's dashboard.">
      <LoginForm />
    </LoginLayout>
  );
};

export default Login;
