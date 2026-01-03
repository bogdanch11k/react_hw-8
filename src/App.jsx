import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/NavBar";
import Home from "./pages/Home";
import Books from "./pages/Books";
import BookDetails from "./pages/BookDetails";
import AddBook from "./pages/AddBook";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";
import ProtectedRoute from "./components/ProtectedRoute";
import { booksData } from "./mocks/booksData";
import "./App.css";

function App() {
  const [user, setUser] = useState(null);
  const [books, setBooks] = useState(booksData);

  const handleLogin = (userData) => setUser(userData);
  const handleLogout = () => setUser(null);
  const handleAddBook = (newBook) => setBooks([...books, newBook]);

  return (
    <BrowserRouter>
      <Navbar user={user} onLogout={handleLogout} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/books" element={<Books books={books} />} />
        <Route path="/books/:id" element={<BookDetails books={books} />} />
        
        <Route 
          path="/books/new" 
          element={
            <ProtectedRoute user={user}>
              <AddBook onAddBook={handleAddBook} />
            </ProtectedRoute>
          } 
        />
        
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;