'use client';

import { useState } from 'react';
import axios from 'axios';

export default function Home() {
  const [isbn, setIsbn] = useState('');
  const [book, setBook] = useState<any>(null);
  const [error, setError] = useState('');

  const fetchBook = async () => {
    try {
      const res = await axios.get(`http://localhost:8000/api/books/${isbn}/`);
      console.log(res.data)
      setBook(res.data);

      setError('');
    } catch (err) {
      setError("Book not found or invalid ISBN");
      setBook(null);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold mb-4 text-center text-black">ISBN Lookup</h1>
        <input
          type="text"
          placeholder="Enter ISBN"
          className="w-full p-2 border rounded mb-4 text-black"
          value={isbn}
          onChange={(e) => setIsbn(e.target.value)}
        />
        <button
          onClick={fetchBook}
          className="bg-blue-600 text-white px-4 py-2 rounded w-full hover:bg-blue-700"
        >
          Search
        </button>

        {error && <p className="mt-4 text-red-500">{error}</p>}

        {book && (
          <div className="mt-6 text-black">
            <h2 className="text-lg font-semibold">{book.title}</h2>
            <p><strong>Published:</strong> {book.publish_date}</p>
            {book.authors && (
              <p><strong>Author(s):</strong> {book.authors.join(', ')}</p>
            )}
            <p><strong>Publisher(s):</strong> {book.publishers?.join(', ')}</p>
            <p><strong>ISBN_10:</strong> {book.isbn_10?.join(', ')}</p>
            <p><strong>ISBN_13:</strong> {book.isbn_13?.join(', ')}</p>
          </div>
        )}
      </div>
    </main>
  );
}
