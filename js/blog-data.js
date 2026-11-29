const BLOG_POSTS_DATA = [];

function getBlogPostById(id) {
  return BLOG_POSTS_DATA.find(p => p.id === id);
}
