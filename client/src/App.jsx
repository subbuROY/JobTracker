
import { useState } from "react";
import Login from "./Login";
import Register from "./Register";

function App() {
  const [page, setPage] = useState("login");

  return (
    <div>
      {page === "login" ? (
        <Login onRegister={() => setPage("register")} />
      ) : (
        <Register onLogin={() => setPage("login")} />
      )}
    </div>
  );
}

export default App;
