
import { useLibraryStore } from "../store/libraryStore";

function Dashboard() {
    const books = useLibraryStore((state) => state.books);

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
