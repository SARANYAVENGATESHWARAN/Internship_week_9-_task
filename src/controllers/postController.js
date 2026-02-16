// Temporary in-memory storage
let posts = [];

// ==============================
// GET ALL POSTS
// ==============================
exports.getAllPosts = (req, res) => {
  res.status(200).json({
    success: true,
    data: posts
  });
};

// ==============================
// GET POST BY ID
// ==============================
exports.getPostById = (req, res) => {
  const postId = parseInt(req.params.id);

  const post = posts.find(p => p.id === postId);

  if (!post) {
    return res.status(404).json({
      success: false,
      message: 'Post not found'
    });
  }

  res.status(200).json({
    success: true,
    data: post
  });
};

// ==============================
// CREATE POST
// ==============================
exports.createPost = (req, res) => {
  const { title, content, email } = req.body;

  if (!title || !content || !email) {
    return res.status(400).json({
      success: false,
      message: 'Title, content and email are required'
    });
  }

  const newPost = {
    id: posts.length + 1,
    title,
    content,
    email,
    createdAt: new Date()
  };

  posts.push(newPost);

  res.status(201).json({
    success: true,
    message: 'Post created successfully',
    data: newPost
  });
};

// ==============================
// UPDATE POST
// ==============================
exports.updatePost = (req, res) => {
  const postId = parseInt(req.params.id);
  const { title, content } = req.body;

  const post = posts.find(p => p.id === postId);

  if (!post) {
    return res.status(404).json({
      success: false,
      message: 'Post not found'
    });
  }

  if (title) post.title = title;
  if (content) post.content = content;

  res.status(200).json({
    success: true,
    message: 'Post updated successfully',
    data: post
  });
};

// ==============================
// DELETE POST
// ==============================
exports.deletePost = (req, res) => {
  const postId = parseInt(req.params.id);

  const postIndex = posts.findIndex(p => p.id === postId);

  if (postIndex === -1) {
    return res.status(404).json({
      success: false,
      message: 'Post not found'
    });
  }

  posts.splice(postIndex, 1);

  res.status(200).json({
    success: true,
    message: 'Post deleted successfully'
  });
};
