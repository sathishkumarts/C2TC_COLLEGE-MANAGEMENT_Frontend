import React, { useState, useEffect } from 'react';
import './CollegeForm.css';

const CollegeForm = ({ fetchColleges, editingCollege, setEditingCollege }) => {
  const [collegeId, setCollegeId] = useState('');
  const [collegeName, setCollegeName] = useState('');
  const [university, setUniversity] = useState('');
  const [location, setLocation] = useState('');
  const [establishedYear, setEstablishedYear] = useState('');
  const [principalName, setPrincipalName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [statusMsg, setStatusMsg] = useState('');
  const [errorDetails, setErrorDetails] = useState('');

  useEffect(() => {
    if (editingCollege) {
      setCollegeId(editingCollege.collegeId);
      setCollegeName(editingCollege.collegeName);
      setUniversity(editingCollege.university);
      setLocation(editingCollege.location);
      setEstablishedYear(editingCollege.establishedYear);
      setPrincipalName(editingCollege.principalName);
      setContactEmail(editingCollege.contactEmail);
      setContactNumber(editingCollege.contactNumber);
    } else {
      setCollegeId('');
      setCollegeName('');
      setUniversity('');
      setLocation('');
      setEstablishedYear('');
      setPrincipalName('');
      setContactEmail('');
      setContactNumber('');
    }
  }, [editingCollege]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const college = {
      collegeId,
      collegeName,
      university,
      location,
      establishedYear,
      principalName,
      contactEmail,
      contactNumber,
    };

    console.log('Submitting college:', college);
    setStatusMsg('Saving...');
    setErrorDetails('');
    try {
      let response;
      if (editingCollege) {
        response = await fetch(`/college/${collegeId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(college),
        });
      } else {
        response = await fetch('/college', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(college),
        });
      }

      if (!response.ok) {
        let bodyText = '';
        try {
          const ct = response.headers.get('content-type') || '';
          if (ct.includes('application/json')) {
            const data = await response.json();
            bodyText = JSON.stringify(data);
          } else {
            bodyText = await response.text();
          }
        } catch (e) {
          bodyText = response.statusText || String(response.status);
        }
        const errMsg = `HTTP ${response.status} - ${bodyText}`;
        throw new Error(errMsg);
      }

      console.log('Save response ok');

      fetchColleges();
      setEditingCollege(null);
      setCollegeId('');
      setCollegeName('');
      setUniversity('');
      setLocation('');
      setEstablishedYear('');
      setPrincipalName('');
      setContactEmail('');
      setContactNumber('');
      setStatusMsg('Saved successfully');
      setErrorDetails('');
    } catch (error) {
      console.error('Error saving college:', error);
      setStatusMsg('Error saving college');
      setErrorDetails(error.message || String(error));
    }
  };

  return (
    <div className="form-container">
      <h2>{editingCollege ? 'Edit College' : 'Add College'}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="number"
          value={collegeId}
          onChange={(e) => setCollegeId(e.target.value)}
          placeholder="College ID"
          required
          disabled={!!editingCollege}
        />
        <input
          type="text"
          value={collegeName}
          onChange={(e) => setCollegeName(e.target.value)}
          placeholder="College Name"
          required
        />
        <input
          type="text"
          value={university}
          onChange={(e) => setUniversity(e.target.value)}
          placeholder="University"
          required
        />
        <input
          type="text"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Location"
          required
        />
        <input
          type="number"
          value={establishedYear}
          onChange={(e) => setEstablishedYear(e.target.value)}
          placeholder="Established Year"
          required
        />
        <input
          type="text"
          value={principalName}
          onChange={(e) => setPrincipalName(e.target.value)}
          placeholder="Principal Name"
          required
        />
        <input
          type="email"
          value={contactEmail}
          onChange={(e) => setContactEmail(e.target.value)}
          placeholder="Contact Email"
          required
        />
        <input
          type="text"
          value={contactNumber}
          onChange={(e) => setContactNumber(e.target.value)}
          placeholder="Contact Number"
          required
        />
        <button type="submit">{editingCollege ? 'Update College' : 'Add College'}</button>
      </form>
      {statusMsg && <div className="status-msg">{statusMsg}</div>}
      {errorDetails && <pre className="error-details">{errorDetails}</pre>}
    </div>
  );
};

export default CollegeForm;
