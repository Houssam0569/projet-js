import { useState } from "react";

function AdminLogin({ setAdminLogged }) {
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();

    if (login === "admin" && password === "admin123") {
      setAdminLogged(true);
      alert(
        "✅ Connexion réussie !\n\nAccès autorisé au tableau de bord admin."
      );
    } else {
      alert(
        "❌ Identifiants incorrects\n\nVeuillez vérifier votre login et mot de passe."
      );
      setPassword("");
    }
  };

  return (
    <>
      <style jsx>{`
        .admin-login-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #000000 0%, #0a0a0a 100%);
          color: #fff;
          font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          position: relative;
          overflow: hidden;
        }

        .admin-login-container::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: radial-gradient(
              circle at 20% 80%,
              rgba(255, 215, 0, 0.1) 0%,
              transparent 50%
            ),
            radial-gradient(
              circle at 80% 20%,
              rgba(255, 165, 0, 0.05) 0%,
              transparent 50%
            );
          animation: pulseBackground 8s infinite alternate;
        }

        .login-card {
          background: rgba(0, 0, 0, 0.8);
          backdrop-filter: blur(15px);
          border-radius: 20px;
          padding: 3rem;
          max-width: 450px;
          width: 100%;
          border: 2px solid rgba(255, 215, 0, 0.3);
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.7),
            0 0 0 1px rgba(255, 215, 0, 0.1),
            inset 0 0 30px rgba(255, 215, 0, 0.05);
          position: relative;
          z-index: 1;
          animation: cardAppear 0.8s ease-out;
        }

        .login-header {
          text-align: center;
          margin-bottom: 2.5rem;
          position: relative;
        }

        .login-header::after {
          content: "";
          position: absolute;
          bottom: -15px;
          left: 50%;
          transform: translateX(-50%);
          width: 80px;
          height: 3px;
          background: linear-gradient(90deg, #ffd700, #ffa500);
          border-radius: 2px;
        }

        .login-title {
          font-size: 2.2rem;
          background: linear-gradient(45deg, #ffd700, #ffa500);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 0.5rem;
          text-transform: uppercase;
          letter-spacing: 3px;
          font-weight: 900;
        }

        .login-subtitle {
          color: #e0e0e0;
          font-size: 1rem;
          letter-spacing: 1px;
          opacity: 0.8;
        }

        .login-form {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .form-group {
          position: relative;
        }

        .form-label {
          display: block;
          color: #ffd700;
          margin-bottom: 0.8rem;
          font-weight: 600;
          font-size: 0.95rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .form-label::before {
          content: "";
          width: 8px;
          height: 8px;
          background: #ffd700;
          border-radius: 50%;
          box-shadow: 0 0 10px rgba(255, 215, 0, 0.8);
        }

        .form-input {
          width: 100%;
          padding: 1.1rem 1.3rem;
          background: rgba(255, 255, 255, 0.08);
          border: 2px solid rgba(255, 215, 0, 0.2);
          border-radius: 12px;
          color: #fff;
          font-size: 1.1rem;
          transition: all 0.3s ease;
          font-family: monospace;
        }

        .form-input:focus {
          outline: none;
          border-color: #ffd700;
          box-shadow: 0 0 25px rgba(255, 215, 0, 0.3);
          background: rgba(255, 255, 255, 0.12);
          transform: translateY(-2px);
        }

        .form-input::placeholder {
          color: rgba(255, 255, 255, 0.4);
          font-family: "Segoe UI", sans-serif;
        }

        .password-input-container {
          position: relative;
        }

        .toggle-password-btn {
          position: absolute;
          right: 15px;
          top: 50%;
          transform: translateY(-50%);
          background: transparent;
          border: none;
          color: #ffd700;
          cursor: pointer;
          padding: 0.5rem;
          font-size: 1.2rem;
          transition: all 0.3s ease;
        }

        .toggle-password-btn:hover {
          color: #ffa500;
          transform: translateY(-50%) scale(1.2);
        }

        .login-btn {
          padding: 1.3rem;
          background: linear-gradient(45deg, #ffd700, #ffa500);
          color: #000;
          border: none;
          border-radius: 12px;
          font-size: 1.2rem;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 2px;
          cursor: pointer;
          transition: all 0.3s ease;
          margin-top: 1rem;
          position: relative;
          overflow: hidden;
        }

        .login-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 30px rgba(255, 215, 0, 0.4),
            0 0 40px rgba(255, 215, 0, 0.3);
          letter-spacing: 3px;
        }

        .login-btn:active {
          transform: translateY(-1px);
        }

        .login-btn::after {
          content: "→";
          position: absolute;
          right: 20px;
          top: 50%;
          transform: translateY(-50%);
          font-size: 1.5rem;
          font-weight: 900;
          opacity: 0;
          transition: all 0.3s ease;
        }

        .login-btn:hover::after {
          opacity: 1;
          right: 15px;
        }

        .login-info {
          text-align: center;
          margin-top: 2rem;
          padding-top: 2rem;
          border-top: 1px solid rgba(255, 215, 0, 0.1);
        }

        .info-text {
          color: #aaa;
          font-size: 0.9rem;
          line-height: 1.6;
        }

        .credentials-hint {
          margin-top: 1rem;
          padding: 1rem;
          background: rgba(255, 215, 0, 0.05);
          border-radius: 8px;
          border: 1px solid rgba(255, 215, 0, 0.1);
          font-size: 0.85rem;
          color: #ffd700;
          font-family: monospace;
        }

        /* Animations */
        @keyframes pulseBackground {
          0% {
            opacity: 0.3;
          }
          100% {
            opacity: 0.5;
          }
        }

        @keyframes cardAppear {
          from {
            opacity: 0;
            transform: translateY(30px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes inputFocus {
          0%,
          100% {
            box-shadow: 0 0 25px rgba(255, 215, 0, 0.3);
          }
          50% {
            box-shadow: 0 0 35px rgba(255, 215, 0, 0.5);
          }
        }

        .form-input:focus {
          animation: inputFocus 2s infinite;
        }

        /* Security Icon */
        .security-icon {
          position: absolute;
          top: -40px;
          left: 50%;
          transform: translateX(-50%);
          width: 60px;
          height: 60px;
          background: linear-gradient(45deg, #ffd700, #ffa500);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.8rem;
          box-shadow: 0 0 30px rgba(255, 215, 0, 0.5);
          animation: securityPulse 3s infinite;
        }

        @keyframes securityPulse {
          0%,
          100% {
            transform: translateX(-50%) scale(1);
          }
          50% {
            transform: translateX(-50%) scale(1.1);
          }
        }

        /* Responsive */
        @media (max-width: 768px) {
          .admin-login-container {
            padding: 1rem;
          }

          .login-card {
            padding: 2.5rem 2rem;
            margin: 1rem;
          }

          .login-title {
            font-size: 1.8rem;
            letter-spacing: 2px;
          }

          .form-input {
            padding: 1rem 1.2rem;
            font-size: 1rem;
          }

          .login-btn {
            padding: 1.1rem;
            font-size: 1.1rem;
          }

          .security-icon {
            width: 50px;
            height: 50px;
            font-size: 1.5rem;
          }
        }

        @media (max-width: 480px) {
          .login-title {
            font-size: 1.5rem;
          }

          .login-subtitle {
            font-size: 0.9rem;
          }

          .login-card {
            padding: 2rem 1.5rem;
          }

          .login-form {
            gap: 1.5rem;
          }

          .form-input {
            padding: 0.9rem 1rem;
          }

          .login-btn {
            padding: 1rem;
            font-size: 1rem;
          }
        }
      `}</style>

      <div className="admin-login-container">
        <div className="login-card">
          <div className="security-icon">🔐</div>

          <div className="login-header">
            <h1 className="login-title">Admin Access</h1>
            <p className="login-subtitle">Accès sécurisé au tableau de bord</p>
          </div>

          <form className="login-form" onSubmit={handleLogin}>
            <div className="form-group">
              <label className="form-label">Identifiant Administrateur</label>
              <input
                className="form-input"
                type="text"
                placeholder="Entrez votre identifiant"
                value={login}
                onChange={(e) => setLogin(e.target.value)}
                required
                autoComplete="username"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Mot de passe</label>
              <div className="password-input-container">
                <input
                  className="form-input"
                  type={showPassword ? "text" : "password"}
                  placeholder="Entrez votre mot de passe"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className="toggle-password-btn"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "👁️" : "👁️‍🗨️"}
                </button>
              </div>
            </div>

            <button type="submit" className="login-btn">
              Accéder au Dashboard
            </button>
          </form>

          <div className="login-info">
            <p className="info-text">
              Cette page est réservée aux administrateurs autorisés de GYM PRO.
              Toute tentative d'accès non autorisée est strictement interdite.
            </p>
            <div className="credentials-hint">
              <strong>Identifiants de test :</strong>
              <br />
              Login: admin
              <br />
              Mot de passe: admin123
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default AdminLogin;
