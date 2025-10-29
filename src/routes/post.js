import express from "express";
import postController from "../controllers/postController.js";
import { isAuthenticated } from "../middlewares/isAuthenticated.js";
import { upload } from "../services/upload.js";

export const postRouter = express.Router();

postRouter.post("/", isAuthenticated, upload.single("post_media"), postController.addPost);
postRouter.delete("/comment/:id", isAuthenticated, postController.deleteComment);
postRouter.post("/:id/comment", isAuthenticated, postController.addComment);

postRouter.get("/:id", postController.getPost);