import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Chatbot from '../components/Chatbot';
import './UserPage.css';

function UserPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    category: '',
    description: '',
    image: null
  });

  const [trackingId, setTrackingId] = useState('');
  const [trackingResult, setTrackingResult] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    setFormData({ ...formData, image: e.target.files[0] });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const complaintId = 'CMP' + Math.floor(Math.random() * 10000);
    alert(`Complaint submitted successfully! Your Complaint ID is: ${complaintId}`);
    setFormData({
      name: '',
      email: '',
      category: '',
      description: '',
      image: null
    });
  };

  const handleTrack = () => {
    if (trackingId) {
      setTrackingResult({
        id: trackingId,
        status: 'In Progress',
        date: '2024-03-15',
        category: 'Electricity'
      });
    }
  };

  return (
    <div className="user-page">
      <Navbar />

      <section className="hero-section">
        <div className="hero-content">
          <h1>Smart Complaint Management System</h1>
          <p>Easily submit and track complaints with AI chatbot assistance</p>
          <a href="#file-complaint" className="hero-btn">File a Complaint</a>
        </div>
      </section>

      <section id="file-complaint" className="complaint-form-section">
        <div className="container">
          <h2>File a Complaint</h2>
          <div className="card">
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter your full name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter your email address"
                />
              </div>

              <div className="form-group">
                <label htmlFor="category">Complaint Category *</label>
                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select a category</option>
                  <option value="Electricity">Electricity</option>
                  <option value="Water">Water</option>
                  <option value="Roads">Roads</option>
                  <option value="Sanitation">Sanitation</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="description">Complaint Description *</label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  required
                  rows="5"
                  placeholder="Describe your complaint in detail"
                ></textarea>
              </div>

              <div className="form-group">
                <label htmlFor="image">Upload Image (Optional)</label>
                <input
                  type="file"
                  id="image"
                  name="image"
                  onChange={handleFileChange}
                  accept="image/*"
                />
              </div>

              <button type="submit" className="submit-btn">Submit Complaint</button>
            </form>
          </div>
        </div>
      </section>

      <section id="track-complaint" className="tracking-section">
        <div className="container">
          <h2>Track Your Complaint</h2>
          <div className="card">
            <div className="tracking-form">
              <input
                type="text"
                placeholder="Enter your Complaint ID"
                value={trackingId}
                onChange={(e) => setTrackingId(e.target.value)}
              />
              <button onClick={handleTrack} className="track-btn">Track Status</button>
            </div>

            {trackingResult && (
              <div className="tracking-result">
                <h3>Complaint Details</h3>
                <p><strong>ID:</strong> {trackingResult.id}</p>
                <p><strong>Category:</strong> {trackingResult.category}</p>
                <p><strong>Status:</strong> <span className="status-badge">{trackingResult.status}</span></p>
                <p><strong>Submitted On:</strong> {trackingResult.date}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <Chatbot />
      <Footer />
    </div>
  );
}

export default UserPage;
