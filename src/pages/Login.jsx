import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && password) {
      onLogin({ email });
      navigate("/");
    }
  };

  return (
    <div className="container">
      <div className="form-container" style={{ marginTop: "80px" }}>
        <h1 style={{ textAlign: "center", marginBottom: "10px" }}>Вхід до системи</h1>
        <p style={{ textAlign: "center", color: "#6b7280", marginBottom: "30px" }}>
          Увійдіть, щоб додавати книги
        </p>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input 
              type="email" 
              className="form-control" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example@gmail.com"
            />
          </div>
          <div className="form-group">
            <label>Пароль</label>
            <input 
              type="password" 
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: "100%", marginTop: "10px" }}>
            Увійти
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;