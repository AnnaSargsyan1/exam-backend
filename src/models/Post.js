import { Schema, Types, model } from "mongoose";

const postSchema = new Schema({
    media: {
        type: String,
        required: [ true, "Image is required" ]
    },
    description: {
        type: String,
        required: [ true, "Description is required" ]
    },
    userId: {
        type: Types.ObjectId,
        ref: "User"
    },
    comments: [{
        type: Types.ObjectId,
        ref: "Comment"
    }]
});

export default model("Post", postSchema);