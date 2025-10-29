import { Types } from "mongoose";
import { Comment, Post } from "../models/index.js";

class PostController {
    async addPost(req, res) {
        try {
            if (!req.body) {
                return res.status(400).send({ error: true, message: "Payload is required." });
            }
            let { description } = req.body;
            description = description?.trim();
            if (!description || description.length < 10 || description.length > 500) {
                return res.status(400).send({ error: true, message: "Post description should be 10-500 character long."});
            }
            await Post.create({
                media: req.file.filename,
                description,
                userId: req.user._id
            });
            return res.send({ error: false, message: "Post added successfully" });
        } catch(err) {
            return res.status(500).send({ error: true, message: "Server error", payload: err });
        }
    }
    async getPost(req, res) {
        try {
            const { id } = req.params;
            if (!Types.ObjectId.isValid(id)) {
                return res.status(400).send({ error: true, message: "Invalid post ID format."});
            }
            const post = await Post.findById(id).populate({ path: "comments" });
            if (!post) {
                return res.status(404).send({ error: true, message: "Post not found."});
            }
            return res.send({ error: false, message: "Success", payload: post });
        } catch(err) {
            return res.status(500).send({ error: true, message: "Server error", payload: err });
        }
    }
    async addComment(req, res) {
        try {

            if (!req.body) {
                return res.status(400).send({ error: true, message: "Payload is required." });
            }
            const { id } = req.params;
            if (!Types.ObjectId.isValid(id)) {
                return res.status(400).send({ error: true, message: "Invalid post id format." });
            }
            let { text } = req.body;
            text = text.trim();
            if (!text || text.length < 10 || text.lenght > 100) {
                return res.status(400).send({ error: true, message: "Comment text should be 10-100 character long." });
            }
            const post = await Post.findById(id);
            if (!post) {
                return res.status(404).send({ error: true, message: "Post not found." });
            }

            const comment = await Comment.create({
                text,
                userId: req.user._id,
                postId: id
            });
            post.comments.push(comment._id);
            await post.save();
            return res.send({ error: false, message: "Comment added successfully." });
        } catch(err) {
            return res.status(500).send({ error: true, message: "Server error", payload: err });
        }
    }
    async deleteComment(req, res) {
        try {
            const { id } = req.params;
            if (!Types.ObjectId.isValid(id)) {
                return res.status(400).send({ error: true, message: "Invalid comment id format" });
            }
            const comment = await Comment.findOne({ _id: id, userId: req.user._id});
            if (!comment) {
                return res.status(404).send({ error: true, message: "No comment with provided id or you don't have a permission to delete this comment." });
            }
            await Post.updateOne({ _id: comment.postId }, { $pull: { comments: id }});
            await Comment.deleteOne({ _id: id });
            return res.send({ error: false, message: "Successfully deleted" });
        } catch(err) {
            return res.status(500).send({ error: true, message : "Server error", payload: err });
        }
    }
}

export default new PostController();