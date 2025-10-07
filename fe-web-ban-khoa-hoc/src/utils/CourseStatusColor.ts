import CourseStatus from "@/constants/course-status";

type CourseStatusValue = (typeof CourseStatus)[number]["value"];

export default function getCourseStatusColor(status: CourseStatusValue) {
  switch (status) {
    case "approved":
      return "bg-green-500";
    case "rejected":
    case "blocked":
      return "bg-red-500";
    case "pending":
      return "bg-yellow-500";
    case "draft":
      return "bg-gray-500";
    default:
      return "bg-gray-500";
  }
}
