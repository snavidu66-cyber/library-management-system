import { useLibraryStore } from "../store/libraryStore";

function BorrowedBooks() {
    const books = useLibraryStore((state) => state.books);
    const loading = useLibraryStore((state) => state.loading);
    const error = useLibraryStore((state) => state.error);
    const returnBook = useLibraryStore((state) => state.returnBook);

    if (loading) {
        return <p>Loading borrowed books...</p>;
    }

    if (error) {
        return <p>Error loading borrowed books: {error}</p>;
    }

    const borrowedBooks = books.filter(
        (book) => !book.available
    );

    return (
        <div>
            <h1>Borrowed Books</h1>

            <h3>Total Borrowed Books: {borrowedBooks.length}</h3>

            {borrowedBooks.length === 0 ? (
                <p>No books are currently borrowed.</p>
            ) : (
                <div>
                    {borrowedBooks.map((book) => (
                        <div key={book.id}>
                            <h3>{book.title}</h3>
                            <p>Author: {book.author}</p>
                            <p>Category: {book.category}</p>
                            <p>ISBN: {book.isbn}</p>

                            <p>Status: Borrowed</p>

                            <button
                                onClick={() => returnBook(book.id)}
                            >
                                Return Book
                            </button>

                            <hr />
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default BorrowedBooks;
