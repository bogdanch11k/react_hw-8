import { Link } from "react-router-dom";

const BookCard = ({ book }) => {
  return (
    <div className="card">
      <img src={book.cover} alt={book.title} className="card-img" />
      <div className="card-body">
        <h3 className="card-title">{book.title}</h3>
        <p className="card-author">{book.author}</p>
        <span className="badge">{book.genre}</span>
        
        <Link to={`/books/${book.id}`} className="card-link">
          Детальніше <span>&rarr;</span>
        </Link>
      </div>
    </div>
  );
};

export default BookCard;