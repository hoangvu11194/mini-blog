import { useContext } from "react";
import { ThemeContext  } from "../context/ThemeContext";

function ThemeButton() {
    const context = useContext(ThemeContext);

    if (!context) {
        return null; // Hoặc bạn có thể hiển thị một thông báo lỗi
    }

    const { theme, toggleTheme } = context;

    return (
        <button onClick={toggleTheme}>
            Switch to {theme === "light" ? "dark" : "light"} mode
        </button>
    );
}

export default ThemeButton;