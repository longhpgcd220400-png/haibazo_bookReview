import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import { AuthorsList, AuthorsCreate } from './pages/AuthorsPage';
import { BooksList, BooksCreate } from './pages/BooksPage';
import { ReviewsList, ReviewsCreate } from './pages/ReviewsPage';

function App() {
  return (
    <Router>
      <div style={{ display: 'flex' }}>
        <Sidebar />
        <div className="main-content" style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Navigate to="/authors" />} />
            <Route path="/authors" element={<AuthorsList />} />
            <Route path="/authors/create" element={<AuthorsCreate />} />
            <Route path="/books" element={<BooksList />} />
            <Route path="/books/create" element={<BooksCreate />} />
            <Route path="/reviews" element={<ReviewsList />} />
            <Route path="/reviews/create" element={<ReviewsCreate />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;