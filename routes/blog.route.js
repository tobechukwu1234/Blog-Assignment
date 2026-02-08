import express from 'express';
import { getAllBlog, createBlog, updateBlog, deleteBlog } from '../controllers/blog.controller.js';

export const router = express.Router();

router.route("/").get(getAllBlog).post(createBlog);
router.route("/:id").put(updateBlog).delete(deleteBlog);