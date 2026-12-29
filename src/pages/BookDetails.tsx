import { useParams, Link } from "react-router-dom";
import { useLibraryStore } from "../store/libraryStore";

function BookDetails() {
    const { id } = useParams();

    const books = useLibraryStore((state) => state.books);

    const book = books.find((item) => item.id === Number(id));

    if (!book) {
        return (
            <div>
                <h1>Book Not Found</h1>
                <p>The requested book does not exist.</p>
                <Link to="/books">Back to Books</Link>
            </div>
        );
    }

    return (
        <div>
            <h1>Book Details</h1>

            <h2>{book.title}</h2>

            <p>Author: {book.author}</p>
            <p>Category: {book.category}</p>
            <p>ISBN: {book.isbn}</p>
            <p>Publication Year: {book.year}</p>

            <p>
                Status: {book.available ? "Available" : "Borrowed"}
            </p>

            <Link to="/books">Back to Books</Link>
        </div>
    );
}

export default BookDetails;
