import { create } from "zustand";
import type { Book } from "../types/Book";
import { getBooks } from "../services/bookService";

interface LibraryState {
  books: Book[];
  loading: boolean;
  error: string | null;

  loadBooks: () => Promise<void>;
  addBook: (book: Book) => void;
  updateBook: (updatedBook: Book) => void;
  deleteBook: (id: number) => void;
  borrowBook: (id: number) => void;
  returnBook: (id: number) => void;
}

export const useLibraryStore = create<LibraryState>((set) => ({
  books: [],
  loading: false,
  error: null,

  loadBooks: async () => {
    set({ loading: true, error: null });

    try {
      const books = await getBooks();
      set({ books: books, loading: false });
    } catch {
      set({
        error: "Unable to load books.",
        loading: false
      });
    }
  },

  addBook: (book) => {
    set((state) => ({
      books: [...state.books, book]
    }));
  },

  updateBook: (updatedBook) => {
    set((state) => ({
      books: state.books.map((book) =>
        book.id === updatedBook.id ? updatedBook : book
      )
    }));
  },

  deleteBook: (id) => {
    set((state) => ({
      books: state.books.filter((book) => book.id !== id)
    }));
  },

  borrowBook: (id) => {
    set((state) => ({
      books: state.books.map((book) =>
        book.id === id
          ? { ...book, available: false }
          : book
      )
    }));
  },

   returnBook: (id) => {
    set((state) => ({
      books: state.books.map((book) =>
        book.id === id
          ? { ...book, available: true }
          : book
      )
    }));
  }
}));
