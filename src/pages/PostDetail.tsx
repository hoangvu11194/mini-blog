import { useEffect, useState } from "react";
import { useParams,useNavigate } from "react-router-dom";

import type { Post } from "../types/Post";


function PostDetail() {
    const { id } = useParams();
    const [post, setPost] = useState<Post | null>(null);
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPost = async () => {
            try {
                const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
                if (!response.ok) {
                    throw new Error("Failed to fetch post");
                }
                const data: Post = await response.json();
                setPost(data);
                
            } catch (error) {
                console.error(error);
                navigate("/posts");
            } finally {
                setLoading(false);
            }
        };

        fetchPost();
    }, [id, navigate]);

    if (loading) {
        return <p>Loading post...</p>;
    }

    if(!post) {
        return <p>Post not found.</p>;
    }

    return (
        <div>
            <h2>Post Detail</h2>
            <h3>{post.title}</h3>
            <p>{post.body}</p>
            <button onClick={() => navigate(-1)}>Back</button>

        </div>
    );
}

export default PostDetail;