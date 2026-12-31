
import "./Dashboard.css";

function Dashboard({ onLogout }) {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h2>JobTracker</h2>
        <button onClick={onLogout}>Logout</button>
      </header>

      <main className="dashboard-content">
        <h1>Welcome, {user.name || "User"}! 👋</h1>
        <p>Track your job applications in one place.</p>

        <div className="stats-container">
          <div className="stat-card">
            <h3>Total Applications</h3>
            <h2>0</h2>
          </div>

          <div className="stat-card">
            <h3>Interviews</h3>
            <h2>0</h2>
          </div>

          <div className="stat-card">
            <h3>Selected</h3>
            <h2>0</h2>
          </div>

          <div className="stat-card">
            <h3>Rejected</h3>
            <h2>0</h2>
          </div>
        </div>

        <section className="recent-jobs">
          <h2>Recent Applications</h2>
          <p>No applications yet. Start tracking your jobs!</p>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
