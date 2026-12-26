import { useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import { useLibraryStore } from "./store/libraryStore";
import Books from "./pages/Books";
import BorrowedBooks from "./pages/BorrowedBooks";


function App() {
    const loadBooks = useLibraryStore((state) => state.loadBooks);

    useEffect(() => {
        loadBooks();
    }, [loadBooks]);

    return (
        <div>
            <Navbar />

            <main>
                <Routes>
                    <Route path="/" element={<Navigate to="/dashboard" />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/books" element={<Books />} />
                    <Route path="/borrowed" element={<BorrowedBooks />} />
                    <Route path="*" element={<h1>404 - Page Not Found</h1>} />
                </Routes>
            </main>
        </div>
    );
}

export default App;
