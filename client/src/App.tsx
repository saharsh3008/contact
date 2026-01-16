import { Routes, Route, Link } from 'react-router-dom';
import ContactForm from './components/ContactForm';
import AdminDashboard from './components/AdminDashboard';

function App() {
  return (
    <div className="container">
      <header style={{ textAlign: 'center', width: '100%' }}>
        <h1>Contact Us</h1>
        <nav style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <Link to="/" className="nav-link">Contact Form</Link>
          <Link to="/admin" className="nav-link">Admin View</Link>
        </nav>
      </header>
      <Routes>
        <Route path="/" element={<ContactForm />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </div>
  );
}

export default App;
