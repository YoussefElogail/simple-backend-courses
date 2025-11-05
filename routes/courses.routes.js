const router = require("express").Router();
const {
  getAllCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse,
} = require("../controllers/coureses.controllers");
const allowedTo = require("../middlewares/allowedTo");
const { createCourseValidation } = require("../middlewares/valldationSchema");
const verifyToken = require("../middlewares/verifyToken");
const userRoles = require("../utils/userRoles");
// router.get("/", getAllCourses);
// router.get("/:courseId", getCourseById);
// router.post(
//   "/",
//   [
//     body("name")
//       .isString()
//       .withMessage("Name must be a string")
//       .isLength({ min: 3 })
//       .withMessage("Name must be at least 3 characters long"),
//     body("price")
//       .isNumeric()
//       .withMessage("Price must be a number")
//       .custom((value) => value > 0)
//       .withMessage("Price must be greater than 0"),
//   ],
//   createCourse
// );
// router.patch("/:courseId", updateCourse);
// router.delete("/:courseId", deleteCourse);

router
  .route("/")
  .get(getAllCourses)
  .post(verifyToken, createCourseValidation, createCourse);

router
  .route("/:courseId")
  .get(getCourseById)
  .patch(updateCourse)
  .delete(
    verifyToken,
    allowedTo(userRoles.ADMIN, userRoles.MANGER),
    deleteCourse
  );

module.exports = router;
