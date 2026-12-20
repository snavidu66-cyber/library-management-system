import BookForm from "../components/BookForm";
import { useState } from "react";
import { useLibraryStore } from "../store/libraryStore";

function Books() {
    const books = useLibraryStore((state) => state.books);
    const loading = useLibraryStore((state) => state.loading);
    const error = useLibraryStore((state) => state.error);
    const addBook = useLibraryStore((state) => state.addBook);

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [availability, setAvailability] = useState("All");

    const filteredBooks = books.filter((book) => {
        const matchesSearch =
            book.title.toLowerCase().includes(search.toLowerCase()) ||
            book.author.toLowerCase().includes(search.toLowerCase());

        const matchesCategory =
            category === "All" || book.category === category;

        const matchesAvailability =
            availability === "All" ||
            (availability === "Available" && book.available) ||
            (availability === "Borrowed" && !book.available);

        return matchesSearch && matchesCategory && matchesAvailability;
    });

    if (loading) {
        return <p>Loading books...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <div>
            <h1>Library Books</h1>
            <BookForm onAddBook={addBook} />

            <input
                type="text"
                placeholder="Search by title or author..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
            >
                <option value="All">All Categories</option>
                <option value="Fantasy">Fantasy</option>
            </select>

            <select
                value={availability}
                onChange={(e) => setAvailability(e.target.value)}
            >
                <option value="All">All Books</option>
                <option value="Available">Available</option>
                <option value="Borrowed">Borrowed</option>
            </select>

            <h3>Showing {filteredBooks.length} books</h3>

            {filteredBooks.length === 0 ? (
                <p>No matching books found.</p>
            ) : (
                <div>
                    {filteredBooks.map((book) => (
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
