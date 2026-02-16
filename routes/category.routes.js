const express = require("express");
const router = express.Router();

const {
  createCategoryController,
  getAllCategoryController,
  getCategoryByIdController,
  getCategoryByNameController,
  deleteCategoryByIdController,
  updateCategoriesByIdController,
} = require("../controllers/category.controller");
const {
  validateCreateCategory,
  validId,
  validName,
} = require("../middlewares/category.middleware");
const {
  isAuthenticated,
  isAdmin,
} = require("../middlewares/authentication.middleware");

router.post("/new", validateCreateCategory, createCategoryController);
router.get("/", getAllCategoryController);
router.get("/:id", validId, getCategoryByIdController);
router.get(
  "/name/:name",
  validName,
  getCategoryByNameController
);
router.delete(
  "/:id",
  validId,
  deleteCategoryByIdController
);

router.put("/:id", validId, updateCategoriesByIdController)

module.exports = router;
