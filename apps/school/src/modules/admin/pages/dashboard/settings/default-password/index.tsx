import { API_ROUTES } from "@/config/api-routes";
import {
  EmptyState,
  FieldGroup,
  LoadingButton,
  toast,
  useApi,
  useAppForm,
  WithHoc,
} from "@core/ui";
import { useEffect } from "react";
import {
  DefaultPasswordUpdateSchema,
  type DefaultPasswordResponseProps,
  type DefaultPasswordUpdateSchemaType,
} from "./utils";

const DefaultPassword = ({
  defaultPassword,
  onSuccess,
}: {
  defaultPassword: DefaultPasswordResponseProps | null;
  onSuccess: () => void;
}) => {
  const { method, url } = API_ROUTES.ADMIN.SETTINGS.UPDATE_DEFAULT_PASSWORD;

  const {
    apiCall: updateDefaultPassword,
    loading: updateDefaultPasswordLoading,
  } = useApi<undefined, DefaultPasswordUpdateSchemaType>({
    url: url(),
    method: method,
  });

  const form = useAppForm({
    defaultValues: {
      default_password_admin: defaultPassword?.default_password_admin ?? "",
      default_password_teacher: defaultPassword?.default_password_teacher ?? "",
      default_password_student: defaultPassword?.default_password_student ?? "",
    },
    validators: { onSubmit: DefaultPasswordUpdateSchema },
    onSubmit: async ({ value }) => {
      const { apiError } = await updateDefaultPassword({
        body: value,
      });
      if (!apiError) {
        toast.success("Default password updated successfully");
        onSuccess();
      } else {
        toast.error(apiError);
      }
    },
  });

  if (!defaultPassword) {
    return <EmptyState errorMessage="No default password found" />;
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        form.handleSubmit();
      }}
    >
      <FieldGroup className="max-w-lg">
        <FieldGroup>
          <form.AppField name="default_password_admin">
            {(field) => <field.Input label="Default Password for Admin" />}
          </form.AppField>
          <form.AppField name="default_password_teacher">
            {(field) => <field.Input label="Default Password for Teacher" />}
          </form.AppField>
          <form.AppField name="default_password_student">
            {(field) => <field.Input label="Default Password for Student" />}
          </form.AppField>
        </FieldGroup>
        <LoadingButton
          type="submit"
          className="w-fit"
          loading={updateDefaultPasswordLoading}
        >
          Update
        </LoadingButton>
      </FieldGroup>
    </form>
  );
};

const DefaultPasswordHOC = () => {
  const { url: getDefaultPasswordUrl } =
    API_ROUTES.ADMIN.SETTINGS.GET_DEFAULT_PASSWORD;

  const {
    apiCall: getDefaultPassword,
    data: defaultPassword,
    loading: getDefaultPasswordLoading,
    error: getDefaultPasswordError,
  } = useApi<DefaultPasswordResponseProps>({
    url: getDefaultPasswordUrl(),
  });

  const onSuccess = () => {
    getDefaultPassword({
      disableCache: true,
    });
  };

  useEffect(() => {
    getDefaultPassword();
  }, [getDefaultPassword]);

  return (
    <WithHoc
      loading={getDefaultPasswordLoading}
      error={!!getDefaultPasswordError}
      errorMessage="Failed to fetch default password"
    >
      <DefaultPassword
        defaultPassword={defaultPassword}
        onSuccess={onSuccess}
      />
    </WithHoc>
  );
};

export default DefaultPasswordHOC;
