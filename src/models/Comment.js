import { Types, Schema, model } from "mongoose";

const commentSchema = new Schema({
    text: {
        type: String,
        required: [true, "Comment text is required"]
    },
    userId: {
        type: Types.ObjectId,
        ref: "User"
    },
    postId: {
        type: Types.ObjectId,
        ref: "Post"
    }
});

export default model("Comment", commentSchema);