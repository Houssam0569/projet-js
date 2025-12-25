function Sports() {
  const sportsData = [
    {
      id: 1,
      name: "Bodybuilding",
      description:
        "Développez votre masse musculaire et sculptez votre physique avec notre programme de bodybuilding complet. Nos coachs experts vous guideront dans l'exécution parfaite des mouvements pour maximiser vos gains tout en minimisant les risques de blessures.",
      features: [
        "Programmes personnalisés selon vos objectifs",
        "Suivi de progression régulier",
        "Techniques avancées pour maximiser les gains",
        "Séances de récupération optimisées",
      ],
      image:
        "https://images.unsplash.com/photo-1534367507877-0edd93bd013b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      schedule: "Lundi à Vendredi: 6h-22h | Week-end: 8h-20h",
      intensity: "Haute intensité",
      equipment: "Poids libres, machines guidées, racks",
    },
    {
      id: 2,
      name: "Pilates",
      description:
        "Renforcez vos muscles profonds et améliorez votre posture avec nos cours de Pilates. Cette discipline douce mais efficace vous aide à développer une force fonctionnelle tout en améliorant votre flexibilité et votre conscience corporelle.",
      features: [
        "Cours en petits groupes (max 10 personnes)",
        "Matériel spécialisé (reformer, cadillac)",
        "Focus sur la respiration et le contrôle",
        "Adapté à tous les niveaux",
      ],
      image:
        "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2120&q=80",
      schedule: "Lundi, Mercredi, Vendredi: 9h-12h & 17h-20h",
      intensity: "Intensité modérée",
      equipment: "Tapis, ballons, élastiques, machines Pilates",
    },
    {
      id: 3,
      name: "Yoga",
      description:
        "Trouvez l'équilibre entre corps et esprit avec nos différentes formes de yoga. Du Vinyasa dynamique au Yin Yoga relaxant, nos instructeurs certifiés vous accompagnent dans votre pratique pour réduire le stress et améliorer votre bien-être général.",
      features: [
        "Plusieurs styles de yoga proposés",
        "Ambiance zen avec musique relaxante",
        "Cours pour débutants et avancés",
        "Méditation et techniques de respiration",
      ],
      image:
        "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      schedule: "Tous les jours: 7h-9h & 18h-21h",
      intensity: "Faible à modérée",
      equipment: "Tapis, blocs, sangles, coussins",
    },
    {
      id: 4,
      name: "Boxing",
      description:
        "Libérez votre énergie et développez votre agilité avec nos cours de boxe. Cette discipline complète améliore votre cardio, votre coordination et votre confiance en vous, tout en vous offrant une excellente défouloir.",
      features: [
        "Techniques de boxe anglaise et pieds-poings",
        "Sacs de frappe et pattes d'ours",
        "Exercices cardiovasculaires intensifs",
        "Self-défense et conditionnement physique",
      ],
      image:
        "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2074&q=80",
      schedule: "Mardi, Jeudi: 17h-21h | Samedi: 10h-14h",
      intensity: "Très haute intensité",
      equipment: "Gants, bandes, sacs, protections",
    },
  ];

  return (
    <>
      <style jsx>{`
        .sports-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #000000 0%, #1a1a1a 100%);
          color: #fff;
          font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
          padding: 2rem;
        }

        .sports-header {
          text-align: center;
          margin-bottom: 4rem;
          animation: slideDown 0.8s ease-out;
        }

        .sports-header h1 {
          font-size: 3.5rem;
          background: linear-gradient(45deg, #ffd700, #ffa500);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 1rem;
          text-transform: uppercase;
          letter-spacing: 3px;
          font-weight: 900;
        }

        .sports-header p {
          color: #e0e0e0;
          font-size: 1.2rem;
          max-width: 800px;
          margin: 0 auto;
          line-height: 1.8;
        }

        .sports-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 3rem;
          max-width: 1400px;
          margin: 0 auto;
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
          height: 300px;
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
            rgba(0, 0, 0, 0.9) 100%
          );
        }

        .sport-badge {
          position: absolute;
          top: 20px;
          right: 20px;
          background: linear-gradient(45deg, #ffd700, #ffa500);
          color: #000;
          padding: 0.5rem 1.5rem;
          font-size: 0.9rem;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 1px;
          border-radius: 20px;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
          animation: badgePulse 3s infinite;
        }

        .sport-content {
          padding: 2.5rem;
          position: relative;
        }

        .sport-name {
          color: #ffd700;
          font-size: 2rem;
          margin-bottom: 1rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1px;
          position: relative;
          padding-bottom: 1rem;
        }

        .sport-name::after {
          content: "";
          position: absolute;
          bottom: 0;
          left: 0;
          width: 60px;
          height: 3px;
          background: linear-gradient(90deg, #ffd700, #ffa500);
          border-radius: 2px;
        }

        .sport-description {
          color: #e0e0e0;
          line-height: 1.7;
          margin-bottom: 2rem;
          font-size: 1.1rem;
          font-weight: 300;
        }

        .sport-features {
          list-style: none;
          padding: 0;
          margin: 0 0 2rem 0;
        }

        .sport-feature {
          color: #ffd700;
          margin-bottom: 0.8rem;
          display: flex;
          align-items: center;
          gap: 0.8rem;
          font-size: 1rem;
          position: relative;
          padding-left: 1.5rem;
        }

        .sport-feature::before {
          content: "";
          position: absolute;
          left: 0;
          top: 50%;
          transform: translateY(-50%);
          width: 8px;
          height: 8px;
          background: #ffd700;
          border-radius: 50%;
          box-shadow: 0 0 10px rgba(255, 215, 0, 0.8);
          animation: dotPulse 2s infinite;
        }

        .sport-details {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
          background: rgba(255, 215, 0, 0.05);
          border-radius: 15px;
          padding: 1.5rem;
          border: 1px solid rgba(255, 215, 0, 0.1);
          margin-top: 2rem;
        }

        .detail-item {
          display: flex;
          flex-direction: column;
          gap: 0.3rem;
        }

        .detail-label {
          color: #aaa;
          font-size: 0.9rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          font-weight: 600;
        }

        .detail-value {
          color: #ffd700;
          font-size: 1.1rem;
          font-weight: 700;
        }

        .sports-cta {
          text-align: center;
          margin-top: 5rem;
          padding: 3rem;
          background: rgba(255, 215, 0, 0.05);
          border-radius: 20px;
          border: 1px solid rgba(255, 215, 0, 0.2);
          animation: fadeIn 1s ease-out;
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

        @keyframes badgePulse {
          0%,
          100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }

        @keyframes dotPulse {
          0%,
          100% {
            opacity: 1;
            transform: translateY(-50%) scale(1);
          }
          50% {
            opacity: 0.7;
            transform: translateY(-50%) scale(1.2);
          }
        }

        @keyframes cardAppear {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .sport-card:nth-child(1) {
          animation: cardAppear 0.6s ease-out 0.1s both;
        }
        .sport-card:nth-child(2) {
          animation: cardAppear 0.6s ease-out 0.3s both;
        }
        .sport-card:nth-child(3) {
          animation: cardAppear 0.6s ease-out 0.5s both;
        }
        .sport-card:nth-child(4) {
          animation: cardAppear 0.6s ease-out 0.7s both;
        }

        /* Responsive */
        @media (max-width: 1024px) {
          .sports-grid {
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 2rem;
          }

          .sports-header h1 {
            font-size: 2.8rem;
          }
        }

        @media (max-width: 768px) {
          .sports-container {
            padding: 1.5rem;
          }

          .sports-header h1 {
            font-size: 2.2rem;
            letter-spacing: 2px;
          }

          .sports-header p {
            font-size: 1.1rem;
            padding: 0 1rem;
          }

          .sport-content {
            padding: 1.5rem;
          }

          .sport-name {
            font-size: 1.6rem;
          }

          .sport-image {
            height: 250px;
          }

          .sport-details {
            grid-template-columns: 1fr;
            gap: 1rem;
          }

          .sports-cta {
            padding: 2rem;
            margin-top: 3rem;
          }

          .cta-title {
            font-size: 1.8rem;
          }
        }

        @media (max-width: 480px) {
          .sports-header h1 {
            font-size: 1.8rem;
          }

          .sport-card {
            margin-bottom: 2rem;
          }

          .cta-button {
            padding: 1rem 2rem;
            font-size: 1rem;
            min-width: 200px;
          }
        }
      `}</style>

      <div className="sports-container">
        <div className="sports-header">
          <h1>Nos Disciplines Sportives</h1>
          <p>
            Découvrez notre sélection complète d'activités sportives, conçues
            pour répondre à tous vos objectifs de remise en forme, de
            développement musculaire et de bien-être. Chaque discipline est
            encadrée par des professionnels certifiés.
          </p>
        </div>

        <div className="sports-grid">
          {sportsData.map((sport) => (
            <div key={sport.id} className="sport-card">
              <div
                className="sport-image"
                style={{ backgroundImage: `url(${sport.image})` }}
              >
                <div className="sport-overlay"></div>
                <div className="sport-badge">{sport.intensity}</div>
              </div>

              <div className="sport-content">
                <h2 className="sport-name">{sport.name}</h2>

                <p className="sport-description">{sport.description}</p>

                <ul className="sport-features">
                  {sport.features.map((feature, index) => (
                    <li key={index} className="sport-feature">
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="sport-details">
                  <div className="detail-item">
                    <span className="detail-label">Horaires</span>
                    <span className="detail-value">{sport.schedule}</span>
                  </div>

                  <div className="detail-item">
                    <span className="detail-label">Intensité</span>
                    <span className="detail-value">{sport.intensity}</span>
                  </div>

                  <div className="detail-item">
                    <span className="detail-label">Équipement</span>
                    <span className="detail-value">{sport.equipment}</span>
                  </div>

                  <div className="detail-item">
                    <span className="detail-label">Niveau</span>
                    <span className="detail-value">Tous niveaux</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="sports-cta">
          <h2 className="cta-title">
            Prêt à commencer votre aventure sportive ?
          </h2>
          <p className="cta-text">
            Rejoignez notre communauté de passionnés et bénéficiez d'un
            accompagnement personnalisé. Nos coachs experts sont là pour vous
            guider dans le choix de la discipline qui correspond le mieux à vos
            objectifs.
          </p>
          <button className="cta-button">Découvrir nos forfaits</button>
        </div>
      </div>
    </>
  );
}

export default Sports;
