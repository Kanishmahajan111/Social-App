import { useState } from 'react';
import { addComment, toggleLike } from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';

function timeAgo(dateString) {
  const mins = Math.floor((Date.now() - new Date(dateString)) / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

export default function PostCard({ post, onUpdate }) {
  const { user, token } = useAuth();
  const [showComments, setShowComments] = useState(false);
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');

  const liked = post.likes.some((l) => l.user === user.id);

  const handleLike = async () => {
    // pehle UI badal do (instant feel), fir server se confirm
    const optimistic = {
      ...post,
      likes: liked
        ? post.likes.filter((l) => l.user !== user.id)
        : [...post.likes, { user: user.id, username: user.username }],
    };
    onUpdate(optimistic);
    try {
      onUpdate(await toggleLike(post._id, token));
    } catch (err) {
      onUpdate(post); // fail hua to purana wapas
      setError(err.message);
    }
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    try {
      onUpdate(await addComment(post._id, comment, token));
      setComment('');
      setError('');
    } catch (err) {
      setError(err.message);
    }
  };

  // hover par dikhane ke liye kin logon ne like kiya
  const likedBy = post.likes.map((l) => l.username).join(', ');

  return (
    <article className="card post">
      <div className="post-head">
        <div className="avatar">{post.username[0].toUpperCase()}</div>
        <div>
          <strong>{post.username}</strong>
          <span className="muted time">{timeAgo(post.createdAt)}</span>
        </div>
      </div>

      {post.text && <p className="post-text">{post.text}</p>}
      {post.image && <img className="post-img" src={post.image} alt="post" loading="lazy" />}

      <div className="post-actions">
        <button
          className={`action ${liked ? 'liked' : ''}`}
          onClick={handleLike}
          title={likedBy || 'No likes yet'}
        >
          {liked ? '♥' : '♡'} {post.likes.length} {post.likes.length === 1 ? 'Like' : 'Likes'}
        </button>
        <button className="action" onClick={() => setShowComments(!showComments)}>
          Comments ({post.comments.length})
        </button>
      </div>

      {error && <p className="error">{error}</p>}

      {showComments && (
        <div className="comments">
          {post.comments.map((c, i) => (
            <p key={i} className="comment">
              <strong>{c.username}</strong> {c.text}
            </p>
          ))}
          <form className="comment-form" onSubmit={handleComment}>
            <input
              placeholder="Write a comment"
              value={comment}
              maxLength={300}
              onChange={(e) => setComment(e.target.value)}
            />
            <button className="btn btn-primary">Send</button>
          </form>
        </div>
      )}
    </article>
  );
}
