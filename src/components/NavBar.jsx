import { Link, NavLink, useNavigate } from "react-router-dom";

const Navbar = ({ user, onLogout }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="brand">Бібліотека</Link>
        <div className="nav-links">
          <NavLink to="/" className="nav-link">Головна</NavLink>
          <NavLink to="/books" className="nav-link">Каталог</NavLink>
          
          {user ? (
            <>
              <NavLink to="/books/new" className="nav-link">Додати книгу</NavLink>
              <span style={{ color: '#64748b', fontSize: '0.9rem' }}>{user.email}</span>
              <button onClick={handleLogout} className="btn" style={{background: '#ef4444', color: 'white'}}>Вийти</button>
            </>
          ) : (
            <NavLink to="/login" className="btn btn-primary">Увійти</NavLink>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;