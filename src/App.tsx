import { useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Dashboard from "./pages/Dashboard";
import Books from "./pages/Books";
import BorrowedBooks from "./pages/BorrowedBooks";
import Login from "./pages/Login";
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
                    element={<h1>404 - Page Not Found</h1>}
                />
            </Routes>
        </div>
    );
}

export default App;