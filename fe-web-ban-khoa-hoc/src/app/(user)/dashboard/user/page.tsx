"use client";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Toaster } from "sonner";
import CourseFavoriteTab from "@/components/ui/user/tab/course-favorite-tab";
import CourseEnrollmentTab from "@/components/ui/user/tab/course-enrollment-tab";
import { withAuth } from "@/components/hoc/withAuth";

function UserDashboard() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-8 ">
      <Toaster position="top-right" />
      <div className="w-full bg-linear-to-r from-[#2BC0E4]  to-[#BDFFF3] p-10 rounded-xl">
        <h2 className="text-2xl font-bold mb-6 text-center text-white ">
          Dashboard
        </h2>
      </div>

      <Tabs defaultValue="registered">
        <TabsList className="flex justify-center gap-4 my-6">
          <TabsTrigger
            value="registered"
            className="data-[state=active]:bg-linear-to-r from-[#7F7FD5] via-[#86A8E7] to-[#91EAE4] border-none data-[state=active]:text-white"
          >
            Khóa học
          </TabsTrigger>
          <TabsTrigger
            value="favorite"
            className="data-[state=active]:bg-linear-to-r from-[#7F7FD5] via-[#86A8E7] to-[#91EAE4] border-none data-[state=active]:text-white"
          >
            Yêu thích
          </TabsTrigger>
        </TabsList>

        <TabsContent value="registered">
          <CourseEnrollmentTab />
        </TabsContent>

        <TabsContent value="favorite">
          <CourseFavoriteTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default withAuth(UserDashboard);
