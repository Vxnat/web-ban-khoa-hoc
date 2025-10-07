import UserService from "./user.service.js";
import CourseService from "./course.service.js";

class AdminService {
  // [GET] /dashboard
  async getMyDashboard() {
    try {
      const totalUsers = await UserService.getTotalUsers();
      const totalCourses = await CourseService.getTotalCourses();

      return {
        data: [
          {
            label: "Người dùng",
            value: totalUsers,
          },
          {
            label: "Khóa học",
            value: totalCourses,
          },
        ],
      };
    } catch (error) {
      throw error;
    }
  }
}

export default new AdminService();
