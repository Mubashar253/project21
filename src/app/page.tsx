"use client";
import { useState } from "react";

interface Book {
  id: string;
  volumeInfo: {
    title: string;
    authors?: string[];
    description?: string;
    imageLinks?: { thumbnail: string };
    previewLink?: string;
  };
}

export default function BookFinder() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchBooks = async () => {
    if (!query) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch(
        `https://www.googleapis.com/books/v1/volumes?q=${query}`
      );
      if (!res.ok) throw new Error("Failed to fetch books");
      const data = await res.json();
      setBooks(data.items || []);
    } catch (err: any) {
      setError("Error fetching books");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen p-6 bg-gradient-to-r from-indigo-100 to-purple-200">
      <h1 className="text-4xl font-bold text-purple-700 mb-6 text-center">
        📚 Book Finder
      </h1>

      <p className="text-gray-700 mb-6 text-center max-w-xl mx-auto">
        Hi, I’m <span className="font-semibold">Malik Mubashar Hassan</span>.  
        This is a <b>Book Finder App</b> built with Next.js 15, TypeScript, and Tailwind CSS.  
        You can search and explore books using the Google Books API.
      </p>

      <div className="flex justify-center mb-6">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Enter book name..."
          className="w-2/3 sm:w-1/2 p-3 rounded-l-lg border border-gray-300 focus:outline-none"
        />
        <button
          onClick={searchBooks}
          className="px-6 py-3 bg-purple-600 text-white font-semibold rounded-r-lg hover:bg-purple-700"
        >
          Search
        </button>
      </div>

      {loading && <p className="text-purple-600 text-center">Loading...</p>}
      {error && <p className="text-red-600 text-center">{error}</p>}

      <div className="grid gap-6 mt-6 sm:grid-cols-2 lg:grid-cols-3">
        {books.map((book) => (
          <div
            key={book.id}
            className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col"
          >
            {book.volumeInfo.imageLinks?.thumbnail && (
              <img
                src={book.volumeInfo.imageLinks.thumbnail}
                alt={book.volumeInfo.title}
                className="w-full h-52 object-cover"
              />
            )}
            <div className="p-4 flex-grow">
              <h2 className="text-lg font-bold text-purple-700 mb-2">
                {book.volumeInfo.title}
              </h2>
              <p className="text-sm text-gray-600 mb-2">
                {book.volumeInfo.authors?.join(", ")}
              </p>
              <p className="text-sm text-gray-500 mb-4 line-clamp-3">
                {book.volumeInfo.description}
              </p>
              <a
                href={book.volumeInfo.previewLink}
                target="_blank"
                className="text-purple-600 font-semibold hover:underline"
              >
                Preview →
              </a>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
