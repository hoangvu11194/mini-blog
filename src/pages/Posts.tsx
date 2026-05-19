import { useEffect, useState } from "react";
import {Link} from "react-router-dom";
import type { Post } from "../types/Post";

function Posts() {
  const [posts, setPosts] = useState<Post[]>([]);

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/posts")
            .then((response) => response.json())
            .then((data) => setPosts(data.slice(0, 10))) // Lấy 10 bài viết đầu tiên
            .catch((error) => console.error("Error fetching posts:", error));
    }, []);
  return (
    <div>
      <h1>List post</h1>
      {posts.map((post) => (
        <div key={post.id}>
            <h2>{post.title}</h2>
            <p>{post.body}</p>
            <Link to={`/posts/${post.id}`}>Detail</Link>
      <hr />
        </div>
      ))}
    </div>
  );
}

export default Posts;