import { useEffect, useState } from 'react';
import axios from 'axios';

export default function ReportList() {
  const [reports, setReports] = useState([]);

  const fetchReports = async () => {
    const res = await axios.get('http://localhost:5000/api/reports/all');
    setReports(res.data);
  };

  const vote = async (id) => {
    await axios.put(`http://localhost:5000/api/reports/vote/${id}`);
    fetchReports();
  };

  useEffect(() => {
    fetchReports();
  }, []);

  return (
    <div className="space-y-4">
      {reports.map(report => (
        <div
          key={report._id}
          className="bg-white p-5 rounded-lg shadow-sm border border-gray-200 hover:shadow-md hover:scale-[1.01] transition-transform duration-200"
        >
          <h3 className="text-xl font-bold text-gray-800">{report.category}</h3>
          <p className="text-gray-700 mt-1">{report.description}</p>
          <p className="text-sm text-gray-500 mt-1">📍 {report.location}</p>
          <p className="text-sm text-gray-600 mt-1">
            Status: <span className="font-semibold">{report.status}</span>
          </p>

          {report.mediaType === 'image' && (
            <img
              src={report.mediaUrl}
              alt="Complaint"
              className="mt-3 rounded-md w-full max-h-64 object-cover"
            />
          )}

          {report.mediaType === 'video' && (
            <video controls className="mt-3 rounded-md w-full max-h-64">
              <source src={report.mediaUrl} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          )}

          <button
            onClick={() => vote(report._id)}
            className="mt-3 bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded transition"
          >
            👍 {report.votes}
          </button>
        </div>
      ))}
    </div>
  );
}