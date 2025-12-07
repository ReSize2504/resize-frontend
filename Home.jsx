import React, { useEffect, useState } from "react";
import { supabase } from "../supabase";
import "./Home.css";

export default function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    async function loadProducts() {
      const { data, error } = await supabase
        .from("listings")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Erreur Supabase :", error);
      } else {
        console.log("Produits chargés :", data);
        setProducts(data);
      }
    }

    loadProducts();
  }, []);

  return (
    <div className="home-container">

      {/* Bannière */}
      <div className="sell-box">
        <h2>מוכן לרוקן את הארון שלך?</h2>
        <p>גלה זה איך עובד</p>
        <button>התחל למכור</button>
      </div>

      {/* TITRE */}
      <h2 className="latest-title">פריטים אחרונים</h2>

      {/* LISTE DES PRODUITS */}
      <div className="products-grid">
        {products.length === 0 ? (
          <p className="no-products">אין פריטים להציג כרגע.</p>
        ) : (
          products.map((item) => (
            <div className="product-card" key={item.id}>
              <img src={item.photo_url} alt={item.title} />

              <div className="product-info">
                <h3>{item.title}</h3>
                <p className="price">{item.price} ₪</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
