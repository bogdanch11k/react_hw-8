import { useParams, Link } from "react-router-dom";

const BookDetails = ({ books }) => {
  const { id } = useParams();
  const book = books.find(b => b.id === parseInt(id));

  if (!book) {
    return <div className="container"><h2>Книгу не знайдено</h2></div>;
  }

  return (
    <div className="container">
      <Link to="/books" className="btn" style={{ background: "#e2e8f0", marginBottom: "20px" }}>&larr; Назад</Link>
      <div className="details-page">
        <img src={book.cover} alt={book.title} className="details-img" />
        <div>
          <span className="badge" style={{ fontSize: "1rem" }}>{book.genre}</span>
          <h1 style={{ fontSize: "2.5rem", margin: "10px 0" }}>{book.title}</h1>
          <h3 style={{ color: "#6b7280", margin: "0 0 20px 0" }}>{book.author}</h3>
          <p><strong>Рік видання:</strong> {book.year}</p>
          <p style={{ lineHeight: "1.6", fontSize: "1.1rem" }}>{book.description}</p>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;