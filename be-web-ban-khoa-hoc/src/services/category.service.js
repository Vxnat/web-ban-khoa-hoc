import Category from "../models/category.model.js";
import { StatusCodes } from "http-status-codes";
import CustomError from "../exception/CustomError.js";

class CategoryService {
  // [GET] /categories
  async getAllCategories(query) {
    try {
      const limit = Number(query.limit) || null;
      const categories = await Category.findAll({
        attributes: ["id", "name"],
        order: [["name", "ASC"]],
        limit,
      });
      return { data: categories };
    } catch (error) {
      throw error;
    }
  }

  // [GET] /categories/tree
  async getCategoryTree() {
    try {
      const categories = await Category.findAll({ raw: true });

      const map = {};
      const tree = [];

      categories.forEach((cat) => {
        map[cat.id] = { ...cat, children: [] };
      });

      categories.forEach((cat) => {
        if (cat.parent_id) {
          map[cat.parent_id].children.push(map[cat.id]);
        } else {
          tree.push(map[cat.id]);
        }
      });

      return { data: tree };
    } catch (error) {
      throw error;
    }
  }

  async getRootCategoryId(categoryId) {
    let currentId = categoryId;

    while (true) {
      const category = await Category.findByPk(currentId, {
        attributes: ["id", "parent_id"],
      });

      if (!category || !category.parent_id) {
        // Hien tai la root
        return category.id;
      }

      // tiep tuc di len
      currentId = category.parent_id;
    }
  }

  async getDescendantCategoryIds(categoryId) {
    const descendants = [];

    async function recurse(id) {
      descendants.push(id);
      const children = await Category.findAll({ where: { parent_id: id } });
      for (const child of children) {
        await recurse(child.id);
      }
    }

    await recurse(Number(categoryId));
    return descendants;
  }

  async getRelatedCategoryIds(categoryId) {
    const rootId = await this.getRootCategoryId(categoryId);
    const descendants = await this.getDescendantCategoryIds(rootId);
    return descendants;
  }

  // [GET] /categories/:id/related
  async getRelatedCategories(categoryId) {
    // 1. Tìm root của category
    const rootId = await this.getRootCategoryId(categoryId);

    // 2. Lấy tất cả con cháu của root
    const descendants = await this.getDescendantCategoryIds(rootId);

    // 3. Lấy thông tin
    const categories = await Category.findAll({
      where: { id: descendants },
      attributes: ["id", "name"],
      limit: 6,
    });

    return { data: categories };
  }

  // [POST] /
  async createCategory(data) {
    try {
      await Category.create(data);
    } catch (error) {
      throw error;
    }
  }

  // [PUT] /:id
  async updateCategory(id, data) {
    try {
      const c = await Category.findOne({ where: { id } });
      if (!c)
        throw new CustomError("Không tìm thấy danh mục", StatusCodes.NOT_FOUND);
      await c.update(data);
    } catch (error) {
      throw error;
    }
  }

  // [DELETE] /:id
  async deleteCategory(id) {
    try {
      const c = await Category.findOne({ where: { id } });
      if (!c)
        throw new CustomError("Không tìm thấy danh mục", StatusCodes.NOT_FOUND);
      await c.destroy();
    } catch (error) {
      throw error;
    }
  }
}

export default new CategoryService();
