import { Link, useNavigate } from "react-router-dom";
import { logout } from "../services/authService";

function Navbar() {
    const navigate = useNavigate();

    function handleLogout() {
        logout();
        navigate("/login");
    }

    return (
        <nav aria-label="Main navigation">
            <h2>Library Management System</h2>

            <div>
                <Link to="/dashboard">Dashboard</Link>
                {" | "}
                <Link to="/books">Books</Link>
                {" | "}
                <Link to="/borrowed">Borrowed Books</Link>
                {" | "}
                <button
                    type="button"
                    onClick={handleLogout}
                    aria-label="Log out of your account"
                >
                    Logout
                </button>
            </div>
        </nav>
    );
}

export default Navbar;
