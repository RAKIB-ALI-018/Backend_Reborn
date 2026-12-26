import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import axios from 'axios';

const CreatePost = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    setLoading(true);

    try {
      await axios.post('http://localhost:3000/create_post', formData);
      navigate('/feed');
    } catch (err) {
      console.error(err);
      alert('Could not create the post.');
      setLoading(false);
    }
  };

  return (
    <div className="create-page">
      <form className="create-card" onSubmit={handleSubmit}>
        <h1>New post</h1>
        <input type="file" name="image" accept="image/*" required />
        <textarea name="caption" placeholder="Write a caption..." rows="3" />
        <button type="submit" disabled={loading}>
          {loading ? 'Sharing...' : 'Share post'}
        </button>
      </form>
    </div>
  );
};

export default CreatePost;