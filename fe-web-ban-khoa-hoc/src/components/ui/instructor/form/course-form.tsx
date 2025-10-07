import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import {
  Command,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Toaster } from "sonner";
import { X } from "lucide-react";
import { TagInput } from "../tag/tag-input";
import { Category } from "@/type/category";
import Spinner from "../../spinner";
import useCourseForm from "@/hooks/course/useCourseForm";
import SkeletonCourseForm from "../../skeleton/instructor/skeleton-course-form";

export default function CourseForm({
  mode,
  courseId,
}: {
  mode: "add" | "edit";
  courseId: number | null;
}) {
  const {
    isLoadingCourse,
    form,
    setForm,
    handleFormChange,
    thumbnail,
    errors,
    loading,
    removeCategory,
    handleAdd,
    handleUpdate,
    menu,
    handleSelectCategory,
  } = useCourseForm({
    courseId: courseId || 0,
    mode: mode,
  });

  if (isLoadingCourse) return <SkeletonCourseForm />;

  return (
    <div className="p-4 space-y-6">
      <Toaster position="top-right" duration={3000} />
      <h1 className="text-xl font-semibold">
        {mode === "add" ? "📗 Thêm khóa học" : "📝 Chỉnh sửa khóa học"}
      </h1>
      <div className="space-y-4">
        <Label>Tiêu đề</Label>
        <Input
          placeholder="Tiêu đề khóa học"
          name="title"
          value={form.title}
          onChange={handleFormChange}
        />
        {errors.title && <p className="text-red-400 text-sm">{errors.title}</p>}
        <Label>Mô tả</Label>
        <Textarea
          placeholder="Mô tả ngắn"
          name="description"
          value={form.description ?? ""}
          onChange={handleFormChange}
        />
        {errors.description && (
          <p className="text-red-400 text-sm">{errors.description}</p>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <span className="space-y-2">
            <Label>Giá gốc</Label>
            <Input
              type="number"
              placeholder="Giá gốc"
              name="original_price"
              min={10000}
              value={form.original_price}
              onChange={handleFormChange}
            />
            {errors.original_price && (
              <p className="text-red-400 text-sm">{errors.original_price}</p>
            )}
          </span>
          <span className="space-y-2">
            <Label>Giá khuyến mãi</Label>
            <Input
              name="discounted_price"
              placeholder="Giá khuyến mãi"
              type="number"
              min={0}
              value={form.discounted_price ?? ""}
              onChange={handleFormChange}
            />

            {errors.discounted_price && (
              <p className="text-red-400 text-sm">{errors.discounted_price}</p>
            )}
          </span>
        </div>
        {/* Danh mục */}
        <div className="space-y-2">
          <Label>Danh mục</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="w-full md:w-[300px]">
                + Thêm danh mục 🔠
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-[300px] p-0">
              <Command>
                <CommandInput placeholder="Tìm danh mục..." />
                <CommandList>
                  {menu?.data.map((cat: Category) => (
                    <CommandItem
                      key={cat.id}
                      onSelect={() => handleSelectCategory(cat.id)}
                    >
                      {cat.name}
                    </CommandItem>
                  ))}
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
          {
            <div className="flex flex-wrap gap-2">
              {form.categories.map((id: number) => (
                <span
                  key={id}
                  className="bg-primary/10 text-primary text-sm px-3 py-1 rounded-full flex items-center gap-1"
                >
                  {menu?.data.find((c: Category) => c.id === id)?.name}
                  <X
                    size={14}
                    className="cursor-pointer hover:text-destructive ml-1"
                    onClick={() => removeCategory(id)}
                  />
                </span>
              ))}
            </div>
          }
          {errors.categories && (
            <p className="text-red-400 text-sm">{errors.categories}</p>
          )}
        </div>

        {/* Thumbnail */}
        <span className="space-y-2">
          <Label>Ảnh thumbnail</Label>
          <Input
            type="file"
            accept="image/*"
            name="thumbnail"
            onChange={handleFormChange}
          />
          {errors.thumbnail && (
            <p className="text-red-400 text-sm">{errors.thumbnail}</p>
          )}
          {thumbnail && (
            <div className="relative w-[200px] h-[200px]">
              <Image
                src={thumbnail}
                alt="thumbnail"
                fill
                priority
                className="rounded border"
              />
            </div>
          )}
        </span>
      </div>

      <Tabs defaultValue="intro" className="mt-6">
        <TabsList>
          <TabsTrigger value="intro">Giới thiệu</TabsTrigger>
          <TabsTrigger value="benefits">Lợi ích</TabsTrigger>
          {mode === "edit" && (
            <TabsTrigger value="content">Nội dung</TabsTrigger>
          )}
        </TabsList>

        <TabsContent value="intro">
          <Textarea
            className="mt-2"
            name="introduction"
            placeholder="Viết đoạn giới thiệu giảng viên, khóa học..."
            rows={6}
            value={form.introduction ?? ""}
            onChange={handleFormChange}
          />
        </TabsContent>

        <TabsContent value="benefits">
          <div className="space-y-2 mt-2">
            <TagInput
              value={form.benefits}
              onChange={(tags) =>
                setForm((prev: any) => ({ ...prev, benefits: tags }))
              }
              placeholder="Nhập lợi ích khóa học..."
            />
          </div>
        </TabsContent>

        <TabsContent value="content">
          <Card>
            <CardContent className="p-4 space-y-2">
              <p className="text-sm text-muted-foreground">
                Chức năng quản lý chương & bài giảng sẽ được tích hợp tại đây.
              </p>
              <Button
                variant="outline"
                className="cursor-pointer"
                onClick={() =>
                  window.open(
                    `/instructor/courses/content/${courseId}`,
                    "_blank"
                  )
                }
              >
                Đi đến quản lý nội dung
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Button
        className="mt-6"
        onClick={mode === "edit" ? handleUpdate : handleAdd}
        disabled={loading}
      >
        {loading && <Spinner />}
        💾 {mode === "edit" ? "Lưu thay đổi" : "Tạo khóa học"}
      </Button>
    </div>
  );
}
