import { useRef, useState } from 'react';
import { createPost } from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';

// image ko canvas par chhota karke base64 bana dete hain, warna DB bhari ho jayega
function compressImage(file, maxSize = 900) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const img = new Image();
      img.onerror = reject;
      img.onload = () => {
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.75));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

export default function CreatePost({ onCreated }) {
  const { token, user } = useAuth();
  const [text, setText] = useState('');
  const [image, setImage] = useState('');
  const [error, setError] = useState('');
  const [posting, setPosting] = useState(false);
  const fileRef = useRef(null);

  const handleFile = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Please choose an image file');
      return;
    }
    setError('');
    setImage(await compressImage(file));
  };

  const removeImage = () => {
    setImage('');
    if (fileRef.current) fileRef.current.value = '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim() && !image) {
      setError('Write something or add an image first');
      return;
    }
    setPosting(true);
    setError('');
    try {
      const post = await createPost({ text, image }, token);
      onCreated(post);
      setText('');
      removeImage();
    } catch (err) {
      setError(err.message);
    } finally {
      setPosting(false);
    }
  };

  return (
    <form className="card create" onSubmit={handleSubmit}>
      <div className="row">
        <div className="avatar">{user.username[0].toUpperCase()}</div>
        <textarea
          placeholder="What's on your mind?"
          value={text}
          maxLength={1000}
          onChange={(e) => setText(e.target.value)}
          rows={2}
        />
      </div>

      {image && (
        <div className="preview">
          <img src={image} alt="preview" />
          <button type="button" className="remove" onClick={removeImage}>
            Remove
          </button>
        </div>
      )}

      {error && <p className="error">{error}</p>}

      <div className="create-actions">
        <label className="btn btn-ghost">
          Add photo
          <input ref={fileRef} type="file" accept="image/*" hidden onChange={handleFile} />
        </label>
        <button className="btn btn-primary" disabled={posting}>
          {posting ? 'Posting...' : 'Post'}
        </button>
      </div>
    </form>
  );
}
