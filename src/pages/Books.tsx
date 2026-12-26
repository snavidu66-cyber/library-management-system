import BookForm from "../components/BookForm";
import { useState } from "react";
import { useLibraryStore } from "../store/libraryStore";
import type { Book } from "../types/Book";

function Books() {
    const books = useLibraryStore((state) => state.books);
    const loading = useLibraryStore((state) => state.loading);
    const error = useLibraryStore((state) => state.error);
    const addBook = useLibraryStore((state) => state.addBook);
    const updateBook = useLibraryStore((state) => state.updateBook);
    const deleteBook = useLibraryStore((state) => state.deleteBook);

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [availability, setAvailability] = useState("All");

    const [editingBook, setEditingBook] = useState<Book | null>(null);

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

    function handleEditSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (!editingBook) return;

        updateBook(editingBook);
        setEditingBook(null);
        alert("Book updated successfully!");
    }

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

            {editingBook && (
                <form onSubmit={handleEditSubmit}>
                    <h2>Edit Book</h2>

                    <div>
                        <label>Book Title</label>
                        <input
                            type="text"
                            value={editingBook.title}
                            onChange={(e) =>
                                setEditingBook({
                                    ...editingBook,
                                    title: e.target.value
                                })
                            }
                            required
                        />
                    </div>

                    <div>
                        <label>Author</label>
                        <input
                            type="text"
                            value={editingBook.author}
                            onChange={(e) =>
                                setEditingBook({
                                    ...editingBook,
                                    author: e.target.value
                                })
                            }
                            required
                        />
                    </div>

                    <div>
                        <label>Category</label>
                        <input
                            type="text"
                            value={editingBook.category}
                            onChange={(e) =>
                                setEditingBook({
                                    ...editingBook,
                                    category: e.target.value
                                })
                            }
                            required
                        />
                    </div>

                    <div>
                        <label>ISBN</label>
                        <input
                            type="text"
                            value={editingBook.isbn}
                            onChange={(e) =>
                                setEditingBook({
                                    ...editingBook,
                                    isbn: e.target.value
                                })
                            }
                            required
                        />
                    </div>

                    <div>
                        <label>Publication Year</label>
                        <input
                            type="number"
                            value={editingBook.year}
                            onChange={(e) =>
                                setEditingBook({
                                    ...editingBook,
                                    year: Number(e.target.value)
                                })
                            }
                            required
                        />
                    </div>

                    <button type="submit">Save Changes</button>

                    <button
                        type="button"
                        onClick={() => setEditingBook(null)}
                    >
                        Cancel
                    </button>
                </form>
            )}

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

                            <button
                                onClick={() => setEditingBook({ ...book })}
                            >
                                Edit
                            </button>
                             <button
                                 onClick={() => {
                                 const confirmDelete = window.confirm(
                                 `Are you sure you want to delete "${book.title}"?`
                                  );

                                if (confirmDelete) {
                                     deleteBook(book.id);
                                 }
                                    }}
                                  >
                                Delete
                             </button>

                            <hr />
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Books;
