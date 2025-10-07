"use client";

import { use } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { DndContext, closestCenter } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Toaster } from "sonner";
import { SectionCard } from "@/components/ui/instructor/card/section-card";
import { LectureCard } from "@/components/ui/instructor/card/lecture-card";
import Spinner from "@/components/ui/spinner";
import { Section } from "@/type/section";
import { Lecture } from "@/type/lecture";
import { SectionDialog } from "@/components/ui/instructor/dialog/section-dialog";
import { LectureDialog } from "@/components/ui/instructor/dialog/lecture-dialog";
import useCourseContentPage from "@/hooks/course/useCourseContentPage";
import SkeletonSectionCard from "@/components/ui/skeleton/instructor/skeleton-section-card";

function SortableItem({
  id,
  children,
  disabled,
}: {
  id: number;
  children: React.ReactNode;
  disabled?: boolean;
}) {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id, disabled });
  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={disabled ? "" : "cursor-move"}
      {...attributes}
      {...(disabled ? {} : listeners)}
    >
      {children}
    </div>
  );
}

export default function CourseContentPage({
  params,
}: {
  params: Promise<{ id: number }>;
}) {
  const { id } = use(params);

  const {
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
  } = useCourseContentPage({ id });

  return (
    <div className="p-4 space-y-4">
      <Toaster position="top-right" />
      <div className="sticky top-0 flex flex-col md:flex-row md:items-center md:justify-between bg-background space-y-4">
        <h2 className="text-xl font-semibold">📜 Quản lý Nội dung Khóa học</h2>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between flex-wrap gap-3">
          <Button
            className="cursor-pointer"
            onClick={() => {
              openSectionForm();
            }}
          >
            ✚ Thêm chương mới
          </Button>
          <Button
            variant="outline"
            className={`${(lectureSort || !sections.length) && "hidden"}`}
            onClick={
              sectionSort ? handleSaveSectionSort : () => setSectionSort(true)
            }
            disabled={loadingSortSection}
          >
            {loadingSortSection && <Spinner />}
            {sectionSort ? "💾 Lưu sắp xếp chương" : "📚 Bật sắp xếp chương"}
          </Button>
          <Button
            variant="outline"
            className={`${(sectionSort || !sections.length) && "hidden"}`}
            onClick={
              lectureSort ? handleSaveLectureOrder : () => setLectureSort(true)
            }
            disabled={loadingSortLecture}
          >
            {loadingSortLecture && <Spinner />}
            {lectureSort
              ? "💾 Lưu sắp xếp bài giảng"
              : "📖 Bật sắp xếp bài giảng"}
          </Button>
        </div>
      </div>

      {isLoadingCourseContent ? (
        Array.from({ length: 3 }).map((_, i) => <SkeletonSectionCard key={i} />)
      ) : !sections.length ? (
        <div className="text-muted-foreground text-sm text-center">
          Khóa học chưa tạo bài giảng
        </div>
      ) : (
        <DndContext
          collisionDetection={closestCenter}
          onDragEnd={handleSectionDragEnd}
        >
          <SortableContext
            items={sections.map((s: any) => s.id)}
            strategy={verticalListSortingStrategy}
          >
            <Accordion type="multiple" className="w-full space-y-4">
              {sections.map((section: Section) => (
                <SortableItem
                  key={section.id}
                  id={section.id}
                  disabled={!sectionSort}
                >
                  <AccordionItem
                    value={`section-${section.id}`}
                    className="border border-gray-50 shadow-md px-4 py-2 rounded-md"
                    style={{ borderBottom: "1px solid #ccc" }}
                  >
                    <SectionCard
                      section={section}
                      openSectionForm={openSectionForm}
                      deleteSection={handleDeleleSection}
                    />
                    <AccordionContent>
                      <DndContext
                        onDragEnd={(e) => handleLectureDragEnd(e, section.id)}
                      >
                        <SortableContext
                          items={section.lectures.map((l: Lecture) => l.id)}
                          strategy={verticalListSortingStrategy}
                        >
                          <div className="pl-4 space-y-3">
                            {section.lectures.map((lec: Lecture) => (
                              <SortableItem
                                key={lec.id}
                                id={lec.id}
                                disabled={!lectureSort}
                              >
                                <LectureCard
                                  lec={lec}
                                  openLectureForm={openLectureForm}
                                  deleteLecture={handleDeleteLecture}
                                  section={section}
                                />
                              </SortableItem>
                            ))}

                            <Button
                              variant="outline"
                              className="mt-2 cursor-pointer"
                              onClick={() => openLectureForm(section.id)}
                            >
                              + Thêm bài giảng
                            </Button>
                          </div>
                        </SortableContext>
                      </DndContext>
                    </AccordionContent>
                  </AccordionItem>
                </SortableItem>
              ))}
            </Accordion>
          </SortableContext>
        </DndContext>
      )}

      <SectionDialog
        setSectionDialogOpen={setSectionDialogOpen}
        sectionDialogOpen={sectionDialogOpen}
        newSectionTitle={newSectionTitle}
        setNewSectionTitle={setNewSectionTitle}
        errors={errors}
        handleAction={handleActionSection}
        loading={loading}
        editingSection={editingSection}
      />

      <LectureDialog
        setLectureDialogOpen={setLectureDialogOpen}
        lectureDialogOpen={lectureDialogOpen}
        errors={errors}
        handleAction={handleActionLecture}
        loading={loading}
        editingLecture={editingLecture}
        lectureForm={lectureForm}
        setLectureForm={setLectureForm}
        handleLectureFormChange={handleLectureFormChange}
        lectureVideo={lectureVideo}
        removeSelectedVideo={removeSelectedVideo}
      />
    </div>
  );
}
