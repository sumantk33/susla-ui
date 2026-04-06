import {
  Button,
  Card,
  SectionDescription,
  SectionHeader,
  SectionTitle,
  useModal,
} from "@core/ui";
import { PlusIcon } from "lucide-react";
import CreateExam from "./create-exam";

const AdminExams = () => {
  const { open, close } = useModal();

  const handleAddExam = () => {
    open({
      title: "Add Exam",
      children: <CreateExam />,
      onClose: () => close(),
    });
  };

  return (
    <Card>
      <SectionHeader>
        <div className="flex justify-between items-center gap-4">
          <SectionTitle>Exams</SectionTitle>
          <Button variant="link" onClick={handleAddExam}>
            <PlusIcon />
            Add Exam
          </Button>
        </div>
        <SectionDescription>
          All the exams in your institution are listed here.
        </SectionDescription>
      </SectionHeader>
    </Card>
  );
};

export default AdminExams;
