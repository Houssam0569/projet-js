import { useState } from "react";

function Navbar({ setPage }) {
  const [activePage, setActivePage] = useState("home");

  const handleClick = (page) => {
    setActivePage(page);
    setPage(page);
  };

  return (
    <>
      <style jsx>{`
        .navbar {
          background: #000000;
          padding: 0 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          height: 80px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
          border-bottom: 2px solid #ffd700;
        }

        .logo {
          color: #ffd700;
          font-size: 2.5rem;
          font-weight: 900;
          letter-spacing: 2px;
          text-transform: uppercase;
          cursor: pointer;
          transition: transform 0.3s ease;
        }

        .logo:hover {
          transform: scale(1.05);
          text-shadow: 0 0 10px rgba(255, 215, 0, 0.5);
        }

        .nav-buttons {
          display: flex;
          gap: 1rem;
          align-items: center;
        }

        .nav-button {
          background: transparent;
          color: #ffffff;
          border: 2px solid #ffd700;
          padding: 0.8rem 1.8rem;
          font-size: 1rem;
          font-weight: 600;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.3s ease;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .nav-button:hover {
          background: #ffd700;
          color: #000000;
          transform: translateY(-3px);
          box-shadow: 0 5px 15px rgba(255, 215, 0, 0.3);
        }

        .nav-button.active {
          background: #ffd700;
          color: #000000;
          transform: translateY(-3px);
          box-shadow: 0 5px 15px rgba(255, 215, 0, 0.3);
          font-weight: 700;
        }

        .nav-button.active::after {
          content: "";
          position: absolute;
          bottom: -5px;
          left: 50%;
          transform: translateX(-50%);
          width: 20px;
          height: 3px;
          background: #ffd700;
          border-radius: 2px;
        }

        /* Responsive */
        @media (max-width: 1024px) {
          .navbar {
            padding: 0 1.5rem;
          }

          .nav-button {
            padding: 0.7rem 1.5rem;
            font-size: 0.9rem;
          }
        }

        @media (max-width: 768px) {
          .navbar {
            flex-direction: column;
            height: auto;
            padding: 1rem;
            gap: 1rem;
          }

          .logo {
            font-size: 2rem;
          }

          .nav-buttons {
            width: 100%;
            justify-content: center;
            flex-wrap: wrap;
          }

          .nav-button {
            padding: 0.6rem 1.2rem;
            font-size: 0.85rem;
            flex: 1;
            min-width: 120px;
          }
        }

        @media (max-width: 480px) {
          .logo {
            font-size: 1.5rem;
          }

          .nav-buttons {
            flex-direction: column;
            width: 100%;
          }

          .nav-button {
            width: 100%;
            padding: 0.8rem;
          }
        }
      `}</style>

      <nav className="navbar">
        <div className="logo" onClick={() => handleClick("home")}>
          GYM PRO
        </div>

        <div className="nav-buttons">
          <button
            className={`nav-button ${activePage === "home" ? "active" : ""}`}
            onClick={() => handleClick("home")}
          >
            Accueil
          </button>

          <button
            className={`nav-button ${activePage === "sports" ? "active" : ""}`}
            onClick={() => handleClick("sports")}
          >
            Sports
          </button>

          <button
            className={`nav-button ${activePage === "shop" ? "active" : ""}`}
            onClick={() => handleClick("shop")}
          >
            Shop
          </button>

          <button
            className={`nav-button ${
              activePage === "reservation" ? "active" : ""
            }`}
            onClick={() => handleClick("reservation")}
          >
            Réservation
          </button>

          <button
            className={`nav-button ${activePage === "admin" ? "active" : ""}`}
            onClick={() => handleClick("admin")}
          >
            Admin
          </button>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
