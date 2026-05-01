const Comment = require('../models/Comment');

// Створити коментар
exports.createComment = async (req, res) => {

    try {

        const comment = new Comment(req.body);

        await comment.save();

        res.status(201).json(comment);

    } catch (error) {

        res.status(400).json({
            error: error.message
        });

    }
};

// Отримати коментарі поста
exports.getCommentsByPost = async (req, res) => {

    try {

        const comments = await Comment.find({
            post: req.params.postId
        }).sort({ createdAt: -1 });

        res.json(comments);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }
};