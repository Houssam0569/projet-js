import { useState } from "react";

function Shop() {
  const [products] = useState([
    {
      id: 1,
      name: "Whey Protein Premium",
      description:
        "Protéine de lactosérum ultra-filtrée pour une absorption rapide. Idéale pour la croissance musculaire.",
      price: 450,
      category: "supplements",
      image:
        "https://images.unsplash.com/photo-1628249260201-78ba40a7b9d6?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      stock: 15,
      rating: 4.8,
    },
    {
      id: 2,
      name: "Créatine Monohydrate",
      description:
        "Créatine pure pour augmenter la force et améliorer les performances anaérobies.",
      price: 300,
      category: "supplements",
      image:
        "https://images.unsplash.com/photo-1593095948071-474c0b5f2074?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      stock: 22,
      rating: 4.7,
    },
    {
      id: 3,
      name: "BCAA 2:1:1",
      description:
        "Acides aminés branchés essentiels pour réduire la fatigue musculaire et prévenir le catabolisme.",
      price: 280,
      category: "supplements",
      image:
        "https://images.unsplash.com/photo-1598974357801-cbca100e5d10?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      stock: 18,
      rating: 4.6,
    },
    {
      id: 4,
      name: "Multivitamines Complètes",
      description:
        "Complexe vitaminique complet pour sportifs avec 13 vitamines et 11 minéraux essentiels.",
      price: 200,
      category: "supplements",
      image:
        "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      stock: 30,
      rating: 4.5,
    },
    {
      id: 5,
      name: "Gants d'Entraînement",
      description:
        "Gants de musculation premium avec renforts en cuir pour une prise optimale.",
      price: 180,
      category: "accessories",
      image:
        "https://images.unsplash.com/photo-1536922246289-88c42f957773?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      stock: 25,
      rating: 4.9,
    },
    {
      id: 6,
      name: "Shaker Sport 750ml",
      description:
        "Bouteille shaker avec compartiment pour poudre et grille anti-grumaux.",
      price: 120,
      category: "accessories",
      image:
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      stock: 40,
      rating: 4.7,
    },
  ]);

  const addToCart = (product) => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(`✅ ${product.name} ajouté au panier !\n\nPrix: ${product.price} DH`);
  };

  return (
    <>
      <style jsx>{`
        .shop-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #000000 0%, #1a1a1a 100%);
          color: #fff;
          font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
          padding: 2rem;
        }

        .shop-header {
          text-align: center;
          margin-bottom: 4rem;
        }

        .shop-header h1 {
          font-size: 3rem;
          background: linear-gradient(45deg, #ffd700, #ffa500);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 1rem;
          text-transform: uppercase;
          letter-spacing: 2px;
        }

        .shop-header p {
          color: #e0e0e0;
          font-size: 1.2rem;
          max-width: 800px;
          margin: 0 auto;
          line-height: 1.6;
        }

        .products-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 2rem;
          max-width: 1200px;
          margin: 0 auto;
        }

        .product-card {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 15px;
          overflow: hidden;
          border: 2px solid rgba(255, 215, 0, 0.2);
          transition: all 0.3s ease;
        }

        .product-card:hover {
          transform: translateY(-10px);
          border-color: #ffd700;
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.3);
        }

        .product-image {
          height: 200px;
          width: 100%;
          background-size: cover;
          background-position: center;
          position: relative;
        }

        .product-overlay {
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

        .product-badge {
          position: absolute;
          top: 15px;
          right: 15px;
          background: #ffd700;
          color: #000;
          padding: 0.3rem 1rem;
          font-size: 0.8rem;
          font-weight: 700;
          border-radius: 15px;
        }

        .product-content {
          padding: 1.5rem;
        }

        .product-name {
          color: #ffd700;
          font-size: 1.5rem;
          margin-bottom: 0.5rem;
          font-weight: 700;
        }

        .product-description {
          color: #e0e0e0;
          line-height: 1.6;
          margin-bottom: 1rem;
          font-size: 0.95rem;
          min-height: 80px;
        }

        .product-info {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
        }

        .product-price {
          font-size: 2rem;
          font-weight: 900;
          color: #ffd700;
        }

        .product-rating {
          display: flex;
          align-items: center;
          gap: 0.3rem;
        }

        .star {
          color: #ffd700;
          font-size: 1rem;
        }

        .add-to-cart-btn {
          width: 100%;
          padding: 1rem;
          background: linear-gradient(45deg, #ffd700, #ffa500);
          color: #000;
          border: none;
          border-radius: 8px;
          font-size: 1.1rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s ease;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .add-to-cart-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 20px rgba(255, 215, 0, 0.3);
        }

        .add-to-cart-btn:active {
          transform: translateY(-1px);
        }

        .shop-stats {
          text-align: center;
          margin-top: 3rem;
          padding: 2rem;
          background: rgba(255, 215, 0, 0.05);
          border-radius: 15px;
          border: 1px solid rgba(255, 215, 0, 0.2);
        }

        .stats-title {
          color: #ffd700;
          font-size: 1.5rem;
          margin-bottom: 1rem;
        }

        .stats-info {
          display: flex;
          justify-content: center;
          gap: 3rem;
          flex-wrap: wrap;
        }

        .stat-item {
          color: #e0e0e0;
          font-size: 1.1rem;
        }

        .stat-value {
          color: #ffd700;
          font-weight: 700;
          font-size: 1.3rem;
        }

        /* Responsive */
        @media (max-width: 768px) {
          .shop-container {
            padding: 1rem;
          }

          .shop-header h1 {
            font-size: 2.2rem;
          }

          .products-grid {
            grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
            gap: 1.5rem;
          }

          .product-content {
            padding: 1rem;
          }

          .product-name {
            font-size: 1.3rem;
          }

          .product-price {
            font-size: 1.8rem;
          }

          .stats-info {
            gap: 1.5rem;
          }
        }

        @media (max-width: 480px) {
          .shop-header h1 {
            font-size: 1.8rem;
          }

          .products-grid {
            grid-template-columns: 1fr;
          }

          .product-image {
            height: 180px;
          }
        }
      `}</style>

      <div className="shop-container">
        <div className="shop-header">
          <h1>Shop – Suppléments & Accessoires</h1>
          <p>
            Découvrez notre sélection de suppléments sportifs et accessoires de
            qualité pour optimiser vos performances et votre récupération.
          </p>
        </div>

        <div className="products-grid">
          {products.map((product) => (
            <div key={product.id} className="product-card">
              <div
                className="product-image"
                style={{ backgroundImage: `url(${product.image})` }}
              >
                <div className="product-overlay"></div>
                <div className="product-badge">
                  {product.category === "supplements"
                    ? "Supplément"
                    : "Accessoire"}
                </div>
              </div>

              <div className="product-content">
                <h3 className="product-name">{product.name}</h3>

                <p className="product-description">{product.description}</p>

                <div className="product-info">
                  <div className="product-price">{product.price} DH</div>
                  <div className="product-rating">
                    <span className="star">★</span>
                    <span className="star">★</span>
                    <span className="star">★</span>
                    <span className="star">★</span>
                    <span className="star">★</span>
                    <span style={{ color: "#ffd700", marginLeft: "0.5rem" }}>
                      {product.rating}
                    </span>
                  </div>
                </div>

                <button
                  className="add-to-cart-btn"
                  onClick={() => addToCart(product)}
                >
                  Ajouter au panier
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="shop-stats">
          <h3 className="stats-title">Nos Garanties</h3>
          <div className="stats-info">
            <div className="stat-item">
              <div className="stat-value">100%</div>
              <div>Produits Authentiques</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">Livraison</div>
              <div>Gratuite à partir de 500 DH</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">Satisfait</div>
              <div>ou Remboursé sous 14 jours</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Shop;
