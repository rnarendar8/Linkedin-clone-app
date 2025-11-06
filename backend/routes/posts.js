const express = require('express');
const router = express.Router();
const Post = require('../models/Post');
const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET || 'secretkey';

// middleware to get user from token
function auth(req, res, next){
  const authHeader = req.headers.authorization;
  if(!authHeader) return res.status(401).json({ message: 'No token' });
  const token = authHeader.split(' ')[1];
  try{
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  }catch(err){
    return res.status(401).json({ message: 'Invalid token' });
  }
}

// Get all posts (latest first)
router.get('/', async (req, res) => {
  try{
    const posts = await Post.find().sort({ createdAt: -1 });
    res.json(posts);
  }catch(err){
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create post (auth required)
router.post('/', auth, async (req, res) => {
  try{
    const { text } = req.body;
    if(!text) return res.status(400).json({ message: 'Post text required' });
    const post = new Post({ userId: req.user.id, name: req.user.name, text });
    await post.save();
    res.json(post);
  }catch(err){
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
