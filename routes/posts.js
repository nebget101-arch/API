const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');

// In-memory posts database
let posts = [
  { id: '1', title: 'First Post', content: 'This is the first post', author: 'John', createdAt: '2026-01-01' },
  { id: '2', title: 'Second Post', content: 'This is the second post', author: 'Jane', createdAt: '2026-01-02' },
  { id: '3', title: 'Third Post', content: 'This is the third post', author: 'Bob', createdAt: '2026-01-03' },
  { id: '4', title: 'Fourth Post', content: 'This is the fourth post', author: 'Alice', createdAt: '2026-01-04' },
  { id: '5', title: 'Fifth Post', content: 'This is the fifth post', author: 'John', createdAt: '2026-01-05' }
];

// GET all posts with pagination
router.get('/', (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const startIndex = (page - 1) * limit;
  const endIndex = page * limit;
  
  let filteredPosts = [...posts];
  
  // Filter by author
  if (req.query.author) {
    filteredPosts = filteredPosts.filter(
      p => p.author.toLowerCase() === req.query.author.toLowerCase()
    );
  }
  
  // Search in title and content
  if (req.query.search) {
    const searchTerm = req.query.search.toLowerCase();
    filteredPosts = filteredPosts.filter(
      p => p.title.toLowerCase().includes(searchTerm) || 
           p.content.toLowerCase().includes(searchTerm)
    );
  }
  
  const paginatedPosts = filteredPosts.slice(startIndex, endIndex);
  
  const pagination = {
    currentPage: page,
    totalPages: Math.ceil(filteredPosts.length / limit),
    totalItems: filteredPosts.length,
    itemsPerPage: limit
  };
  
  res.json({
    success: true,
    data: paginatedPosts,
    pagination
  });
});

// GET single post
router.get('/:id', (req, res) => {
  const post = posts.find(p => p.id === req.params.id);
  
  if (!post) {
    return res.status(404).json({
      success: false,
      error: 'Post not found'
    });
  }
  
  res.json({
    success: true,
    data: post
  });
});

// POST create new post
router.post('/', (req, res) => {
  const { title, content, author } = req.body;
  
  if (!title || !content) {
    return res.status(400).json({
      success: false,
      error: 'Title and content are required'
    });
  }
  
  const newPost = {
    id: uuidv4(),
    title,
    content,
    author: author || 'Anonymous',
    createdAt: new Date().toISOString().split('T')[0]
  };
  
  posts.push(newPost);
  
  res.status(201).json({
    success: true,
    data: newPost
  });
});

// PUT update post
router.put('/:id', (req, res) => {
  const postIndex = posts.findIndex(p => p.id === req.params.id);
  
  if (postIndex === -1) {
    return res.status(404).json({
      success: false,
      error: 'Post not found'
    });
  }
  
  const { title, content, author } = req.body;
  
  posts[postIndex] = {
    ...posts[postIndex],
    title: title || posts[postIndex].title,
    content: content || posts[postIndex].content,
    author: author || posts[postIndex].author
  };
  
  res.json({
    success: true,
    data: posts[postIndex]
  });
});

// DELETE post
router.delete('/:id', (req, res) => {
  const postIndex = posts.findIndex(p => p.id === req.params.id);
  
  if (postIndex === -1) {
    return res.status(404).json({
      success: false,
      error: 'Post not found'
    });
  }
  
  const deletedPost = posts.splice(postIndex, 1);
  
  res.json({
    success: true,
    message: 'Post deleted successfully',
    data: deletedPost[0]
  });
});

module.exports = router;
