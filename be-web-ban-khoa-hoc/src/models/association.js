import Course from "./course.model.js";
import Category from "./category.model.js";
import CourseCategory from "./course_category.model.js";
import Cart from "./cart.model.js";
import CourseSection from "./course_section.model.js";
import CourseLecture from "./course_lecture.model.js";
import FavoriteCourse from "./favorite_course.model.js";
import CourseEnrollment from "./course_enrollment.model.js";
import CourseProgress from "./course_progress.model.js";
import CourseComment from "./course_comment.model.js";
import LectureProgress from "./lecture_progress.model.js";
import Rating from "./rating.model.js";
import DiscountCode from "./discount_code.model.js";
import DiscountCodeUsage from "./discount_code_usage.model.js";
import Payment from "./payment.model.js";
import PaymentItem from "./payment_item.model.js";
import User from "./user.model.js";
import UserNotification from "./user_notification.model.js";
import GlobalNotification from "./global_notification.model.js";
import GlobalNotificationRead from "./global_notification_read.model.js";

// Course - User
Course.belongsTo(User, { as: "instructor", foreignKey: "instructor_id" });

// Course - Category
Course.belongsToMany(Category, {
  through: CourseCategory,
  foreignKey: "course_id",
  otherKey: "category_id",
});

Category.belongsToMany(Course, {
  through: CourseCategory,
  foreignKey: "category_id",
  otherKey: "course_id",
});

// Course - Cart
Course.hasMany(Cart, { as: "cart", foreignKey: "course_id" });
Cart.belongsTo(Course, { foreignKey: "course_id" });

// Course-Course_Section
Course.hasMany(CourseSection, { as: "sections", foreignKey: "course_id" });
CourseSection.belongsTo(Course, { foreignKey: "course_id" });

// Course_Section - Course_Lecture
CourseSection.hasMany(CourseLecture, {
  as: "lectures",
  foreignKey: "section_id",
});
CourseLecture.belongsTo(CourseSection, { foreignKey: "section_id" });

// Course - Favorite_Course
Course.hasMany(FavoriteCourse, {
  as: "favorite_courses",
  foreignKey: "course_id",
});
FavoriteCourse.belongsTo(Course, { foreignKey: "course_id" });

// Course - Course_Enrollment
Course.hasMany(CourseEnrollment, {
  as: "enrollments",
  foreignKey: "course_id",
});
CourseEnrollment.belongsTo(Course, { as: "course", foreignKey: "course_id" });

// Course - Course_Progress
Course.hasOne(CourseProgress, {
  as: "progress",
  foreignKey: "course_id",
});
CourseProgress.belongsTo(Course, { as: "course", foreignKey: "course_id" });

// Course - Rating
Course.hasMany(Rating, { as: "ratings", foreignKey: "course_id" });
Rating.belongsTo(Course, { foreignKey: "course_id" });

// User - Favorite_Course
User.hasMany(FavoriteCourse, { as: "favorite_courses", foreignKey: "user_id" });
FavoriteCourse.belongsTo(User, { foreignKey: "user_id" });

// User - Rating
User.hasMany(Rating, { as: "ratings", foreignKey: "user_id" });
Rating.belongsTo(User, { as: "user", foreignKey: "user_id" });

// User - Course_Comment
User.hasMany(CourseComment, { as: "comments", foreignKey: "user_id" });
CourseComment.belongsTo(User, { as: "user", foreignKey: "user_id" });

// Lecture - Lecture_Progress
CourseLecture.hasOne(LectureProgress, {
  as: "progress",
  foreignKey: "lecture_id",
});
LectureProgress.belongsTo(CourseLecture, {
  as: "lecture",
  foreignKey: "lecture_id",
});

// Course - User_Notification
Course.hasMany(UserNotification, {
  as: "user_notifications",
  foreignKey: "course_id",
});
UserNotification.belongsTo(Course, { foreignKey: "course_id" });

// Global_Notification - Global_Notification_Read
GlobalNotification.hasOne(GlobalNotificationRead, {
  as: "reads",
  foreignKey: "notification_id",
});
GlobalNotificationRead.belongsTo(GlobalNotification, {
  foreignKey: "notification_id",
});

// Discount Code - Discount Code Usage
DiscountCode.hasMany(DiscountCodeUsage, {
  as: "discount_code_usages",
  foreignKey: "discount_code_id",
});
DiscountCodeUsage.belongsTo(DiscountCode, {
  foreignKey: "discount_code_id",
});

// Discount Code - Cart
DiscountCode.hasMany(Cart, { as: "carts", foreignKey: "discount_code_id" });
Cart.belongsTo(DiscountCode, { foreignKey: "discount_code_id" });

// Discount Code - Payment Item
DiscountCode.hasMany(PaymentItem, {
  as: "payment_items",
  foreignKey: "discount_code_id",
});
PaymentItem.belongsTo(DiscountCode, { foreignKey: "discount_code_id" });

// Payment - Payment Item
Payment.hasMany(PaymentItem, {
  as: "payment_items",
  foreignKey: "payment_id",
});
PaymentItem.belongsTo(Payment, { foreignKey: "payment_id" });

// Payment Item - Course
PaymentItem.belongsTo(Course, { foreignKey: "course_id" });

// User
User.hasMany(Payment, { as: "payments", foreignKey: "user_id" });
Payment.belongsTo(User, { foreignKey: "user_id" });
