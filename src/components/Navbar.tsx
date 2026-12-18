import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav>
            <h2>Library Management System</h2>

            <div>
                <Link to="/dashboard">Dashboard</Link>
                {" | "}
                <Link to="/books">Books</Link>
                {" | "}
                <Link to="/borrowed">Borrowed Books</Link>
            </div>
        </nav>
    );
}

export default Navbar;
