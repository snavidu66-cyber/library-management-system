import { useState } from "react";
import type { Book } from "../types/Book";

interface BookFormProps {
    onAddBook: (book: Book) => void;
}

function BookForm({ onAddBook }: BookFormProps) {
    const [title, setTitle] = useState("");
    const [author, setAuthor] = useState("");
    const [category, setCategory] = useState("");
    const [isbn, setIsbn] = useState("");
    const [year, setYear] = useState("");

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (!title.trim() || !author.trim() || !category || !isbn.trim() || !year) {
            alert("Please fill in all fields.");
            return;
        }

        const newBook: Book = {
            id: Date.now(),
            title: title.trim(),
            author: author.trim(),
            category,
            isbn: isbn.trim(),
            year: Number(year),
            available: true
        };

        onAddBook(newBook);

        setTitle("");
        setAuthor("");
        setCategory("");
        setIsbn("");
        setYear("");

        alert("Book added successfully!");
    }

    return (
        <form onSubmit={handleSubmit}>
            <h2>Add New Book</h2>

            <div>
                <label>Book Title</label>
                <input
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
