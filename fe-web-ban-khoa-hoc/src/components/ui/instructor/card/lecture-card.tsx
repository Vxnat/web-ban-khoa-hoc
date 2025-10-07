import { Button } from "../../button";

export const LectureCard = ({
  lec,
  openLectureForm,
  deleteLecture,
  section,
}: {
  lec: any;
  openLectureForm: (sectionId: number, lecture: any) => void;
  deleteLecture: (lectureId: number) => void;
  section: any;
}) => {
  return (
    <div
      className="border border-gray-500 py-4 px-2 rounded
        flex flex-col md:flex-row md:items-center md:justify-between gap-2"
    >
      <div>
        <div className="font-medium">
          🎬 {lec.title}
          {lec.preview_allowed && <span className="ml-2">(👁️Xem trước)</span>}
        </div>
      </div>
      <div className="flex gap-2">
        <Button
          size="sm"
          variant="outline"
          onClick={() => openLectureForm(section.id, lec)}
        >
          Sửa
        </Button>
        <Button
          size="sm"
          variant="destructive"
          className="hover:opacity-80 hover:cursor-pointer transition-all duration-200 ease-in-out"
          onClick={() => deleteLecture(lec.id)}
        >
          Xóa
        </Button>
      </div>
    </div>
  );
};
