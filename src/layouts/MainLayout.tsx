
import { NavLink, Outlet } from 'react-router-dom';

import { useContext } from 'react';
import ThemeButton from '../components/ThemeButton';
import { ThemeContext } from '../context/ThemeContext';


function MainLayout(){
    const context = useContext(ThemeContext);
    if (!context) {
        return null; // Hoặc bạn có thể hiển thị một thông báo lỗi
    }
    const { theme } = context;

    return (
        <div className={theme}>
            <h1>My Blog App</h1>
            <ThemeButton />
            
            <nav>
                <NavLink to="/" className="nav-link">Home</NavLink> {" | "}
                <NavLink to="/posts" className="nav-link">Posts</NavLink>
            </nav>
               <hr />

               <Outlet />

               <footer>
                <p>&copy; 2024 My Blog App. All rights reserved.</p>
               </footer>
        </div>
    );     
}

export default MainLayout;