import { useCallback,useState } from "react";
import Button from "../components/Button";


function Home() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState("");
  
  const increment = useCallback(() => {
    setCount((prev) => prev + 1);
    console.log("Home rendered");
  }, []);

  return (
    <div>
      <h1>🏠 Home Page</h1>
      <h2>Count: {count}</h2>
      <Button onClick={increment}>Increase</Button>
      <hr/>
      <input
        type="text"
        placeholder="Type something..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <p>Welcome to my blog app.</p>
      
    </div>
  );
}

export default Home;