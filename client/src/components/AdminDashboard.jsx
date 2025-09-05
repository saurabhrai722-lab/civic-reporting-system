import { useEffect, useState } from 'react';
import axios from 'axios';

export default function AdminDashboard() {
  const [reports, setReports] = useState([]);
  const [filter, setFilter] = useState('');

  const fetchReports = async () => {
    const res = await axios.get('http://localhost:5000/api/reports/all');
    setReports(res.data);
  };

  const updateStatus = async (id, status) => {
    await axios.put(`http://localhost:5000/api/reports/status/${id}`, { status });
    fetchReports();
  };

  useEffect(() => {
    fetchReports();
  }, []);

  const filteredReports = filter
    ? reports.filter(r => r.status === filter || r.category === filter)
    : reports;

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Admin Dashboard</h2>

      <select
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="mb-4 p-2 border border-gray-300 rounded"
      >
        <option value="">All</option>
        <option value="Pending">Pending</option>
        <option value="In Progress">In Progress</option>
        <option value="Resolved">Resolved</option>
        <option value="Road">Road</option>
        <option value="Sanitation">Sanitation</option>
        <option value="Water">Water</option>
        <option value="Electricity">Electricity</option>
      </select>

      <div className="space-y-4">
        {filteredReports.map(report => (
          <div key={report._id} className="border p-4 rounded shadow-sm">
            <h3 className="text-lg font-semibold">{report.category}</h3>
            <p>{report.description}</p>
            <p className="text-sm text-gray-500">📍 {report.location}</p>
            <p className="text-sm text-gray-600">Submitted by: {report.submittedBy}</p>
            <p className="text-sm text-gray-600">Status: <strong>{report.status}</strong></p>

            <div className="mt-2 space-x-2">
              <button
                onClick={() => updateStatus(report._id, 'In Progress')}
                className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded"
              >
                Mark In Progress
              </button>
              <button
                onClick={() => updateStatus(report._id, 'Resolved')}
                className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded"
              >
                Mark Resolved
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}