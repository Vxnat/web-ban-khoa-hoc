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
import { useState } from "react";
import { Button } from "../../button";
import Spinner from "../../spinner";
import { useQuery } from "@tanstack/react-query";
import { getMyCourses } from "@/lib/api/courseApi";
import { MyCourseResponse } from "@/type/course";

interface CourseSelectProps {
  onCourseSelect: (id: number) => void;
  value?: number | null;
  placeholder?: string;
}

export const CourseSelect = ({
  onCourseSelect,
  value,
  placeholder = "Chọn khóa học",
}: CourseSelectProps) => {
  const [open, setOpen] = useState(false);

  const { data: courses, isLoading: coursesLoading } =
    useQuery<MyCourseResponse>({
      queryKey: ["my-courses"],
      queryFn: () => getMyCourses({ status: "approved" }),
    });

  const selectedCourseTitle =
    courses?.data.find((c: any) => c.id === value)?.title ?? placeholder;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline" className="w-full md:w-[300px]">
          {selectedCourseTitle} ⬇️
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-full p-0">
        <Command>
          <CommandInput placeholder="Tìm khóa học..." />
          <CommandList>
            {coursesLoading ? (
              <Spinner />
            ) : (
              courses?.data.map((c: any) => (
                <CommandItem
                  key={c.id}
                  onSelect={() => {
                    onCourseSelect(c.id);
                    setOpen(false);
                  }}
                >
                  {c.title}
                </CommandItem>
              ))
            )}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
};
