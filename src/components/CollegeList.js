import React from 'react';
import './CollegeList.css';

const CollegeList = ({ colleges, fetchColleges, setEditingCollege }) => {
  const handleDelete = async (id) => {
    try {
      await fetch(`/college/${id}`, { method: 'DELETE' });
      fetchColleges();
    } catch (error) {
      console.error('Error deleting college:', error);
    }
  };

  return (
    <div className="college-list-container">
      <h2>College Records</h2>
      {colleges.length === 0 ? (
        <p className="no-data">No colleges available.</p>
      ) : (
        <>
          <div className="college-grid">
            {colleges.map((college) => (
              <div key={college.collegeId} className="college-card">
                <div className="college-details">
                  <h3>{college.collegeName}</h3>
                  <p><strong>ID:</strong> {college.collegeId}</p>
                  <p><strong>University:</strong> {college.university}</p>
                  <p><strong>Location:</strong> {college.location}</p>
                  <p><strong>Established:</strong> {college.establishedYear}</p>
                  <p><strong>Principal:</strong> {college.principalName}</p>
                  <p><strong>Email:</strong> {college.contactEmail}</p>
                  <p><strong>Phone:</strong> {college.contactNumber}</p>
                </div>
                <div className="card-buttons">
                  <button className="edit-btn" onClick={() => setEditingCollege(college)}>
                    Edit
                  </button>
                  <button className="delete-btn" onClick={() => handleDelete(college.collegeId)}>
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="table-container">
            <h2>College Database Table</h2>
            <table className="college-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>College Name</th>
                  <th>University</th>
                  <th>Location</th>
                  <th>Established Year</th>
                  <th>Principal Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {colleges.map((college) => (
                  <tr key={college.collegeId}>
                    <td>{college.collegeId}</td>
                    <td>{college.collegeName}</td>
                    <td>{college.university}</td>
                    <td>{college.location}</td>
                    <td>{college.establishedYear}</td>
                    <td>{college.principalName}</td>
                    <td>{college.contactEmail}</td>
                    <td>{college.contactNumber}</td>
                    <td className="table-actions">
                      <button className="table-edit-btn" onClick={() => setEditingCollege(college)}>
                        Edit
                      </button>
                      <button className="table-delete-btn" onClick={() => handleDelete(college.collegeId)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
};

export default CollegeList;
