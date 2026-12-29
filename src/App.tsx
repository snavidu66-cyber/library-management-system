import { useEffect } from "react";
import { Routes, Route, Navigate, Link } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Dashboard from "./pages/Dashboard";
import Books from "./pages/Books";
import BorrowedBooks from "./pages/BorrowedBooks";
import Login from "./pages/Login";
import BookDetails from "./pages/BookDetails";
import { useLibraryStore } from "./store/libraryStore";

function App() {
    const loadBooks = useLibraryStore((state) => state.loadBooks);

    useEffect(() => {
        loadBooks();
    }, [loadBooks]);

    return (
        <div>
            <Routes>
                <Route path="/login" element={<Login />} />

                <Route
                    path="/"
                    element={<Navigate to="/dashboard" replace />}
                />

                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>
                            <>
                                <Navbar />
                                <Dashboard />
                            </>
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/books"
                    element={
                        <ProtectedRoute>
                            <>
                                <Navbar />
                                <Books />
                            </>
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/books/:id"
                    element={
                        <ProtectedRoute>
                            <>
                                <Navbar />
                                <BookDetails />
                            </>
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/borrowed"
                    element={
                        <ProtectedRoute>
                            <>
                                <Navbar />
                                <BorrowedBooks />
                            </>
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="*"
                    element={
                        <div>
                            <h1>404 - Page Not Found</h1>
                            <p>The requested page could not be found.</p>
                            <Link to="/dashboard">Back to Dashboard</Link>
                        </div>
                    }
                />
            </Routes>
        </div>
    );
}

export default App;