import { useEffect, useState } from 'react';
import { getPosts } from '../api.js';
import CreatePost from '../components/CreatePost.jsx';
import PostCard from '../components/PostCard.jsx';

export default function Feed() {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadPosts = async (pageNo) => {
    setLoading(true);
    setError('');
    try {
      const data = await getPosts(pageNo);
      // page 1 par list replace, baaki pages par aage jodte hain
      setPosts((prev) => (pageNo === 1 ? data.posts : [...prev, ...data.posts]));
      setHasMore(data.hasMore);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPosts(page);
  }, [page]);

  // naya post feed ke top par
  const handleNewPost = (post) => setPosts((prev) => [post, ...prev]);

  // like/comment ke baad us post ko updated version se badal do
  const handlePostUpdate = (updated) =>
    setPosts((prev) => prev.map((p) => (p._id === updated._id ? updated : p)));

  return (
    <main className="feed">
      <CreatePost onCreated={handleNewPost} />

      {posts.map((post) => (
        <PostCard key={post._id} post={post} onUpdate={handlePostUpdate} />
      ))}

      {!loading && posts.length === 0 && !error && (
        <p className="muted center">No posts yet. Be the first to share something.</p>
      )}
      {error && <p className="error center">{error}</p>}
      {loading && <p className="muted center">Loading...</p>}

      {hasMore && !loading && (
        <button className="btn btn-ghost more" onClick={() => setPage(page + 1)}>
          Load more
        </button>
      )}
    </main>
  );
}
