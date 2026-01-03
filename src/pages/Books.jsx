import { useState } from "react";
import BookCard from "../components/BookCard";
import { genres } from "../mocks/booksData";

const Books = ({ books }) => {
  const [filterGenre, setFilterGenre] = useState("all");

  const filteredBooks = filterGenre === "all" 
    ? books 
    : books.filter(book => book.genre === filterGenre);

  return (
    <div className="container">
      <h1 style={{ marginBottom: "30px", fontSize: "2rem" }}>Каталог книг</h1>
      
      <div className="filter-bar">
        <span style={{ fontWeight: "600", color: "#4b5563" }}>Фільтр по жанру:</span>
        <select 
          className="form-control" 
          style={{ width: "200px", padding: "8px" }}
          value={filterGenre}
          onChange={(e) => setFilterGenre(e.target.value)}
        >
          <option value="all">Всі жанри</option>
          {genres.map(genre => (
            <option key={genre} value={genre}>{genre}</option>
          ))}
        </select>
      </div>

      <div className="grid">
        {filteredBooks.map(book => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </div>
  );
};

export default Books;