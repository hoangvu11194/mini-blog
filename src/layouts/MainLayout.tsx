
import { NavLink, Outlet } from 'react-router-dom';

function MainLayout(){
    return (
        <div className="container">
            <h1>My Blog App</h1>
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