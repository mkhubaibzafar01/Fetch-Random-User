import React, { useState, Component } from 'react';

// 1. Short Error Boundary
class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ textAlign: 'center', marginTop: '50px' }}>
          <h2>😢 Oops! Something went wrong.</h2>
          <button onClick={() => window.location.reload()}>Try Again</button>
        </div>
      );
    }
    return this.props.children;
  }
}

// 2. User Card Component (For UI)
const UserCard = ({ user }) => {
  return (
    <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '10px', marginTop: '20px' }}>
      <img src={user.picture.large} alt="User" style={{ borderRadius: '50%' }} />
      <h3>{user.name.first} {user.name.last}</h3>
      <p>{user.email}</p>
    </div>
  );
};

// 3. Main App
function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const fetchUser = async () => {
    setLoading(true);
    setError(false);
    setUser(null);

    try {
      // Test Error: URL badal kar dekhain (e.g., /api/wrong)
      const res = await fetch("https://randomuser.me/api/");
      
      if (!res.ok) throw new Error("Network issue!");

      const data = await res.json();
      setUser(data.results[0]);
    } catch (err) {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  // Agar logic mein error ho to ErrorBoundary trigger karne ke liye
  if (error) {
    throw new Error("Triggering Error Boundary");
  }

  return (
    <div style={{ textAlign: 'center', marginTop: '50px', fontFamily: 'Arial' }}>
      <h1>Random User Generator</h1>
      
      <ErrorBoundary>
        <button 
          onClick={fetchUser} 
          style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '5px' }}
        >
          {loading ? "Loading..." : "Fetch Random User"}
        </button>

        {user && <UserCard user={user} />}
      </ErrorBoundary>
    </div>
  );
}

export default App;