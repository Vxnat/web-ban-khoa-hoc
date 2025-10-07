"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import CourseCard from "@/components/ui/user/card/course-card";
import { Star } from "lucide-react";
import Pagination from "@/components/ui/pagination";
import Spinner from "@/components/ui/spinner";
import { Toaster } from "sonner";
import useSearchPage from "@/hooks/search/useSearchPage";
import { SkeletonCourseCard } from "@/components/ui/skeleton/user/skeleton-course-card";
import { motion } from "framer-motion";

export default function SearchPage() {
  const {
    menu,
    isLoadingMenu,
    filters,
    handleFilterChange,
    courses,
    isLoadingCourses,
    page,
    handlePageChange,
  } = useSearchPage();

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <Toaster position="top-right" />
      {/* Search Page Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left Column */}
        <div className="lg:col-span-1 space-y-4">
          <h2 className="text-xl font-semibold">
            {!!filters.keyword && `Khóa học "${filters.keyword}"`}
          </h2>
          <div className="space-y-2">
            <p className="font-medium">Lọc theo đánh giá:</p>
            <RadioGroup
              value={filters.rating}
              onValueChange={(rating: string) =>
                handleFilterChange("rating", rating)
              }
              className="space-y-1"
            >
              {["5", "4", "3"].map((value) => (
                <div key={value} className="flex items-center space-x-2">
                  <RadioGroupItem value={value} id={`rating-${value}`} />
                  <Label
                    htmlFor={`rating-${value}`}
                    className="text-sm cursor-pointer"
                  >
                    {Array.from({ length: Number(value) }).map((_, i) => (
                      <span key={i} className="text-yellow-400">
                        <Star size={14} fill="currentColor" />
                      </span>
                    ))}
                    Từ {value} sao trở lên
                  </Label>
                </div>
              ))}
            </RadioGroup>
            {filters.rating && (
              <Button
                size="sm"
                variant="outline"
                onClick={() => handleFilterChange("rating", "")}
                className="mt-2"
              >
                Làm mới
              </Button>
            )}
          </div>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-3 space-y-6">
          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4 lg:items-center sm:items-start justify-end">
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="w-auto justify-start">
                  Danh mục:{" "}
                  {filters.category === "all"
                    ? "Tất cả"
                    : menu?.data.find((c) => c.id === Number(filters.category))
                        ?.name}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-64 p-0" align="start">
                <Command>
                  <CommandInput placeholder="Tìm danh mục..." />
                  <CommandList>
                    {isLoadingMenu ? (
                      <Spinner />
                    ) : (
                      <React.Fragment>
                        <CommandItem
                          onSelect={() => handleFilterChange("category", "all")}
                          className="cursor-pointer"
                        >
                          Tất cả
                        </CommandItem>
                        {menu?.data.map((cat) => (
                          <CommandItem
                            key={cat.id}
                            onSelect={() =>
                              handleFilterChange("category", String(cat.id))
                            }
                            className="cursor-pointer"
                          >
                            {cat.name}
                          </CommandItem>
                        ))}
                      </React.Fragment>
                    )}
                  </CommandList>
                </Command>
              </PopoverContent>
            </Popover>

            <Select
              value={filters.sort}
              onValueChange={(val: string) => handleFilterChange("sort", val)}
            >
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Mới nhất</SelectItem>
                <SelectItem value="rating_desc">Đánh giá cao</SelectItem>
                <SelectItem value="price_desc">Giá cao đến thấp</SelectItem>
                <SelectItem value="price_asc">Giá thấp đến cao</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Course List Placeholder */}

          <React.Fragment>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {isLoadingCourses
                ? Array.from({ length: 3 }).map((_, i) => (
                    <SkeletonCourseCard key={i} />
                  ))
                : courses?.data &&
                  courses?.data.map((courses) => (
                    <motion.div
                      key={courses.id}
                      whileHover={{ scale: 1.05 }}
                      transition={{
                        type: "spring",
                        stiffness: 240,
                        damping: 14,
                      }}
                    >
                      <CourseCard course={courses} />
                    </motion.div>
                  ))}
            </div>
            {courses?.data.length === 0 && (
              <p className="text-center text-sm text-gray-500">
                Không tìm thấy khóa học
              </p>
            )}
            <Pagination
              currentPage={page}
              totalPages={courses?.totalPages || 1}
              onClick={handlePageChange}
            />
          </React.Fragment>
        </div>
      </div>
    </div>
  );
}
