import React from "react";
import { Book } from "../App";

interface Props {
  books: Book[];
  deleteBook: (id: number) => void;
}

const BookList: React.FC<Props> = ({ books, deleteBook }) => {
  return (
    <div className="grid gap-3">
      {books.map((book) => (
        <div key={book.id} className="bg-white shadow p-3 rounded flex justify-between items-center">
          <div>
            <h3 className="font-bold">{book.title}</h3>
            <p className="text-sm text-gray-600">
              {book.author} • {book.year} • {book.category}
            </p>
          </div>
          <button
            onClick={() => deleteBook(book.id)}
            className="text-red-500 hover:text-red-700"
          >
            🗑
          </button>
        </div>
      ))}
    </div>
  );
};

export default BookList;
