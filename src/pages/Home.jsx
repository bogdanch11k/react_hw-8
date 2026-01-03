import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="container">
      <div className="hero">
        <h1>Ласкаво просимо до Бібліотеки!</h1>
        <p style={{ fontSize: "1.1rem", color: "#4b5563", marginBottom: "30px" }}>
          Ваша персональна колекція української літератури. Тут ви знайдете найкращі твори української класики.
        </p>
        <Link to="/books" className="btn btn-primary" style={{ fontSize: "1.1rem" }}>
          Переглянути каталог
        </Link>
      </div>
    </div>
  );
};

export default Home;