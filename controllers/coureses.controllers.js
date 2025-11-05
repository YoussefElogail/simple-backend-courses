const { validationResult } = require("express-validator");
const Course = require("../models/course.model");
const { ERROR, FAIL, SUCCESS } = require("../utils/httpStatusText");

const getAllCourses = async (req, res) => {
  const { limit, page } = req.query;
  const courses = await Course.find(
    {
      //  price: { $gt: 200 } // Example of filtering
    },
    { __v: false }
  )
    .limit(limit || 10)
    .skip(page ? (page - 1) * limit : 0);
  res.json({
    status: SUCCESS,
    data: { courses },
  });
};

const getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.courseId);
    if (!course)
      return res.status(404).json({
        status: FAIL,
        data: { course: null },
      });
    return res.json({
      status: SUCCESS,
      data: { course },
    });
  } catch (error) {
    return res.status(400).json({
      status: ERROR,
      message: error.message,
      data: null,
    });
  }
};

const createCourse = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      status: FAIL,
      errors: errors.array(),
    });
  }
  const newCourse = new Course(req.body);
  await newCourse.save();
  res.status(201).json({
    status: SUCCESS,
    data: { course: newCourse },
  });
};

const updateCourse = async (req, res) => {
  const courseId = req.params.courseId;
  try {
    const course = await Course.findByIdAndUpdate(courseId, {
      $set: { ...req.body },
    });
    res.status(200).json({
      status: SUCCESS,
      data: { course },
    });
  } catch (error) {
    return res.status(400).json({
      status: ERROR,
      message: error.message,
    });
  }
};

const deleteCourse = async (req, res) => {
  const courseId = req.params.courseId;
  await Course.deleteOne({ _id: courseId });
  res.status(200).json({
    status: SUCCESS,
    data: null,
  });
};
module.exports = {
  getAllCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse,
};
