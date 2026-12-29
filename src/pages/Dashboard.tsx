import { useLibraryStore } from "../store/libraryStore";

function Dashboard() {
    const books = useLibraryStore((state) => state.books);
    const loading = useLibraryStore((state) => state.loading);
    const error = useLibraryStore((state) => state.error);

    if (loading) {
        return <p>Loading dashboard...</p>;
    }

    if (error) {
        return <p>Error loading dashboard: {error}</p>;
    }

    const totalBooks = books.length;

    const availableBooks = books.filter(
        (book) => book.available
    ).length;

    const borrowedBooks = books.filter(
        (book) => !book.available
    ).length;

    return (
        <div>
            <h1>Library Dashboard</h1>

            <p>Welcome to the Library Book Lending System!</p>

            {totalBooks === 0 && (
                <p>No books have been added to the library yet.</p>
            )}

            <div>
                <h3>Total Books</h3>
                <p>{totalBooks}</p>
            </div>

            <div>
                <h3>Available Books</h3>
                <p>{availableBooks}</p>
            </div>

            <div>
                <h3>Borrowed Books</h3>
                <p>{borrowedBooks}</p>
            </div>
        </div>
    );
}

export default Dashboard;
