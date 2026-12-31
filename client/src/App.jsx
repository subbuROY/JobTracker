
import { useState } from "react";
import Login from "./Login";
import Register from "./Register";
import Dashboard from "./Dashboard";

function App() {
  const [page, setPage] = useState(
    localStorage.getItem("token") ? "dashboard" : "login"
  );

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setPage("login");
  };

  return (
    <>
      {page === "login" && (
        <Login
          onRegister={() => setPage("register")}
          onLoginSuccess={() => setPage("dashboard")}
        />
      )}

      {page === "register" && (
        <Register onLogin={() => setPage("login")} />
      )}

      {page === "dashboard" && (
        <Dashboard onLogout={handleLogout} />
      )}
    </>
  );
}

export default App;
