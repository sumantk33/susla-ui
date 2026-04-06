import { API_ROUTES } from "@/config/api-routes";
import {
  Button,
  Card,
  CardContent,
  SectionDescription,
  SectionHeader,
  SectionTitle,
  useApi,
  useModal,
  WithHoc,
} from "@core/ui";
import { PlusIcon } from "lucide-react";
import { useEffect } from "react";
import CreateHomework from "./add-homework";

const Homework = () => {
  const { open, close } = useModal();

  const handleCreateHomework = () => {
    open({
      title: "Add Homework",
      description: "Select the class and section to add homework",
      children: <CreateHomework />,
      onClose: () => close(),
    });
  };

  return (
    <Card>
      <SectionHeader>
        <div className="flex justify-between items-center gap-4">
          <SectionTitle>Homework</SectionTitle>

          <Button variant="link" onClick={handleCreateHomework}>
            <PlusIcon />
            Add Homework
          </Button>
        </div>
        <SectionDescription>
          All the homework you have assigned to your students are listed here.
        </SectionDescription>
      </SectionHeader>

      <CardContent className="mt-6">CardContent</CardContent>
    </Card>
  );
};

const HomeworkHOC = () => {
  const { url: getHomeworkUrl } = API_ROUTES.HOMEWORK.TEACHER_GET_HOMEWORK;

  const {
    apiCall: getHomework,
    data: homework,
    loading: getHomeworkLoading,
    error: getHomeworkError,
  } = useApi({
    url: getHomeworkUrl(),
  });

  console.log(homework);

  useEffect(() => {
    getHomework();
  }, [getHomework]);

  return (
    <WithHoc
      loading={getHomeworkLoading}
      error={!!getHomeworkError}
      errorMessage={getHomeworkError}
    >
      <Homework />
    </WithHoc>
  );
};

export default HomeworkHOC;
