import React, { useEffect, useState } from "react";
import axios from "axios";

interface Book {
  id?: number;
  title: string;
  author: string;
  year: number;
  category: string;
}

const App: React.FC = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState<Book>({
    title: "",
    author: "",
    year: new Date().getFullYear(),
    category: ""
  });
  const [errors, setErrors] = useState<Partial<Book>>({});
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    const res = await axios.get("http://localhost:8080/books");
    setBooks(res.data);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let temp: Partial<Book> = {};
    if (!form.title) temp.title = "Title không được để trống";
    else if (books.some((b) => b.title === form.title))
      temp.title = "Title không được trùng";
    if (!form.author) temp.author = "Author không được để trống";
    if (!form.year || form.year <= 0)
      temp.year = "Year phải lớn hơn 0";
    if (!form.category) temp.category = "Category không được để trống";

    setErrors(temp);
    return Object.keys(temp).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    await axios.post("http://localhost:8080/books", form);
    setForm({ title: "", author: "", year: new Date().getFullYear(), category: "" });
    setShowModal(false);
    fetchBooks();
  };

  const handleDelete = async () => {
    if (deleteId !== null) {
      await axios.delete(`http://localhost:8080/books/${deleteId}`);
      setShowDeleteConfirm(false);
      setDeleteId(null);
      fetchBooks();
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">📚 Book Library Manager</h1>
      <button
        onClick={() => setShowModal(true)}
        className="mt-4 px-4 py-2 bg-blue-600 text-white rounded"
      >
        ADD BOOK
      </button>

      <div className="grid grid-cols-2 gap-4 mt-6">
        {books.map((book) => (
          <div key={book.id} className="p-4 border rounded shadow flex justify-between">
            <div>
              <h2 className="font-semibold">{book.title}</h2>
              <p>{book.author} • {book.year} • {book.category}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  setDeleteId(book.id!);
                  setShowDeleteConfirm(true);
                }}
                className="text-red-500 hover:text-red-700"
              >
                🗑
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal thêm sách */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white p-6 rounded shadow-lg w-96">
            <h2 className="text-lg font-bold mb-4">Add Book</h2>
            
            <input
              type="text"
              name="title"
              placeholder="Title"
              value={form.title}
              onChange={handleChange}
              className="w-full border p-2 mb-2"
            />
            {errors.title && <p className="text-red-500 text-sm">{errors.title}</p>}

            <input
              type="text"
              name="author"
              placeholder="Author"
              value={form.author}
              onChange={handleChange}
              className="w-full border p-2 mb-2"
            />
            {errors.author && <p className="text-red-500 text-sm">{errors.author}</p>}

            <input
              type="number"
              name="year"
              placeholder="Year"
              value={form.year}
              onChange={handleChange}
              className="w-full border p-2 mb-2"
            />
            {errors.year && <p className="text-red-500 text-sm">{errors.year}</p>}

            <input
              type="text"
              name="category"
              placeholder="Category"
              value={form.category}
              onChange={handleChange}
              className="w-full border p-2 mb-2"
            />
            {errors.category && <p className="text-red-500 text-sm">{errors.category}</p>}

            <div className="flex justify-end gap-2 mt-4">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 border rounded"
              >
                CANCEL
              </button>
              <button
                onClick={handleSubmit}
                className="px-4 py-2 bg-blue-600 text-white rounded"
              >
                ADD
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal xác nhận xóa */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white p-6 rounded shadow-lg w-80 text-center">
            <p className="mb-4">Bạn có chắc chắn muốn xóa sách không?</p>
            <div className="flex justify-center gap-4">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="px-4 py-2 border rounded"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="px-4 py-2 bg-red-600 text-white rounded"
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
