import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { genres } from "../mocks/booksData";

const AddBook = ({ onAddBook }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    genre: genres[0],
    year: "",
    description: "",
    cover: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.author || !formData.cover) {
      alert("Будь ласка, заповніть обов'язкові поля!");
      return;
    }

    const newBook = {
      ...formData,
      id: Date.now(),
      year: parseInt(formData.year)
    };

    onAddBook(newBook);
    navigate(`/books/${newBook.id}`);
  };

  return (
    <div className="container">
      <div className="form-container">
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Додати нову книгу</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Назва книги *</label>
            <input name="title" className="form-control" onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Автор *</label>
            <input name="author" className="form-control" onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Жанр</label>
            <select name="genre" className="form-control" onChange={handleChange}>
              {genres.map(g => <option key={g} value={g}>{g}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label>Рік видання</label>
            <input name="year" type="number" className="form-control" onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>URL обкладинки *</label>
            <input name="cover" className="form-control" onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Опис</label>
            <textarea name="description" className="form-control" rows="4" onChange={handleChange}></textarea>
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>Додати книгу</button>
        </form>
      </div>
    </div>
  );
};

export default AddBook;