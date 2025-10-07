import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import PreviewLectureDialog from "../dialog/preview-lecture-dialog";
import { CourseDetail } from "@/type/course";

export default function CourseContent({ course }: { course: CourseDetail }) {
  return (
    <div className="border border-gray-100 rounded-lg p-4 shadow">
      <h2 className="text-lg font-semibold mb-2 ">Nội dung khóa học:</h2>
      <Accordion type="multiple">
        {course.sections.map((sec, i) => (
          <AccordionItem
            key={i}
            value={`section-${i}`}
            className="cursor-pointer italic"
          >
            <AccordionTrigger className="cursor-pointer">{`Chương ${i + 1} : ${
              sec.title
            }`}</AccordionTrigger>
            <AccordionContent>
              <ul className="space-y-2">
                {sec.lectures.map((lec, j) => (
                  <li
                    key={j}
                    className="flex items-center justify-between text-sm"
                  >
                    <span>{`Bài ${j + 1} : ${lec.title}`}</span>
                    {lec.preview_allowed && (
                      <PreviewLectureDialog
                        lectures={sec.lectures}
                        lecture={lec}
                      />
                    )}
                  </li>
                ))}
              </ul>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
