import { Section } from "@/type/section";
import { AccordionTrigger } from "../../accordion";
import { Button } from "../../button";

export const SectionCard = ({
  section,
  openSectionForm,
  deleteSection,
}: {
  section: Section;
  openSectionForm: (section: Section) => void;
  deleteSection: (id: number) => void;
}) => {
  return (
    <div className="flex items-center justify-between w-full">
      <div className="flex-1">
        <AccordionTrigger className="text-left">
          <span className="font-bold hover:underline">{section.title}</span>
        </AccordionTrigger>
      </div>

      <div className="flex gap-2 ml-4">
        <Button
          size="sm"
          variant="outline"
          onClick={() => {
            openSectionForm(section);
          }}
        >
          Sửa
        </Button>
        <Button
          size="sm"
          variant="destructive"
          onClick={() => {
            deleteSection(section.id);
          }}
        >
          Xóa
        </Button>
      </div>
    </div>
  );
};
