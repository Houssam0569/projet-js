function Sports({ setPage }) {
  return (
    <>
      <style jsx>{`
        .sports-container {
          min-height: 100vh;
          color: #fff;
          position: relative;
          overflow: hidden;
          font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
        }

        .background-image {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-image: url("https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80");
          background-size: cover;
          background-position: center;
          background-attachment: fixed;
          z-index: -1;
          filter: brightness(0.3) contrast(1.1);
          animation: zoomPan 30s infinite alternate ease-in-out;
        }

        .overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            135deg,
            rgba(0, 0, 0, 0.9) 0%,
            rgba(10, 10, 10, 0.85) 100%
          );
          z-index: -1;
        }

        .sports-content {
          max-width: 1400px;
          margin: 0 auto;
          padding: 4rem 2rem;
          position: relative;
          z-index: 1;
        }

        .header-section {
          text-align: center;
          margin-bottom: 4rem;
          animation: slideDown 1s ease-out;
        }

        .main-title {
          font-size: 3.5rem;
          background: linear-gradient(45deg, #ffd700, #ffa500, #ffd700);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 1rem;
          text-transform: uppercase;
          letter-spacing: 3px;
          font-weight: 900;
          text-shadow: 0 5px 25px rgba(0, 0, 0, 0.5);
          position: relative;
          display: inline-block;
          padding-bottom: 1rem;
        }

        .main-title::after {
          content: "";
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 150px;
          height: 4px;
          background: linear-gradient(90deg, #ffd700, #ffa500);
          border-radius: 2px;
          animation: lineExpand 1.5s ease-out 0.5s both;
        }

        .section-subtitle {
          font-size: 1.4rem;
          color: #e0e0e0;
          max-width: 800px;
          margin: 0 auto;
          line-height: 1.8;
          font-weight: 300;
        }

        .presentation-section {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border-radius: 20px;
          padding: 3rem;
          margin-bottom: 4rem;
          border: 1px solid rgba(255, 215, 0, 0.2);
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5),
            inset 0 1px 0 rgba(255, 255, 255, 0.1);
          animation: fadeIn 1s ease-out 0.8s both;
        }

        .presentation-title {
          color: #ffd700;
          font-size: 2.2rem;
          margin-bottom: 2rem;
          text-align: center;
          text-transform: uppercase;
          letter-spacing: 2px;
          font-weight: 700;
          position: relative;
        }

        .presentation-title::before {
          content: "";
          position: absolute;
          bottom: -10px;
          left: 50%;
          transform: translateX(-50%);
          width: 80px;
          height: 3px;
          background: linear-gradient(90deg, #ffd700, #ffa500);
          border-radius: 2px;
        }

        .presentation-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
          margin-top: 2rem;
        }

        .presentation-card {
          background: rgba(255, 255, 255, 0.03);
          border-radius: 15px;
          padding: 2rem;
          border: 1px solid rgba(255, 215, 0, 0.1);
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          position: relative;
          overflow: hidden;
        }

        .presentation-card:hover {
          transform: translateY(-10px);
          border-color: #ffd700;
          background: rgba(255, 215, 0, 0.05);
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.4),
            0 0 30px rgba(255, 215, 0, 0.1);
        }

        .presentation-card::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 4px;
          background: linear-gradient(90deg, #ffd700, #ffa500);
          transform: scaleX(0);
          transition: transform 0.4s ease;
        }

        .presentation-card:hover::before {
          transform: scaleX(1);
        }

        .card-icon {
          width: 60px;
          height: 60px;
          background: rgba(255, 215, 0, 0.1);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1.5rem;
          border: 2px solid rgba(255, 215, 0, 0.3);
          transition: all 0.3s ease;
        }

        .presentation-card:hover .card-icon {
          background: rgba(255, 215, 0, 0.2);
          border-color: #ffd700;
          transform: rotate(15deg) scale(1.1);
        }

        .card-title {
          color: #ffd700;
          font-size: 1.4rem;
          margin-bottom: 1rem;
          text-align: center;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .card-text {
          color: #e0e0e0;
          line-height: 1.7;
          text-align: center;
          font-size: 1rem;
          font-weight: 300;
        }

        .sports-section {
          margin-bottom: 5rem;
          animation: fadeIn 1s ease-out 1.2s both;
        }

        .section-title {
          color: #ffd700;
          font-size: 2.5rem;
          margin-bottom: 3rem;
          text-align: center;
          text-transform: uppercase;
          letter-spacing: 2px;
          font-weight: 700;
          position: relative;
        }

        .section-title::after {
          content: "";
          position: absolute;
          bottom: -15px;
          left: 50%;
          transform: translateX(-50%);
          width: 100px;
          height: 4px;
          background: linear-gradient(90deg, #ffd700, #ffa500);
          border-radius: 2px;
        }

        .sports-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 2.5rem;
        }

        .sport-card {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 20px;
          overflow: hidden;
          border: 1px solid rgba(255, 215, 0, 0.2);
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          position: relative;
          height: 100%;
        }

        .sport-card:hover {
          transform: translateY(-15px);
          border-color: #ffd700;
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.6),
            0 0 40px rgba(255, 215, 0, 0.2);
        }

        .sport-image {
          height: 250px;
          width: 100%;
          background-size: cover;
          background-position: center;
          position: relative;
          transition: transform 0.6s ease;
        }

        .sport-card:hover .sport-image {
          transform: scale(1.05);
        }

        .sport-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(
            to bottom,
            transparent 0%,
            rgba(0, 0, 0, 0.8) 100%
          );
        }

        .sport-content {
          padding: 2rem;
        }

        .sport-name {
          color: #ffd700;
          font-size: 1.6rem;
          margin-bottom: 1rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .sport-description {
          color: #e0e0e0;
          line-height: 1.7;
          margin-bottom: 1.5rem;
          font-size: 1rem;
          font-weight: 300;
        }

        .sport-features {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .sport-feature {
          color: #ffd700;
          margin-bottom: 0.5rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.95rem;
        }

        .feature-icon {
          width: 8px;
          height: 8px;
          background: #ffd700;
          border-radius: 50%;
          box-shadow: 0 0 10px rgba(255, 215, 0, 0.8);
        }

        .cta-section {
          text-align: center;
          padding: 4rem 2rem;
          background: rgba(255, 215, 0, 0.05);
          border-radius: 20px;
          border: 1px solid rgba(255, 215, 0, 0.2);
          animation: fadeIn 1s ease-out 1.6s both;
        }

        .cta-title {
          color: #ffd700;
          font-size: 2.2rem;
          margin-bottom: 1.5rem;
          text-transform: uppercase;
          letter-spacing: 2px;
          font-weight: 700;
        }

        .cta-text {
          color: #e0e0e0;
          font-size: 1.2rem;
          max-width: 800px;
          margin: 0 auto 2rem;
          line-height: 1.8;
          font-weight: 300;
        }

        .cta-button {
          background: linear-gradient(45deg, #ffd700, #ffa500);
          color: #000;
          border: none;
          padding: 1.2rem 3rem;
          font-size: 1.2rem;
          font-weight: 900;
          border-radius: 50px;
          cursor: pointer;
          text-transform: uppercase;
          letter-spacing: 2px;
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          box-shadow: 0 10px 30px rgba(255, 215, 0, 0.4),
            0 0 40px rgba(255, 215, 0, 0.2);
          position: relative;
          overflow: hidden;
          min-width: 250px;
        }

        .cta-button:hover {
          transform: translateY(-5px) scale(1.05);
          box-shadow: 0 15px 40px rgba(255, 215, 0, 0.6),
            0 0 60px rgba(255, 215, 0, 0.3);
          letter-spacing: 3px;
        }

        .cta-button:active {
          transform: translateY(-2px) scale(1.02);
        }

        /* Animations */
        @keyframes zoomPan {
          0% {
            transform: scale(1);
          }
          100% {
            transform: scale(1.1);
          }
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes lineExpand {
          from {
            width: 0;
          }
          to {
            width: 150px;
          }
        }

        /* Responsive */
        @media (max-width: 1024px) {
          .main-title {
            font-size: 2.8rem;
          }

          .sports-grid {
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 2rem;
          }
        }

        @media (max-width: 768px) {
          .sports-content {
            padding: 2rem 1rem;
          }

          .main-title {
            font-size: 2.2rem;
            letter-spacing: 2px;
          }

          .section-subtitle {
            font-size: 1.1rem;
            padding: 0 1rem;
          }

          .presentation-section {
            padding: 2rem;
          }

          .presentation-grid {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }

          .sports-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }

          .sport-image {
            height: 200px;
          }

          .cta-section {
            padding: 3rem 1.5rem;
          }

          .cta-title {
            font-size: 1.8rem;
          }
        }

        @media (max-width: 480px) {
          .main-title {
            font-size: 1.8rem;
          }

          .section-title {
            font-size: 1.8rem;
          }

          .presentation-title {
            font-size: 1.6rem;
          }

          .cta-button {
            padding: 1rem 2rem;
            font-size: 1rem;
            min-width: 200px;
          }
        }
      `}</style>

      <div className="sports-container">
        <div className="background-image"></div>
        <div className="overlay"></div>

        <div className="sports-content">
          <div className="header-section">
            <h1 className="main-title">Nos Activités Sportives</h1>
            <p className="section-subtitle">
              Découvrez notre sélection complète d'activités sportives, conçues
              pour répondre à tous vos objectifs de remise en forme, de
              développement musculaire et de bien-être.
            </p>
          </div>

          <div className="presentation-section">
            <h2 className="presentation-title">Pourquoi choisir GYM PRO ?</h2>
            <div className="presentation-grid">
              <div className="presentation-card">
                <div className="card-icon"></div>
                <h3 className="card-title">Équipements de Pointe</h3>
                <p className="card-text">
                  Des machines Technogym dernière génération, des poids libres
                  certifiés et des zones d'entraînement spécialisées pour une
                  expérience optimale.
                </p>
              </div>

              <div className="presentation-card">
                <div className="card-icon"></div>
                <h3 className="card-title">Coaching Expert</h3>
                <p className="card-text">
                  Nos coachs certifiés vous accompagnent avec des programmes
                  personnalisés, des conseils nutritionnels et un suivi régulier
                  de vos progrès.
                </p>
              </div>

              <div className="presentation-card">
                <div className="card-icon"></div>
                <h3 className="card-title">Ambiance Motivante</h3>
                <p className="card-text">
                  Une communauté sportive dynamique, une musique entraînante et
                  des espaces modernes conçus pour vous pousser à dépasser vos
                  limites.
                </p>
              </div>
            </div>
          </div>

          <div className="sports-section">
            <h2 className="section-title">Nos Disciplines</h2>
            <div className="sports-grid">
              <div className="sport-card">
                <div
                  className="sport-image"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1581009137042-c552e485697a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')",
                  }}
                >
                  <div className="sport-overlay"></div>
                </div>
                <div className="sport-content">
                  <h3 className="sport-name">Musculation</h3>
                  <p className="sport-description">
                    Développez votre force et sculptez votre physique avec nos
                    équipements de musculation professionnels et nos programmes
                    d'entraînement avancés.
                  </p>
                  <ul className="sport-features">
                    <li className="sport-feature">
                      <span className="feature-icon"></span>
                      Zones poids libres et guidés
                    </li>
                    <li className="sport-feature">
                      <span className="feature-icon"></span>
                      Machines Technogym
                    </li>
                    <li className="sport-feature">
                      <span className="feature-icon"></span>
                      Programmes personnalisés
                    </li>
                  </ul>
                </div>
              </div>

              <div className="sport-card">
                <div
                  className="sport-image"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')",
                  }}
                >
                  <div className="sport-overlay"></div>
                </div>
                <div className="sport-content">
                  <h3 className="sport-name">Cardio Training</h3>
                  <p className="sport-description">
                    Améliorez votre endurance et brûlez des calories avec notre
                    sélection complète d'équipements cardiovasculaires haute
                    performance.
                  </p>
                  <ul className="sport-features">
                    <li className="sport-feature">
                      <span className="feature-icon"></span>
                      Tapis de course dernière génération
                    </li>
                    <li className="sport-feature">
                      <span className="feature-icon"></span>
                      Vélo elliptique et spinning
                    </li>
                    <li className="sport-feature">
                      <span className="feature-icon"></span>
                      Suivi des performances
                    </li>
                  </ul>
                </div>
              </div>

              <div className="sport-card">
                <div
                  className="sport-image"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1594381898411-846e7d193883?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')",
                  }}
                >
                  <div className="sport-overlay"></div>
                </div>
                <div className="sport-content">
                  <h3 className="sport-name">CrossFit & Functional</h3>
                  <p className="sport-description">
                    Défiez vos limites avec notre zone CrossFit équipée et nos
                    cours de functional training pour un développement complet.
                  </p>
                  <ul className="sport-features">
                    <li className="sport-feature">
                      <span className="feature-icon"></span>
                      Zone CrossFit certifiée
                    </li>
                    <li className="sport-feature">
                      <span className="feature-icon"></span>
                      Cours collectifs fonctionnels
                    </li>
                    <li className="sport-feature">
                      <span className="feature-icon"></span>
                      Entraînement par intervalles
                    </li>
                  </ul>
                </div>
              </div>

              <div className="sport-card">
                <div
                  className="sport-image"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2120&q=80')",
                  }}
                >
                  <div className="sport-overlay"></div>
                </div>
                <div className="sport-content">
                  <h3 className="sport-name">Yoga & Pilates</h3>
                  <p className="sport-description">
                    Trouvez l'équilibre entre force et souplesse avec nos cours
                    de yoga et pilates dispensés par des instructeurs certifiés.
                  </p>
                  <ul className="sport-features">
                    <li className="sport-feature">
                      <span className="feature-icon"></span>
                      Salles dédiées au bien-être
                    </li>
                    <li className="sport-feature">
                      <span className="feature-icon"></span>
                      Cours pour tous niveaux
                    </li>
                    <li className="sport-feature">
                      <span className="feature-icon"></span>
                      Matériel professionnel fourni
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="cta-section">
            <h2 className="cta-title">
              Prêt à commencer votre transformation ?
            </h2>
            <p className="cta-text">
              Rejoignez notre communauté de sportifs passionnés et bénéficiez
              d'un accompagnement personnalisé pour atteindre vos objectifs.
              Notre équipe d'experts est là pour vous guider à chaque étape de
              votre parcours.
            </p>
            <button
              className="cta-button"
              onClick={() => setPage("reservation")}
            >
              Réserver mon essai gratuit
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Sports;
