import { describe, it, expect, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import Books from "../pages/Books";
import { useLibraryStore } from "../store/libraryStore";
import type { Book } from "../types/Book";

const testBooks: Book[] = [
    {
        id: 1,
        title: "Kingdom of the Wicked",
        author: "Derek Landy",
        category: "Fantasy",
        isbn: "9781234567890",
        year: 2020,
        available: true
    },
    {
        id: 2,
        title: "The Last Olympian",
        author: "Rick Riordan",
        category: "Fantasy",
        isbn: "9781234567891",
        year: 2009,
        available: false
    },
    {
        id: 3,
        title: "Science and Nature",
        author: "John Smith",
        category: "Science Fiction",
        isbn: "9781234567892",
        year: 2022,
        available: true
    }
];

describe("Books Component", () => {
    beforeEach(() => {
        useLibraryStore.setState({
            books: testBooks,
            loading: false,
            error: null
        });
    });

    it("displays the books correctly", () => {
        render(
            <MemoryRouter>
                <Books />
            </MemoryRouter>
        );

        expect(
            screen.getByRole("heading", { name: "Library Books" })
        ).toBeInTheDocument();

        expect(screen.getByText("Kingdom of the Wicked")).toBeInTheDocument();
        expect(screen.getByText("The Last Olympian")).toBeInTheDocument();
    });

    it("searches books by title or author", async () => {
        const user = userEvent.setup();

        render(
            <MemoryRouter>
                <Books />
            </MemoryRouter>
        );

        const searchInput = screen.getByPlaceholderText(
            "Search by title or author..."
        );

        await user.type(searchInput, "Derek Landy");

        expect(screen.getByText("Kingdom of the Wicked")).toBeInTheDocument();
        expect(screen.queryByText("The Last Olympian")).not.toBeInTheDocument();
    });

    it("filters books by category", async () => {
        const user = userEvent.setup();

        render(
            <MemoryRouter>
                <Books />
            </MemoryRouter>
        );

        await user.selectOptions(
            screen.getByDisplayValue("All Categories"),
            "Fantasy"
        );

        expect(screen.getByText("Kingdom of the Wicked")).toBeInTheDocument();
        expect(screen.queryByText("Science and Nature")).not.toBeInTheDocument();
    });

    it("filters books by availability", async () => {
        const user = userEvent.setup();

        render(
            <MemoryRouter>
                <Books />
            </MemoryRouter>
        );

        await user.selectOptions(
            screen.getByDisplayValue("All Books"),
            "Borrowed"
        );

        expect(screen.getByText("The Last Olympian")).toBeInTheDocument();
        expect(screen.queryByText("Kingdom of the Wicked")).not.toBeInTheDocument();
    });

    it("displays a message when no books match the search", async () => {
        const user = userEvent.setup();

        render(
            <MemoryRouter>
                <Books />
            </MemoryRouter>
        );

        await user.type(
            screen.getByPlaceholderText("Search by title or author..."),
            "Nonexistent Book"
        );

        expect(
            screen.getByText(
                "No books match your search or selected filters. Try changing them."
            )
        ).toBeInTheDocument();
    });
});
