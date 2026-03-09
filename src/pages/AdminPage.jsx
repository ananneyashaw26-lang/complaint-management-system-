import { useState } from 'react';
import './AdminPage.css';

const dummyComplaints = [
  {
    id: 'CMP1001',
    name: 'John Doe',
    category: 'Electricity',
    description: 'Power outage in sector 5 for the last 3 hours',
    status: 'Pending',
    date: '2024-03-08'
  },
  {
    id: 'CMP1002',
    name: 'Jane Smith',
    category: 'Water',
    description: 'Water leakage on Main Street',
    status: 'In Progress',
    date: '2024-03-07'
  },
  {
    id: 'CMP1003',
    name: 'Mike Johnson',
    category: 'Roads',
    description: 'Pothole on Highway 101 causing traffic issues',
    status: 'Resolved',
    date: '2024-03-06'
  },
  {
    id: 'CMP1004',
    name: 'Sarah Williams',
    category: 'Sanitation',
    description: 'Garbage not collected for 5 days',
    status: 'Pending',
    date: '2024-03-08'
  },
  {
    id: 'CMP1005',
    name: 'David Brown',
    category: 'Electricity',
    description: 'Street light not working on Oak Avenue',
    status: 'In Progress',
    date: '2024-03-07'
  },
  {
    id: 'CMP1006',
    name: 'Emily Davis',
    category: 'Water',
    description: 'Low water pressure in apartment complex',
    status: 'Resolved',
    date: '2024-03-05'
  }
];

function AdminPage() {
  const [activeMenu, setActiveMenu] = useState('dashboard');
  const [complaints, setComplaints] = useState(dummyComplaints);
  const [selectedComplaint, setSelectedComplaint] = useState(null);

  const handleStatusChange = (id, newStatus) => {
    setComplaints(complaints.map(complaint =>
      complaint.id === id ? { ...complaint, status: newStatus } : complaint
    ));
  };

  const getFilteredComplaints = () => {
    if (activeMenu === 'pending') {
      return complaints.filter(c => c.status === 'Pending');
    } else if (activeMenu === 'resolved') {
      return complaints.filter(c => c.status === 'Resolved');
    } else if (activeMenu === 'all') {
      return complaints;
    }
    return complaints;
  };

  const totalComplaints = complaints.length;
  const pendingComplaints = complaints.filter(c => c.status === 'Pending').length;
  const resolvedComplaints = complaints.filter(c => c.status === 'Resolved').length;
  const todayComplaints = complaints.filter(c => c.date === '2024-03-08').length;

  return (
    <div className="admin-page">
      <div className="admin-sidebar">
        <div className="sidebar-header">
          <h2>Admin Panel</h2>
        </div>
        <ul className="sidebar-menu">
          <li className={activeMenu === 'dashboard' ? 'active' : ''} onClick={() => setActiveMenu('dashboard')}>
            Dashboard
          </li>
          <li className={activeMenu === 'all' ? 'active' : ''} onClick={() => setActiveMenu('all')}>
            All Complaints
          </li>
          <li className={activeMenu === 'pending' ? 'active' : ''} onClick={() => setActiveMenu('pending')}>
            Pending
          </li>
          <li className={activeMenu === 'resolved' ? 'active' : ''} onClick={() => setActiveMenu('resolved')}>
            Resolved
          </li>
          <li onClick={() => window.location.href = '/'}>
            Logout
          </li>
        </ul>
      </div>

      <div className="admin-content">
        <div className="admin-header">
          <h1>{activeMenu === 'dashboard' ? 'Dashboard Overview' : activeMenu.charAt(0).toUpperCase() + activeMenu.slice(1) + ' Complaints'}</h1>
        </div>

        {activeMenu === 'dashboard' && (
          <div className="dashboard-cards">
            <div className="stat-card blue">
              <h3>{totalComplaints}</h3>
              <p>Total Complaints</p>
            </div>
            <div className="stat-card yellow">
              <h3>{pendingComplaints}</h3>
              <p>Pending Complaints</p>
            </div>
            <div className="stat-card green">
              <h3>{resolvedComplaints}</h3>
              <p>Resolved Complaints</p>
            </div>
            <div className="stat-card purple">
              <h3>{todayComplaints}</h3>
              <p>Today's Complaints</p>
            </div>
          </div>
        )}

        <div className="complaints-table-container">
          <table className="complaints-table">
            <thead>
              <tr>
                <th>Complaint ID</th>
                <th>Name</th>
                <th>Category</th>
                <th>Description</th>
                <th>Status</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {getFilteredComplaints().map((complaint) => (
                <tr key={complaint.id}>
                  <td>{complaint.id}</td>
                  <td>{complaint.name}</td>
                  <td>{complaint.category}</td>
                  <td className="description-cell">{complaint.description}</td>
                  <td>
                    <span className={`status-badge ${complaint.status.toLowerCase().replace(' ', '-')}`}>
                      {complaint.status}
                    </span>
                  </td>
                  <td>{complaint.date}</td>
                  <td>
                    <select
                      value={complaint.status}
                      onChange={(e) => handleStatusChange(complaint.id, e.target.value)}
                      className="status-select"
                    >
                      <option value="Pending">Pending</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Resolved">Resolved</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AdminPage;
