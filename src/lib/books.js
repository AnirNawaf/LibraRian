"use client";

import { useEffect, useState } from "react";
import fallbackBooks from "@/data/books.json";

// Books now come from the "LibraRian Books" Google Sheet.
// Add a new row in the Sheet and it appears on the site automatically.
// If the Sheet cannot be reached, the site falls back to books.json,
// so the pages never go empty.
const BOOKS_API_URL =
  "https://script.google.com/macros/s/AKfycbwD6ELm4ma_3j5XYTeUP5ekwbhZRyhWzpxfC-GRYGC7yVwCbtjvWdk-p1anzVfViIGqUQ/exec";

export function useBooks() {
  const [books, setBooks] = useState(fallbackBooks);

    useEffect(() => {
      let cancelled = false;

      fetch(BOOKS_API_URL)
        .then((res) => res.json())
        .then((data) => {
          if (!cancelled && Array.isArray(data.books) && data.books.length > 0) {
            setBooks(data.books);
          }
        })
        .catch(() => {
          // Keep the fallback books from books.json.
        });

      return () => {
        cancelled = true;
      };
    }, []);

  return books;
}
