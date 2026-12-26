import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Feed = () => {
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        axios.get('http://localhost:3000/posts')
            .then((res) => setPosts([...res.data.posts].reverse())) // newest first
            .catch((err) => console.error(err));
    }, []);

    return (
        <main className="feed">
            {posts.length === 0 && <p className="feed-message">No posts to show.</p>}

            {posts.map((post) => (
                <article className="post" key={post._id}>
                    <img src={post.image} alt={post.caption || 'Post'} />
                    <p>{post.caption}</p>
                </article>
            ))}
        </main>
    );
};

export default Feed;