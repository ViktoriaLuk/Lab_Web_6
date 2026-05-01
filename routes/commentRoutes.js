const express = require('express');

const router = express.Router();

const {
    createComment,
    getCommentsByPost
} = require('../controllers/commentController');

// POST /api/comments
router.post('/', createComment);

// GET /api/comments/post/:postId
router.get('/post/:postId', getCommentsByPost);

module.exports = router;