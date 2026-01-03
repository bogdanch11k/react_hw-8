import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="container" style={{ textAlign: "center", marginTop: "50px" }}>
      <h1 style={{ fontSize: "4rem", color: "#e2e8f0" }}>404</h1>
      <h2>Сторінку не знайдено</h2>
      <Link to="/" className="btn btn-primary" style={{ marginTop: "20px" }}>На головну</Link>
    </div>
  );
};

export default NotFound;