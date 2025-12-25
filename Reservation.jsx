import { useState } from "react";

function Reservation() {
  const [name, setName] = useState("");
  const [plan, setPlan] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const reservations = JSON.parse(localStorage.getItem("reservations")) || [];

    reservations.push({
      name,
      plan,
      date: new Date().toLocaleString(),
    });

    localStorage.setItem("reservations", JSON.stringify(reservations));

    alert(`✅ Réservation confirmée !
    
👤 Nom: ${name}
📋 Forfait: ${plan}
📅 Date: ${new Date().toLocaleString()}

Nous vous contacterons bientôt pour finaliser votre inscription.`);

    setName("");
    setPlan("");
  };

  return (
    <>
      <style jsx>{`
        .reservation-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #000000 0%, #1a1a1a 100%);
          color: #fff;
          font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
          padding: 2rem;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .reservation-wrapper {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border-radius: 20px;
          padding: 3rem;
          max-width: 500px;
          width: 100%;
          border: 2px solid rgba(255, 215, 0, 0.2);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.5),
            inset 0 1px 0 rgba(255, 255, 255, 0.1);
        }

        .reservation-header {
          text-align: center;
          margin-bottom: 2.5rem;
          position: relative;
        }

        .reservation-header h2 {
          font-size: 2.5rem;
          background: linear-gradient(45deg, #ffd700, #ffa500);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 1rem;
          text-transform: uppercase;
          letter-spacing: 2px;
          font-weight: 900;
        }

        .reservation-header p {
          color: #e0e0e0;
          font-size: 1.1rem;
          line-height: 1.6;
        }

        .reservation-form {
          display: flex;
          flex-direction: column;
          gap: 1.8rem;
        }

        .form-group {
          position: relative;
        }

        .form-input {
          width: 100%;
          padding: 1rem 1.2rem;
          background: rgba(255, 255, 255, 0.1);
          border: 2px solid rgba(255, 215, 0, 0.3);
          border-radius: 10px;
          color: #fff;
          font-size: 1rem;
          transition: all 0.3s ease;
        }

        .form-input:focus {
          outline: none;
          border-color: #ffd700;
          box-shadow: 0 0 20px rgba(255, 215, 0, 0.3);
          background: rgba(255, 255, 255, 0.15);
        }

        .form-input::placeholder {
          color: rgba(255, 255, 255, 0.5);
        }

        .form-select {
          width: 100%;
          padding: 1rem 1.2rem;
          background: rgba(255, 255, 255, 0.1);
          border: 2px solid rgba(255, 215, 0, 0.3);
          border-radius: 10px;
          color: #fff;
          font-size: 1rem;
          cursor: pointer;
          transition: all 0.3s ease;
          appearance: none;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='%23FFD700'%3E%3Cpath d='M7 10l5 5 5-5z'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 1rem center;
          background-size: 1.5rem;
        }

        .form-select:focus {
          outline: none;
          border-color: #ffd700;
          box-shadow: 0 0 20px rgba(255, 215, 0, 0.3);
          background-color: rgba(255, 255, 255, 0.15);
        }

        .form-select option {
          background: #1a1a1a;
          color: #fff;
          padding: 10px;
        }

        .submit-btn {
          padding: 1.2rem;
          background: linear-gradient(45deg, #ffd700, #ffa500);
          color: #000;
          border: none;
          border-radius: 10px;
          font-size: 1.1rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 2px;
          cursor: pointer;
          transition: all 0.3s ease;
          margin-top: 1rem;
        }

        .submit-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 25px rgba(255, 215, 0, 0.4),
            0 0 30px rgba(255, 215, 0, 0.3);
        }

        .submit-btn:active {
          transform: translateY(-1px);
        }

        .tariffs-section {
          margin-top: 2.5rem;
          padding: 1.5rem;
          background: rgba(255, 215, 0, 0.05);
          border-radius: 10px;
          border: 1px solid rgba(255, 215, 0, 0.2);
        }

        .tariffs-title {
          color: #ffd700;
          font-size: 1.2rem;
          margin-bottom: 1rem;
          text-align: center;
          font-weight: 600;
        }

        .tariffs-grid {
          display: grid;
          gap: 1rem;
        }

        .tariff-card {
          background: rgba(255, 255, 255, 0.03);
          border-radius: 8px;
          padding: 1rem;
          border: 1px solid rgba(255, 215, 0, 0.1);
          display: flex;
          justify-content: space-between;
          align-items: center;
          transition: all 0.3s ease;
        }

        .tariff-card:hover {
          border-color: rgba(255, 215, 0, 0.3);
          background: rgba(255, 215, 0, 0.05);
        }

        .tariff-name {
          color: #e0e0e0;
          font-weight: 500;
        }

        .tariff-price {
          color: #ffd700;
          font-weight: 700;
          font-size: 1.1rem;
        }

        .form-note {
          text-align: center;
          color: #aaa;
          font-size: 0.9rem;
          margin-top: 1.5rem;
          line-height: 1.6;
        }

        /* Animation pour l'apparition */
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

        .reservation-wrapper {
          animation: fadeIn 0.6s ease-out;
        }

        /* Responsive */
        @media (max-width: 768px) {
          .reservation-container {
            padding: 1rem;
          }

          .reservation-wrapper {
            padding: 2rem;
            margin: 1rem;
          }

          .reservation-header h2 {
            font-size: 2rem;
          }

          .reservation-form {
            gap: 1.5rem;
          }

          .submit-btn {
            padding: 1rem;
            font-size: 1rem;
          }
        }

        @media (max-width: 480px) {
          .reservation-header h2 {
            font-size: 1.6rem;
          }

          .reservation-header p {
            font-size: 1rem;
          }

          .form-input,
          .form-select {
            padding: 0.9rem 1rem;
            font-size: 0.95rem;
          }

          .tariffs-section {
            padding: 1rem;
          }

          .tariff-card {
            flex-direction: column;
            text-align: center;
            gap: 0.5rem;
          }
        }
      `}</style>

      <div className="reservation-container">
        <div className="reservation-wrapper">
          <div className="reservation-header">
            <h2>Réservation</h2>
            <p>
              Réservez votre forfait GYM PRO et commencez votre transformation
              dès aujourd'hui. Remplissez le formulaire pour confirmer votre
              inscription.
            </p>
          </div>

          <form className="reservation-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <input
                className="form-input"
                type="text"
                placeholder="Votre nom complet"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <select
                className="form-select"
                value={plan}
                onChange={(e) => setPlan(e.target.value)}
                required
              >
                <option value="">-- Choisir un forfait --</option>
                <option value="Mensuel">Mensuel</option>
                <option value="Trimestriel">Trimestriel</option>
                <option value="Annuel">Annuel</option>
              </select>
            </div>

            <button type="submit" className="submit-btn">
              Réserver maintenant
            </button>
          </form>

          <div className="tariffs-section">
            <h3 className="tariffs-title">Nos Forfaits</h3>
            <div className="tariffs-grid">
              <div className="tariff-card">
                <span className="tariff-name">Mensuel</span>
                <span className="tariff-price">200 DH / mois</span>
              </div>
              <div className="tariff-card">
                <span className="tariff-name">Trimestriel</span>
                <span className="tariff-price">550 DH / 3 mois</span>
              </div>
              <div className="tariff-card">
                <span className="tariff-name">Annuel</span>
                <span className="tariff-price">2000 DH / an</span>
              </div>
            </div>
          </div>

          <p className="form-note">
            * La réservation sera confirmée après réception du paiement.
            <br />* Accès immédiat à tous les équipements après inscription.
          </p>
        </div>
      </div>
    </>
  );
}

export default Reservation;
