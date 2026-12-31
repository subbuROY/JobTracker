
import { useEffect, useState } from "react";
import "./Dashboard.css";
import AddJob from "./AddJob";

function Dashboard({ onLogout }) {
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const [jobs, setJobs] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const fetchJobs = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch("http://localhost:5000/api/jobs", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (response.ok) {
        setJobs(data.jobs);
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error("Fetch jobs error:", error);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const total = jobs.length;
  const interviews = jobs.filter((job) => job.status === "Interview").length;
  const selected = jobs.filter((job) => job.status === "Selected").length;
  const rejected = jobs.filter((job) => job.status === "Rejected").length;

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h2>JobTracker</h2>
        <button onClick={onLogout}>Logout</button>
      </header>

      <main className="dashboard-content">
        <h1>Welcome, {user.name || "User"}! 👋</h1>
        <p>Track your job applications in one place.</p>

        <button onClick={() => setShowForm(!showForm)}>
          {showForm ? "Close Form" : "+ Add Job"}
        </button>

        {showForm && (
          <AddJob
            onJobAdded={() => {
              fetchJobs();
              setShowForm(false);
            }}
          />
        )}

        <div className="stats-container">
          <div className="stat-card">
            <h3>Total Applications</h3>
            <h2>{total}</h2>
          </div>

          <div className="stat-card">
            <h3>Interviews</h3>
            <h2>{interviews}</h2>
          </div>

          <div className="stat-card">
            <h3>Selected</h3>
            <h2>{selected}</h2>
          </div>

          <div className="stat-card">
            <h3>Rejected</h3>
            <h2>{rejected}</h2>
          </div>
        </div>

        <section className="recent-jobs">
          <h2>Recent Applications</h2>

          {jobs.length === 0 ? (
            <p>No applications yet. Start tracking your jobs!</p>
          ) : (
            jobs.map((job) => (
              <div className="stat-card" key={job._id}>
                <h3>{job.jobTitle}</h3>
                <p>Company: {job.company}</p>
                <p>Location: {job.location || "Not specified"}</p>
                <p>Salary: {job.salary || "Not specified"}</p>
                <p>Status: {job.status}</p>
              </div>
            ))
          )}
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
