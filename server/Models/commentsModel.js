const mongoose = require('mongoose')

const commentsSchema = new mongoose.Schema({
    name: String,
    commentText: String,
    isLiked: Boolean,
    color: String
})

const CommentModel = new mongoose.model("comments", commentsSchema)

module.exports = CommentModel