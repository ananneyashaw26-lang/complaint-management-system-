import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>Contact Information</h3>
          <p>Email: support@complaintmanager.com</p>
          <p>Phone: +91 8910554522</p>
          <p>Address: eiilm-kolkata,city- kolkata</p>
        </div>
        <div className="footer-section">
          <h3>Quick Links</h3>
          <p><a href="#file-complaint">File Complaint</a></p>
          <p><a href="#track-complaint">Track Complaint</a></p>
        </div>
        <div className="footer-section">
          <h3>About</h3>
          <p>Smart Complaint Management System helps citizens report and track issues efficiently.</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 NeuroForge || All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
