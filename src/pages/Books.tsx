import BookForm from "../components/BookForm";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useLibraryStore } from "../store/libraryStore";
import type { Book } from "../types/Book";

function Books() {
  const books = useLibraryStore((state) => state.books);
  const loading = useLibraryStore((state) => state.loading);
  const error = useLibraryStore((state) => state.error);
  const addBook = useLibraryStore((state) => state.addBook);
  function handleAddBook(book: Book): boolean {
    const newIsbn = book.isbn.replace(/[-\s]/g, "");

    const alreadyExists = books.some(
      (existingBook) =>
        existingBook.isbn.replace(/[-\s]/g, "") === newIsbn
    );

    if (alreadyExists) {
      return false;
    }

    addBook(book);
    return true;
  }
  const updateBook = useLibraryStore((state) => state.updateBook);
  const deleteBook = useLibraryStore((state) => state.deleteBook);
  const borrowBook = useLibraryStore((state) => state.borrowBook);
  const returnBook = useLibraryStore((state) => state.returnBook);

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

    if (
      !editingBook.title.trim() ||
      !editingBook.author.trim() ||
      !editingBook.category.trim() ||
      !editingBook.isbn.trim()
    ) {
      alert("Please fill in all fields.");
      return;
    }

    const cleanIsbn = editingBook.isbn.replace(/[-\s]/g, "");

    if (!/^(\d{10}|\d{13})$/.test(cleanIsbn)) {
      alert("ISBN must contain 10 or 13 digits.");
      return;
    }

    const duplicateIsbn = books.some(
      (book) =>
        book.id !== editingBook.id &&
        book.isbn.replace(/[-\s]/g, "") === cleanIsbn
    );

    if (duplicateIsbn) {
      alert("Another book already uses this ISBN.");
      return;
    }

    const currentYear = new Date().getFullYear();

    if (
      !Number.isInteger(editingBook.year) ||
      editingBook.year < 1000 ||
      editingBook.year > currentYear
    ) {
      alert("Please enter a valid publication year.");
      return;
    }

    updateBook({
      ...editingBook,
      title: editingBook.title.trim(),
      author: editingBook.author.trim(),
      category: editingBook.category.trim(),
      isbn: editingBook.isbn.trim()
    });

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

      <BookForm onAddBook={handleAddBook} />

      {editingBook && (
        <form onSubmit={handleEditSubmit}>
          <h2>Edit Book</h2>

          <div>
            <label htmlFor="editTitle">Book Title</label>
            <input
              id="editTitle"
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
            <label htmlFor="editAuthor">Author</label>
            <input
              id="editAuthor"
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
            <label htmlFor="editCategory">Category</label>
            <input
              id="editCategory"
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
            <label htmlFor="editIsbn">ISBN</label>
            <input
              id="editIsbn"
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
            <label htmlFor="editYear">Publication Year</label>
            <input
              id="editYear"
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
        books.length === 0 ? (
          <p>No books are currently available in the library. Add your first book above.</p>
        ) : (
          <p>No books match your search or selected filters. Try changing them.</p>
        )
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

              <Link to={`/books/${book.id}`} relative="path">
                View Details
              </Link>

              {book.available ? (
                <button
                  onClick={() => borrowBook(book.id)}
                >
                  Borrow
                </button>
              ) : (
                <button
                  onClick={() => returnBook(book.id)}
                >
                  Return
                </button>
              )}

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