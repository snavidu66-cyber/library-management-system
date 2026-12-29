import { describe, it, expect, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import Dashboard from "../pages/Dashboard";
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
    }
];

describe("Dashboard Component", () => {
    beforeEach(() => {
        useLibraryStore.setState({
            books: testBooks,
            loading: false,
            error: null
        });
    });

    it("displays the dashboard heading", () => {
        render(<Dashboard />);

        expect(
            screen.getByRole("heading", { name: "Library Dashboard" })
        ).toBeInTheDocument();
    });

    it("displays the correct total number of books", () => {
        render(<Dashboard />);

        expect(screen.getByText("2")).toBeInTheDocument();
    });

    it("displays the correct available and borrowed book counts", () => {
        render(<Dashboard />);

        expect(screen.getByText("Available Books")).toBeInTheDocument();
        expect(screen.getByText("Borrowed Books")).toBeInTheDocument();

        const counts = screen.getAllByText("1");
        expect(counts).toHaveLength(2);
    });

    it("displays the loading message when books are loading", () => {
        useLibraryStore.setState({ loading: true });

        render(<Dashboard />);

        expect(
            screen.getByText("Loading dashboard...")
        ).toBeInTheDocument();
    });

    it("displays an error message when loading fails", () => {
        useLibraryStore.setState({
            loading: false,
            error: "Unable to load books."
        });

        render(<Dashboard />);

        expect(
            screen.getByText("Error loading dashboard: Unable to load books.")
        ).toBeInTheDocument();
    });
});
