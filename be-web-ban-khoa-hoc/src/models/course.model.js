import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";
import slugify from "slugify";

const Course = sequelize.define(
  "course",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    slug: {
      type: DataTypes.STRING,
      allowNull: true,
      unique: true,
    },
    description: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM(
        "draft",
        "pending",
        "approved",
        "rejected",
        "blocked"
      ),
      allowNull: false,
      defaultValue: "draft",
    },
    instructor_id: {
      type: DataTypes.STRING,
      allowNull: false,
      references: {
        model: "users",
        key: "id",
      },
    },
    benefits: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    introduction: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    thumbnail: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    original_price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    discounted_price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
    },
    published_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    tableName: "courses",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
  }
);

Course.beforeCreate((course) => {
  if (!course.slug) {
    course.slug = slugify(course.title, { lower: true, strict: true });
  }
});

Course.beforeUpdate((course) => {
  if (course.changed("title")) {
    course.slug = slugify(course.title, { lower: true, strict: true });
  }
});

export default Course;
