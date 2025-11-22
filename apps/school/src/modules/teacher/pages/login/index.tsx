import { Button, FieldGroup, LoginLayout, useAppForm } from "@core/ui";
import { teacherLoginSchema, type TeacherLoginSchemaType } from "./utils";

const LoginForm = () => {
  const form = useAppForm({
    defaultValues: {
      email: "",
      password: "",
    } satisfies TeacherLoginSchemaType as TeacherLoginSchemaType,
    validators: {
      onSubmit: teacherLoginSchema,
    },
    onSubmit: async ({ value }) => {
      console.log("first", value);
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
            />
          )}
        </form.AppField>
        <Button type="submit" className="mt-4">
          Login
        </Button>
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
