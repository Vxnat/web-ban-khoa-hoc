// Lấy màu dựa theo vai trò
const getUserRoleColor = (role: string) => {
  switch (role) {
    case "admin":
      return "bg-red-500 text-red-50";
    case "instructor":
      return "bg-blue-500 text-blue-50";
    case "student":
      return "bg-green-500 text-green-50";
    default:
      return "bg-gray-500 text-gray-50";
  }
};

export default getUserRoleColor;
