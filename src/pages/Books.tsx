import { useLibraryStore } from "../store/libraryStore";

function Books() {
    const books = useLibraryStore((state) => state.books);
    const loading = useLibraryStore((state) => state.loading);
    const error = useLibraryStore((state) => state.error);

    if (loading) {
        return <p>Loading books...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <div>
            <h1>Library Books</h1>

            {books.length === 0 ? (
                <p>No books available.</p>
            ) : (
                <div>
                    {books.map((book) => (
                        <div key={book.id}>
                            <h3>{book.title}</h3>
                            <p>Author: {book.author}</p>
                            <p>Category: {book.category}</p>
                            <p>ISBN: {book.isbn}</p>
                            <p>Year: {book.year}</p>
                            <p>
                                Status: {book.available ? "Available" : "Borrowed"}
                            </p>
                            <hr />
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Books;
