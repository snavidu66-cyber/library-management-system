import { useState } from "react";
import type { Book } from "../types/Book";

interface BookFormProps {
    onAddBook: (book: Book) => boolean;
}

function BookForm({ onAddBook }: BookFormProps) {
    const [title, setTitle] = useState("");
    const [author, setAuthor] = useState("");
    const [category, setCategory] = useState("");
    const [isbn, setIsbn] = useState("");
    const [year, setYear] = useState("");

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        setError("");
        setSuccess("");

        if (
            !title.trim() ||
            !author.trim() ||
            !category.trim() ||
            !isbn.trim() ||
            !year.trim()
        ) {
            setError("Please fill in all fields.");
            return;
        }

        const cleanIsbn = isbn.replace(/[-\s]/g, "");

        if (!/^(\d{10}|\d{13})$/.test(cleanIsbn)) {
            setError("ISBN must contain 10 or 13 digits.");
            return;
        }

        const publicationYear = Number(year);
        const currentYear = new Date().getFullYear();

        if (
            !Number.isInteger(publicationYear) ||
            publicationYear < 1000 ||
            publicationYear > currentYear
        ) {
            setError("Please enter a valid publication year.");
            return;
        }

        const newBook: Book = {
            id: Date.now(),
            title: title.trim(),
            author: author.trim(),
            category: category.trim(),
            isbn: isbn.trim(),
            year: publicationYear,
            available: true
        };

        const added = onAddBook(newBook);

        if (!added) {
            setError("A book with this ISBN already exists.");
            return;
        }

        setTitle("");
        setAuthor("");
        setCategory("");
        setIsbn("");
        setYear("");

        setSuccess("Book added successfully!");
    }

    return (
        <form onSubmit={handleSubmit}>
            <h2>Add New Book</h2>

            {error && <p style={{ color: "red" }}>{error}</p>}
            {success && <p style={{ color: "green" }}>{success}</p>}

            <div>
                <label htmlFor="bookTitle">Book Title</label>
            <input
                id="bookTitle"
                type="text"
                value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />
            </div>

            <div>
                <label>Author</label>
                <input
                    type="text"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    required
                />
            </div>

            <div>
                <label>Category</label>
                <input
                    type="text"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    required
                />
            </div>

            <div>
                <label>ISBN</label>
                <input
                    type="text"
                    value={isbn}
                    onChange={(e) => setIsbn(e.target.value)}
                    required
                />
            </div>

            <div>
                <label>Publication Year</label>
                <input
                    type="number"
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    required
                />
            </div>

            <button type="submit">Add Book</button>
        </form>
    );
}

export default BookForm;
