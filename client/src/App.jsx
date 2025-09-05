import { useState } from 'react';
import Login from './components/Login';
import Signup from './components/Signup';
import ReportForm from './components/reportform';
import ReportList from './components/reportlist';
import AdminDashboard from './components/AdminDashboard';

export default function App() {
  const [user, setUser] = useState(null);
  const [showSignup, setShowSignup] = useState(false);

  const isAdmin = user?.email === 'admin@example.com'; // Replace with your admin email

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-blue-700 mb-6 text-center">
          🛠️ Civic Complaint Portal
        </h1>

        {!user ? (
          <>
            {showSignup ? (
              <Signup onSignup={setUser} />
            ) : (
              <Login onLogin={setUser} />
            )}
            <button
              onClick={() => setShowSignup(!showSignup)}
              className="text-blue-600 underline mt-2"
            >
              {showSignup ? 'Already have an account? Log in' : 'New user? Sign up'}
            </button>
          </>
        ) : isAdmin ? (
          <AdminDashboard />
        ) : (
          <>
            <ReportForm user={user} />
            <ReportList />
          </>
        )}
      </div>
    </div>
  );
}