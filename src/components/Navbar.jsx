import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <Link to="/">Smart Complaint Manager</Link>
        </div>
        <ul className="navbar-menu">
          <li><Link to="/">Home</Link></li>
          <li><a href="#file-complaint">File Complaint</a></li>
          <li><a href="#track-complaint">Track Complaint</a></li>
          <li><Link to="/admin">Admin Login</Link></li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
