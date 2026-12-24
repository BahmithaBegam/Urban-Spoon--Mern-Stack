import { useEffect, useState } from 'react';

export default function AdminPage() {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  const fetchInquiries = async () => {
    setLoading(true);
    setErrorMsg('');
    try {
     const res = await fetch('https://urban-spoon-mern-stack.onrender.com/api/inquiries');
     const result = await res.json();
      if (!res.ok || !result.success) {
        throw new Error(result.message || 'Failed to fetch inquiries');
      }
      setInquiries(result.data || []);
    } catch (err) {
      setErrorMsg(err.message || 'Unable to connect to backend server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInquiries();
  }, []);

  const totalGuests = inquiries.reduce((sum, item) => sum + (Number(item.guests) || 0), 0);
  const acCount = inquiries.filter((item) => item.seatingType === 'AC').length;

  return (
    <div className="admin-page">
      <div className="admin-header">
        <div>
          <span className="hero-tag">Admin Dashboard</span>
          <h1>
            Table <span>Inquiries</span>
          </h1>
          <p>Live list of all customer reservation requests stored in MongoDB.</p>
        </div>
        <button
          type="button"
          className="contact-submit-btn admin-refresh-btn"
          onClick={fetchInquiries}
          disabled={loading}
        >
          {loading ? 'Refreshing...' : '↻ Refresh Data'}
        </button>
      </div>

      {/* Quick Stats */}
      <div className="admin-stats">
        <div className="stat-card">
          <span>Total Inquiries</span>
          <strong>{inquiries.length}</strong>
        </div>
        <div className="stat-card">
          <span>Total Guests</span>
          <strong>{totalGuests}</strong>
        </div>
        <div className="stat-card">
          <span>AC Seating Requests</span>
          <strong>{acCount}</strong>
        </div>
      </div>

      {/* Table Section */}
      <div className="admin-table-card">
        {loading ? (
          <p className="admin-state-msg">Loading table inquiries...</p>
        ) : errorMsg ? (
          <p className="form-error">{errorMsg}</p>
        ) : inquiries.length === 0 ? (
          <p className="admin-state-msg">No table inquiries submitted yet.</p>
        ) : (
          <div className="table-scroll">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Phone</th>
                  <th>Date</th>
                  <th>Time Slot</th>
                  <th>Guests</th>
                  <th>Seating</th>
                  <th>Occasion</th>
                  <th>Special Request</th>
                </tr>
              </thead>
              <tbody>
                {inquiries.map((item, idx) => (
                  <tr key={item._id || idx}>
                    <td>{idx + 1}</td>
                    <td className="cell-bold">{item.name}</td>
                    <td>{item.phone}</td>
                    <td>{item.date}</td>
                    <td>{item.timeSlot || '—'}</td>
                    <td>
                      <span className="guest-pill">{item.guests}</span>
                    </td>
                    <td>
                      <span className={`seating-tag ${(item.seatingType || 'AC').toLowerCase()}`}>
                        {item.seatingType || 'AC'}
                      </span>
                    </td>
                    <td>{item.occasion || 'Casual Dining'}</td>
                    <td>{item.specialRequest || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
