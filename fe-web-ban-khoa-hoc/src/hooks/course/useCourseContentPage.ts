import { useEffect, useState } from "react";
import { arrayMove } from "@dnd-kit/sortable";
import { toast } from "sonner";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { CourseDetailResponse } from "@/type/course";
import { getCourseContent } from "@/lib/api/courseApi";
import { Section } from "@/type/section";
import { Lecture } from "@/type/lecture";
import {
  handleCreateSectionValidation,
  handleUpdateSectionValidation,
} from "@/validation/courseSectionValidation";
import { showConfirm } from "@/utils/Notification";
import { cleanFormData, getChangedFields } from "@/utils/FormData";
import {
  handleCreateLectureValidation,
  handleUpdateLectureValidation,
} from "@/validation/courseLectureValidation";
import { uploadToCloudinary } from "@/lib/cloudinary/cloudinary";
import useCourseSection from "../course-section/useCourseSection";
import useCourseLecture from "../course-lecture/useCourseLecture";

export default function useCourseContentPage({ id }: { id: number }) {
  const [sections, setSections] = useState<Section[]>([]);
  const [newSectionTitle, setNewSectionTitle] = useState<string>("");
  const [sectionDialogOpen, setSectionDialogOpen] = useState<boolean>(false);
  const [editingSection, setEditingSection] = useState<Section | null>(null);
  const [sectionId, setSectionId] = useState<number | null>(null);
  const [sectionSort, setSectionSort] = useState(false);
  const [loadingSortSection, setLoadingSortSection] = useState(false);

  const [lectureDialogOpen, setLectureDialogOpen] = useState(false);
  const [editingLecture, setEditingLecture] = useState<Lecture | null>(null);
  const [lectureForm, setLectureForm] = useState<Lecture>({
    id: 0,
    title: "",
    video_url: "",
    duration: 0,
    preview_allowed: false,
    order: 0,
    created_at: "",
  });
  const [lectureSort, setLectureSort] = useState(false);
  const [loadingSortLecture, setLoadingSortLecture] = useState(false);

  const [lectureVideo, setLectureVideo] = useState<string | null>(null);

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Get course content
  const { data: courseContent, isLoading: isLoadingCourseContent } =
    useQuery<CourseDetailResponse>({
      queryKey: ["my-course-content", id],
      queryFn: () => getCourseContent(Number(id)),
      placeholderData: keepPreviousData,
    });

  // Set sections
  useEffect(() => {
    setSections(courseContent?.data.sections ?? []);
  }, [courseContent?.data?.sections]);

  // use course section
  const {
    createSectionMutation,
    updateSectionMutation,
    deleteSectionMutation,
    updateOrderSectionMutation,
  } = useCourseSection({ id });

  // use course lecture
  const {
    createLectureMutation,
    updateLectureMutation,
    deleteLectureMutation,
    updateOrderLectureMutation,
  } = useCourseLecture({ id });

  // Mở form Section
  const openSectionForm = (section?: Section) => {
    setNewSectionTitle("");
    setSectionDialogOpen(true);
    setErrors({});
    if (section) {
      setEditingSection(section);
      setNewSectionTitle(section.title);
    }
  };

  // Thêm hoặc sửa Section
  const handleActionSection = async () => {
    setLoading(true);
    setErrors({});
    let dataToSend: any = {};

    try {
      if (editingSection) {
        if (editingSection.title === newSectionTitle) {
          return;
        }

        dataToSend = { title: newSectionTitle };
        await handleUpdateSectionValidation(dataToSend);
        updateSectionMutation.mutate({
          sectionId: editingSection.id,
          sectionName: dataToSend.title,
        });
        setEditingSection(null);
      } else {
        dataToSend = { course_id: id, title: newSectionTitle };
        await handleCreateSectionValidation(dataToSend);
        createSectionMutation.mutate({
          courseId: dataToSend.course_id,
          sectionName: dataToSend.title,
        });
      }
      setSectionDialogOpen(false);
    } catch (err: any) {
      if (err.name === "ZodError") {
        const fieldErrors = err.issues.reduce((acc: any, e: any) => {
          acc[e.path[0]] = e.message;
          return acc;
        }, {});
        setErrors(fieldErrors);
      }
    } finally {
      setLoading(false);
    }
  };

  // Xóa Section
  const handleDeleleSection = async (id: number) => {
    showConfirm({
      title: "Xóa chương",
      message: "Bạn có chắc chắn không ?",
    }).then((result) => {
      if (result.isConfirmed) {
        deleteSectionMutation.mutate(id);
      }
    });
  };

  // Mở form Lecture
  const openLectureForm = (sectionId: number, lecture?: Lecture) => {
    // Mở form Lecture
    setLectureDialogOpen(true);
    if (lecture) {
      setLectureForm(lecture);
      // Đưa lecture vào state Edit
      setEditingLecture(lecture);
      // Lay video url
      setLectureVideo(lecture.video_url);
      return;
    }
    // Xoa form Lecture
    clearLectureForm();
    setEditingLecture(null);
    // Gán sectionId để dựa vào đó tạo mới Lecture
    setSectionId(sectionId);
    // Reset error
    setErrors({});
  };

  // Thay đổi vị trí Section
  const handleSectionDragEnd = (event: any) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = sections.findIndex((s: any) => s.id === active.id);
    const newIndex = sections.findIndex((s: any) => s.id === over.id);

    // 👉 Cập nhật lại theo thứ tự mới trong SECTION
    setSections(arrayMove(sections, oldIndex, newIndex));
  };

  // Lưu sau khi thay đổi vị trí SECTION
  const handleSaveSectionSort = async () => {
    try {
      const changedSections: { id: number; order: number }[] = [];

      // Lọc qua từng section , so sánh xem vị trí nào bị thay đổi
      sections.forEach((s: Section, index: number) => {
        const originalSection = courseContent?.data.sections.find(
          (sec: any) => sec.id === s.id
        );

        if (!originalSection) return;

        const newOrder = index + 1;

        if (originalSection.order !== newOrder) {
          changedSections.push({ id: s.id, order: newOrder });
        }
      });

      if (changedSections.length === 0) return;

      setLoadingSortSection(true);
      updateOrderSectionMutation.mutate(changedSections);
    } catch (error) {
    } finally {
      setLoadingSortSection(false);
      setSectionSort(false);
    }
  };

  // Xử lý thay đổi dữ liệu trong form Lecture
  const handleLectureFormChange = (e: any) => {
    const key = e.target.name;
    let value = e.target.value;

    const isFile = e.target.type === "file";
    if (isFile) {
      const file = e.target.files?.[0];
      if (file) {
        const url = URL.createObjectURL(file);
        setLectureForm((prev: Lecture) => ({ ...prev, [key]: file }));
        if (key === "video_url") setLectureVideo(url);
      }
    } else {
      // Set dữ liệu bình thường , ko phải dạng file
      setLectureForm((prev: Lecture) => ({ ...prev, [key]: value }));
    }
  };

  // Thêm hoặc sửa Lecture
  const handleActionLecture = async () => {
    setLoading(true);
    setErrors({});
    let dataToSend: any = {};

    try {
      if (editingLecture) {
        const changes = getChangedFields(lectureForm, editingLecture);
        dataToSend = changes;

        if (Object.keys(dataToSend).length === 0) {
          setLoading(false);
          return; // Không có gì thay đổi
        }

        await handleUpdateLectureValidation(dataToSend);

        showConfirm({
          title: "Cập nhật bài giảng",
          message: "Bạn có chắc chắn không ?",
        }).then(async (result) => {
          if (result.isConfirmed) {
            // Gửi video lên Cloudinary để lấy về URL
            if (dataToSend.video_url instanceof File) {
              const data = await uploadToCloudinary(dataToSend.video_url);
              dataToSend.video_url = data?.url;
              dataToSend.duration = data?.duration;
            }

            updateLectureMutation.mutate({
              lectureId: editingLecture.id,
              data: dataToSend,
            });
          }
        });
      } else {
        const { order, duration, id, ...rest } = lectureForm;
        dataToSend = cleanFormData({ ...rest, section_id: sectionId });

        await handleCreateLectureValidation(dataToSend);

        showConfirm({
          title: "Thêm bài giảng",
          message: "Bạn có chắc chắn không ?",
        }).then(async (result) => {
          if (result.isConfirmed) {
            // Gửi video lên Cloudinary để lấy về URL
            if (dataToSend.video_url instanceof File) {
              const data = await uploadToCloudinary(dataToSend.video_url);
              dataToSend.video_url = data?.url;
              dataToSend.duration = data?.duration;
            }
            createLectureMutation.mutate(dataToSend);
          }
        });
      }
      setLectureDialogOpen(false);
    } catch (err: any) {
      if (err.name === "ZodError") {
        const fieldErrors = err.issues.reduce((acc: any, e: any) => {
          acc[e.path[0]] = e.message;
          return acc;
        }, {});
        setErrors(fieldErrors);
      }
    } finally {
      setLoading(false);
    }
  };

  // Xóa Lecture
  const handleDeleteLecture = (lectureId: number) => {
    showConfirm({
      title: "Xóa bài giảng",
      message: "Bạn có chắc chắn không ?",
    }).then((result) => {
      if (result.isConfirmed) {
        deleteLectureMutation.mutate(lectureId);
      }
    });
  };

  // Thay đổi vị trí Lecture
  const handleLectureDragEnd = (e: any, sectionId: number) => {
    const { active, over } = e;
    if (active.id !== over.id) {
      setSections((prev: Section[]) =>
        prev.map((s: Section) => {
          if (s.id !== sectionId) return s;
          const oldIndex = s.lectures.findIndex((l: any) => l.id === active.id);
          const newIndex = s.lectures.findIndex((l: any) => l.id === over.id);

          // Đổi vị trí trong mảng
          return {
            ...s,
            lectures: arrayMove(s.lectures, oldIndex, newIndex),
          };
        })
      );
    }
  };

  // Thay đổi vị trí Lecture
  const handleSaveLectureOrder = async () => {
    try {
      // Lưu sau khi thay đổi vị trí Lecture
      const changedLectures: { id: number; order: number }[] = [];

      sections.forEach((section: Section) => {
        // Lấy ra Section gốc
        const originalSection = courseContent?.data.sections.find(
          (s: Section) => s.id === section.id
        );
        if (!originalSection) return;

        // Lấy ra từng Course_lectrue của section đã bị chỉnh sửa
        section?.lectures?.forEach((lecture: Lecture, index: number) => {
          // Lấy ra Lecture gốc
          const originalLecture = originalSection.lectures.find(
            (l: Lecture) => l.id === lecture.id
          );

          if (!originalLecture) return;

          const newOrder = index + 1;

          // Nếu order của lecture gốc khác với order sau khi bị chỉnh sửa thì đưa vô mảng
          if (originalLecture.order !== newOrder)
            changedLectures.push({ id: lecture.id, order: newOrder });
        });
      });

      if (changedLectures.length === 0) {
        return;
      }

      setLoadingSortLecture(true);
      updateOrderLectureMutation.mutate(changedLectures);
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setLoadingSortLecture(false);
      setLectureSort(false);
    }
  };

  // Xóa video đang chọn tại form Lecture
  const removeSelectedVideo = () => {
    setLectureForm((prev: any) => ({ ...prev, video_url: null }));
    setLectureVideo(null);
  };

  // Clear Lecture Form
  const clearLectureForm = () => {
    // Nếu ko có thì là tạo mới
    setLectureForm({
      id: 0,
      title: "",
      video_url: "",
      duration: 0,
      preview_allowed: false,
      order: 0,
      created_at: "",
    });
    setLectureVideo(null);
  };

  return {
    isLoadingCourseContent,
    sections,
    openSectionForm,
    sectionSort,
    setSectionSort,
    loadingSortSection,
    handleSaveSectionSort,
    handleDeleleSection,
    handleSectionDragEnd,
    setSectionDialogOpen,
    sectionDialogOpen,
    newSectionTitle,
    setNewSectionTitle,
    errors,
    handleActionSection,
    loading,
    editingSection,
    openLectureForm,
    lectureSort,
    setLectureSort,
    loadingSortLecture,
    handleDeleteLecture,
    handleLectureDragEnd,
    handleSaveLectureOrder,
    setLectureDialogOpen,
    lectureDialogOpen,
    handleActionLecture,
    editingLecture,
    lectureForm,
    setLectureForm,
    handleLectureFormChange,
    lectureVideo,
    removeSelectedVideo,
  };
}
