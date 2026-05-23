import { useEffect, useState, useMemo } from "react";
import {Link} from "react-router-dom";
import type { Post } from "../types/Post";
import "./Posts.css";

function Posts() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);//dang tải dữ liệu

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/posts")
            .then((response) => response.json())
            .then((data: Post[]) => {
              setPosts(data.slice(0, 20));
              setLoading(false);//đã tải xong dữ liệu
            })
            .catch((error) => console.error("Error fetching posts:", error));
            
    }, []);

    const keyword=search.trim().toLowerCase();   

    const filteredPosts = useMemo(() => {
      if(keyword === "") return posts;
        
      return posts.filter((post) =>
            post.title.toLowerCase().includes(keyword)
        );
    }, [posts, search]);

    if(loading) {
        return <div>Loading...</div>;
    }
    if(!loading && search && filteredPosts.length === 0) {
        return <div>No posts found.</div>;
    }   
  return (
    <div>
      <h1>List post</h1>
      <input
        type="text"
        placeholder="Search by title..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <p>Result: {filteredPosts.length} </p>

      {filteredPosts.map((post) => (
        <div key={post.id}>
            <h2>{post.title}</h2>
            <p>{post.body.slice(0,100)} ...</p>
            <Link to={`/posts/${post.id}`}>Detail</Link>
      <hr />
        </div>
      ))}
    </div>
  );
}

export default Posts;