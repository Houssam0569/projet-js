import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Sports from "./components/Sports";
import Reservation from "./components/Reservation";
import Shop from "./components/Shop";
import AdminLogin from "./components/AdminLogin";
import AdminDashboard from "./components/AdminDashboard";

function App() {
  const [page, setPage] = useState("home");
  const [adminLogged, setAdminLogged] = useState(false);

  return (
    <>
      <Navbar setPage={setPage} />

      {page === "home" && <Home />}
      {page === "sports" && <Sports />}
      {page === "shop" && <Shop />}
      {page === "reservation" && <Reservation />}
      {page === "admin" && !adminLogged && (
        <AdminLogin setAdminLogged={setAdminLogged} />
      )}
      {page === "admin" && adminLogged && <AdminDashboard />}
    </>
  );
}

export default App;
