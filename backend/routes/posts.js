const express = require('express');
const Post = require('../models/Post');
const auth = require('../middleware/auth');

const router = express.Router();

// GET /api/posts?page=1&limit=5  -> public feed, newest first
router.get('/', async (req, res) => {
  try {
    const page = Math.max(parseInt(req.query.page) || 1, 1);
    const limit = Math.min(parseInt(req.query.limit) || 5, 20);

    const [posts, total] = await Promise.all([
      Post.find().sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
      Post.countDocuments(),
    ]);

    res.json({ posts, hasMore: page * limit < total });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Could not load posts' });
  }
});

// POST /api/posts  -> text ya image, dono me se ek zaroori
router.post('/', auth, async (req, res) => {
  try {
    const text = (req.body.text || '').trim();
    const image = req.body.image || '';

    if (!text && !image) {
      return res.status(400).json({ message: 'Write something or add an image' });
    }
    if (image && !image.startsWith('data:image/')) {
      return res.status(400).json({ message: 'Invalid image' });
    }

    const post = await Post.create({
      user: req.user.id,
      username: req.user.username,
      text,
      image,
    });
    res.status(201).json(post);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Could not create post' });
  }
});

// PUT /api/posts/:id/like  -> like / unlike toggle
router.put('/:id/like', auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    const index = post.likes.findIndex((l) => l.user.toString() === req.user.id);
    if (index === -1) {
      post.likes.push({ user: req.user.id, username: req.user.username });
    } else {
      post.likes.splice(index, 1);
    }
    await post.save();
    res.json(post);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Could not update like' });
  }
});

// POST /api/posts/:id/comment
router.post('/:id/comment', auth, async (req, res) => {
  try {
    const text = (req.body.text || '').trim();
    if (!text) return res.status(400).json({ message: 'Comment cannot be empty' });

    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    post.comments.push({ user: req.user.id, username: req.user.username, text });
    await post.save();
    res.status(201).json(post);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Could not add comment' });
  }
});

module.exports = router;
