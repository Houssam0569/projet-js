import { useState, useEffect } from "react";

function AdminDashboard() {
  const [reservations, setReservations] = useState([]);
  const [cart, setCart] = useState([]);
  const [activeTab, setActiveTab] = useState("reservations");

  useEffect(() => {
    // Récupérer les données du localStorage
    const storedReservations =
      JSON.parse(localStorage.getItem("reservations")) || [];
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];

    setReservations(storedReservations);
    setCart(storedCart);
  }, []);

  const clearReservations = () => {
    if (
      window.confirm(
        "Êtes-vous sûr de vouloir supprimer toutes les réservations ?"
      )
    ) {
      localStorage.removeItem("reservations");
      setReservations([]);
      alert("Toutes les réservations ont été supprimées.");
    }
  };

  const clearCart = () => {
    if (window.confirm("Êtes-vous sûr de vouloir vider le panier ?")) {
      localStorage.removeItem("cart");
      setCart([]);
      alert("Le panier a été vidé.");
    }
  };

  const exportData = () => {
    const data = {
      reservations,
      cart,
      exportDate: new Date().toLocaleString(),
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `gympro-data-${new Date().toISOString().split("T")[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    alert("Données exportées avec succès !");
  };

  const getStats = () => {
    return {
      totalReservations: reservations.length,
      totalCartItems: cart.length,
      monthlyReservations: reservations.filter(
        (r) => new Date(r.date).getMonth() === new Date().getMonth()
      ).length,
      popularPlan:
        reservations.length > 0
          ? reservations.reduce((acc, r) => {
              acc[r.plan] = (acc[r.plan] || 0) + 1;
              return acc;
            }, {})
          : null,
    };
  };

  const stats = getStats();

  return (
    <>
      <style jsx>{`
        .admin-dashboard {
          min-height: 100vh;
          background: linear-gradient(135deg, #000000 0%, #0a0a0a 100%);
          color: #fff;
          font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
          padding: 2rem;
        }

        .dashboard-header {
          text-align: center;
          margin-bottom: 3rem;
        }

        .dashboard-header h1 {
          font-size: 2.8rem;
          background: linear-gradient(45deg, #ffd700, #ffa500);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 0.5rem;
          text-transform: uppercase;
          letter-spacing: 2px;
          font-weight: 900;
        }

        .dashboard-header p {
          color: #e0e0e0;
          font-size: 1.1rem;
          opacity: 0.8;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.5rem;
          margin-bottom: 3rem;
        }

        .stat-card {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 15px;
          padding: 1.5rem;
          border: 1px solid rgba(255, 215, 0, 0.2);
          transition: all 0.3s ease;
        }

        .stat-card:hover {
          border-color: #ffd700;
          transform: translateY(-5px);
          background: rgba(255, 215, 0, 0.05);
        }

        .stat-icon {
          width: 40px;
          height: 40px;
          margin-bottom: 1rem;
          background: #ffd700;
          mask-size: contain;
          mask-repeat: no-repeat;
          mask-position: center;
        }

        .reservations-icon {
          mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2zM9 14H7v-2h2v2zm4 0h-2v-2h2v2zm4 0h-2v-2h2v2zm-8 4H7v-2h2v2zm4 0h-2v-2h2v2zm4 0h-2v-2h2v2z'/%3E%3C/svg%3E");
        }

        .cart-icon {
          mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z'/%3E%3C/svg%3E");
        }

        .monthly-icon {
          mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z'/%3E%3C/svg%3E");
        }

        .popular-icon {
          mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z'/%3E%3C/svg%3E");
        }

        .stat-value {
          font-size: 2.5rem;
          font-weight: 900;
          color: #ffd700;
          line-height: 1;
        }

        .stat-label {
          color: #aaa;
          font-size: 0.9rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-top: 0.5rem;
        }

        .tabs {
          display: flex;
          gap: 0.5rem;
          margin-bottom: 2rem;
          background: rgba(255, 215, 0, 0.05);
          padding: 0.5rem;
          border-radius: 12px;
          border: 1px solid rgba(255, 215, 0, 0.1);
        }

        .tab-btn {
          flex: 1;
          padding: 1rem;
          background: transparent;
          border: none;
          color: #e0e0e0;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          border-radius: 8px;
          transition: all 0.3s ease;
          text-transform: uppercase;
          letter-spacing: 1px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
        }

        .tab-btn:hover {
          background: rgba(255, 215, 0, 0.1);
        }

        .tab-btn.active {
          background: linear-gradient(45deg, #ffd700, #ffa500);
          color: #000;
          font-weight: 700;
        }

        .tab-icon {
          width: 20px;
          height: 20px;
          background: currentColor;
          mask-size: contain;
          mask-repeat: no-repeat;
          mask-position: center;
        }

        .reservations-tab-icon {
          mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M17 12h-5v5h5v-5zM16 1v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-1V1h-2zm3 18H5V8h14v11z'/%3E%3C/svg%3E");
        }

        .cart-tab-icon {
          mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M15.55 13c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.37-.66-.11-1.48-.87-1.48H5.21l-.94-2H1v2h2l3.6 7.59-1.35 2.44C4.52 15.37 5.48 17 7 17h12v-2H7l1.1-2h7.45zM6.16 6h12.15l-2.76 5H8.53L6.16 6zM7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zm10 0c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z'/%3E%3C/svg%3E");
        }

        .dashboard-section {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 15px;
          padding: 2rem;
          border: 1px solid rgba(255, 215, 0, 0.2);
          margin-bottom: 2rem;
          animation: fadeIn 0.5s ease-out;
        }

        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
          padding-bottom: 1rem;
          border-bottom: 2px solid rgba(255, 215, 0, 0.3);
        }

        .section-header h2 {
          font-size: 1.8rem;
          color: #ffd700;
          margin: 0;
          display: flex;
          align-items: center;
          gap: 0.8rem;
        }

        .section-icon {
          width: 30px;
          height: 30px;
          background: #ffd700;
          mask-size: contain;
          mask-repeat: no-repeat;
          mask-position: center;
        }

        .action-buttons {
          display: flex;
          gap: 1rem;
        }

        .action-btn {
          padding: 0.5rem 1.2rem;
          background: rgba(255, 215, 0, 0.1);
          border: 1px solid rgba(255, 215, 0, 0.3);
          color: #ffd700;
          border-radius: 6px;
          cursor: pointer;
          font-size: 0.9rem;
          font-weight: 600;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .action-btn:hover {
          background: rgba(255, 215, 0, 0.2);
          transform: translateY(-2px);
        }

        .action-btn.danger {
          background: rgba(255, 0, 0, 0.1);
          border-color: rgba(255, 0, 0, 0.3);
          color: #ff4444;
        }

        .action-btn.danger:hover {
          background: rgba(255, 0, 0, 0.2);
        }

        .action-btn.success {
          background: rgba(0, 255, 0, 0.1);
          border-color: rgba(0, 255, 0, 0.3);
          color: #44ff44;
        }

        .action-btn.success:hover {
          background: rgba(0, 255, 0, 0.2);
        }

        .btn-icon {
          width: 16px;
          height: 16px;
          background: currentColor;
          mask-size: contain;
          mask-repeat: no-repeat;
          mask-position: center;
        }

        .export-icon {
          mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M19 12v7H5v-7H3v7c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2v-7h-2zm-6 .67l2.59-2.58L17 11.5l-5 5-5-5 1.41-1.41L11 12.67V3h2z'/%3E%3C/svg%3E");
        }

        .delete-icon {
          mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z'/%3E%3C/svg%3E");
        }

        .data-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .data-item {
          background: rgba(255, 255, 255, 0.03);
          border-radius: 10px;
          padding: 1.2rem;
          border: 1px solid rgba(255, 215, 0, 0.1);
          transition: all 0.3s ease;
        }

        .data-item:hover {
          border-color: rgba(255, 215, 0, 0.3);
          background: rgba(255, 215, 0, 0.03);
        }

        .reservation-item {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr auto;
          gap: 1rem;
          align-items: center;
        }

        .cart-item {
          display: grid;
          grid-template-columns: 2fr 1fr auto;
          gap: 1rem;
          align-items: center;
        }

        .item-label {
          color: #ffd700;
          font-weight: 600;
          font-size: 1.1rem;
        }

        .item-plan {
          color: #e0e0e0;
          background: rgba(255, 215, 0, 0.1);
          padding: 0.3rem 0.8rem;
          border-radius: 20px;
          font-size: 0.9rem;
          text-align: center;
        }

        .item-date {
          color: #aaa;
          font-size: 0.9rem;
          font-style: italic;
        }

        .empty-state {
          text-align: center;
          padding: 3rem;
          color: #aaa;
          font-size: 1.1rem;
        }

        .empty-icon {
          width: 60px;
          height: 60px;
          margin: 0 auto 1rem;
          background: #ffd700;
          opacity: 0.3;
          mask-size: contain;
          mask-repeat: no-repeat;
          mask-position: center;
        }

        .empty-reservations {
          mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H4V8l8 5 8-5v10zm-8-7L4 6h16l-8 5z'/%3E%3C/svg%3E");
        }

        .empty-cart {
          mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M22 9h-4.79l-4.38-6.56c-.19-.28-.51-.42-.83-.42s-.64.14-.83.43L6.79 9H2c-.55 0-1 .45-1 1 0 .09.01.18.04.27l2.54 9.27c.23.84 1 1.46 1.92 1.46h13c.92 0 1.69-.62 1.93-1.46l2.54-9.27L23 10c0-.55-.45-1-1-1zM12 4.8L14.8 9H9.2L12 4.8zM18.5 19l-12.99.01L3.31 11H20.7l-2.2 8zM12 13c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z'/%3E%3C/svg%3E");
        }

        .popular-plan {
          margin-top: 1rem;
          padding: 1rem;
          background: rgba(255, 215, 0, 0.05);
          border-radius: 10px;
          border: 1px solid rgba(255, 215, 0, 0.1);
        }

        .plan-stats {
          display: flex;
          gap: 2rem;
          flex-wrap: wrap;
          margin-top: 0.5rem;
        }

        .plan-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 0.5rem 1rem;
          background: rgba(255, 215, 0, 0.1);
          border-radius: 8px;
          min-width: 100px;
        }

        .plan-count {
          color: #ffd700;
          font-size: 1.8rem;
          font-weight: 700;
        }

        .plan-name {
          color: #e0e0e0;
          font-size: 0.9rem;
          margin-top: 0.3rem;
        }

        /* Animations */
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Responsive */
        @media (max-width: 1024px) {
          .reservation-item,
          .cart-item {
            grid-template-columns: 1fr;
            gap: 0.5rem;
          }
        }

        @media (max-width: 768px) {
          .admin-dashboard {
            padding: 1rem;
          }

          .dashboard-header h1 {
            font-size: 2.2rem;
          }

          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .tabs {
            flex-direction: column;
          }

          .section-header {
            flex-direction: column;
            gap: 1rem;
            align-items: flex-start;
          }

          .action-buttons {
            width: 100%;
            justify-content: flex-start;
          }
        }

        @media (max-width: 480px) {
          .stats-grid {
            grid-template-columns: 1fr;
          }

          .dashboard-header h1 {
            font-size: 1.8rem;
          }

          .stat-value {
            font-size: 2rem;
          }

          .section-header h2 {
            font-size: 1.5rem;
          }
        }
      `}</style>

      <div className="admin-dashboard">
        <div className="dashboard-header">
          <h1>Tableau de Bord Admin</h1>
          <p>Gestion des réservations et du panier clients</p>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon reservations-icon"></div>
            <div className="stat-value">{stats.totalReservations}</div>
            <div className="stat-label">Réservations totales</div>
          </div>

          <div className="stat-card">
            <div className="stat-icon cart-icon"></div>
            <div className="stat-value">{stats.totalCartItems}</div>
            <div className="stat-label">Produits en panier</div>
          </div>

          <div className="stat-card">
            <div className="stat-icon monthly-icon"></div>
            <div className="stat-value">{stats.monthlyReservations}</div>
            <div className="stat-label">Réservations ce mois</div>
          </div>

          <div className="stat-card">
            <div className="stat-icon popular-icon"></div>
            <div className="stat-value">
              {stats.popularPlan
                ? Math.max(...Object.values(stats.popularPlan))
                : 0}
            </div>
            <div className="stat-label">Meilleur forfait</div>
          </div>
        </div>

        <div className="tabs">
          <button
            className={`tab-btn ${
              activeTab === "reservations" ? "active" : ""
            }`}
            onClick={() => setActiveTab("reservations")}
          >
            <span className="tab-icon reservations-tab-icon"></span>
            Réservations
          </button>
          <button
            className={`tab-btn ${activeTab === "cart" ? "active" : ""}`}
            onClick={() => setActiveTab("cart")}
          >
            <span className="tab-icon cart-tab-icon"></span>
            Panier Clients
          </button>
        </div>

        {activeTab === "reservations" && (
          <div className="dashboard-section">
            <div className="section-header">
              <h2>
                <span className="section-icon reservations-icon"></span>
                Liste des Réservations
              </h2>
              <div className="action-buttons">
                <button className="action-btn success" onClick={exportData}>
                  <span className="btn-icon export-icon"></span>
                  Exporter les données
                </button>
                <button
                  className="action-btn danger"
                  onClick={clearReservations}
                >
                  <span className="btn-icon delete-icon"></span>
                  Tout supprimer
                </button>
              </div>
            </div>

            {stats.popularPlan && (
              <div className="popular-plan">
                <strong>Statistiques des forfaits :</strong>
                <div className="plan-stats">
                  {Object.entries(stats.popularPlan).map(([plan, count]) => (
                    <div key={plan} className="plan-item">
                      <div className="plan-count">{count}</div>
                      <div className="plan-name">{plan}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="data-list">
              {reservations.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-icon empty-reservations"></div>
                  <p>Aucune réservation pour le moment</p>
                </div>
              ) : (
                reservations.map((r, index) => (
                  <div key={index} className="data-item">
                    <div className="reservation-item">
                      <div className="item-label">{r.name}</div>
                      <div className="item-plan">{r.plan}</div>
                      <div className="item-date">{r.date}</div>
                      <button
                        className="action-btn"
                        onClick={() => {
                          if (
                            window.confirm(
                              `Supprimer la réservation de ${r.name} ?`
                            )
                          ) {
                            const newReservations = reservations.filter(
                              (_, i) => i !== index
                            );
                            setReservations(newReservations);
                            localStorage.setItem(
                              "reservations",
                              JSON.stringify(newReservations)
                            );
                          }
                        }}
                      >
                        <span className="btn-icon delete-icon"></span>
                        Supprimer
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {activeTab === "cart" && (
          <div className="dashboard-section">
            <div className="section-header">
              <h2>
                <span className="section-icon cart-icon"></span>
                Panier des Clients
              </h2>
              <div className="action-buttons">
                <button className="action-btn success" onClick={exportData}>
                  <span className="btn-icon export-icon"></span>
                  Exporter les données
                </button>
                <button className="action-btn danger" onClick={clearCart}>
                  <span className="btn-icon delete-icon"></span>
                  Vider le panier
                </button>
              </div>
            </div>

            <div className="data-list">
              {cart.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-icon empty-cart"></div>
                  <p>Le panier est vide</p>
                </div>
              ) : (
                cart.map((item, index) => (
                  <div key={index} className="data-item">
                    <div className="cart-item">
                      <div className="item-label">
                        {typeof item === "string" ? item : item.name || item}
                      </div>
                      <div className="item-plan">
                        {typeof item === "object" && item.price
                          ? `${item.price} DH`
                          : "N/A"}
                      </div>
                      <button
                        className="action-btn"
                        onClick={() => {
                          if (
                            window.confirm("Supprimer cet élément du panier ?")
                          ) {
                            const newCart = cart.filter((_, i) => i !== index);
                            setCart(newCart);
                            localStorage.setItem(
                              "cart",
                              JSON.stringify(newCart)
                            );
                          }
                        }}
                      >
                        <span className="btn-icon delete-icon"></span>
                        Supprimer
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default AdminDashboard;
