import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";
import slugify from "slugify";

const Category = sequelize.define(
  "category",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    slug: {
      type: DataTypes.STRING,
      allowNull: true,
      unique: true,
    },
    parent_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue: null,
    },
  },
  {
    tableName: "categories",
    timestamps: false,
  }
);

Category.beforeCreate((category) => {
  if (!category.slug) {
    category.slug = slugify(category.name, { lower: true, strict: true });
  }
});

Category.beforeUpdate((category) => {
  if (category.changed("name")) {
    category.slug = slugify(category.name, { lower: true, strict: true });
  }
});

export default Category;
