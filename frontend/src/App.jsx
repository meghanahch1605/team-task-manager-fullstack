import Login from "./pages/login";
import Dashboard from "./pages/Dashboard";

function App() {

  const token = localStorage.getItem("token");

  return (
    <div>
      {
        token
          ? <Dashboard />
          : <Login />
      }
    </div>
  );
}

export default App;