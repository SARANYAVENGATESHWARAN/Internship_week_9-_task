const express = require('express');
const router = express.Router();

let comments = [];

// Get all comments
router.get('/', (req, res) => {
  res.json(comments);
});

// Add comment
router.post('/', (req, res) => {
  const { postId, text } = req.body;

  if (!postId || !text) {
    return res.status(400).json({ message: 'postId and text required' });
  }

  const newComment = {
    id: Date.now(),
    postId,
    text,
    createdAt: new Date()
  };

  comments.push(newComment);

  res.status(201).json(newComment);
});

module.exports = router;
