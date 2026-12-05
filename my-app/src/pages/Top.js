import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Top.css";

export const Top = () => {
  const [error, setError] = useState("");
  const [items, setItems] = useState(null);

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const res = await fetch(`${process.env.REACT_APP_API_URL}/items`);
        if (!res.ok) {
          throw new Error("Failed to fetch items");
        }
        const data = await res.json();
        setItems(data);
      } catch (error) {
        console.error("Error fetching items:", error);
        setError("商品の取得に失敗しました");
      }
    };

    fetchItems();
  }, []);

  return (
    <div className="top">


      {error && <p className="top-error">{error}</p>}

      {items && (
        <div className="item-grid">
          {items.map((item) => (
            <Link to={`/items/${item.id}`} key={item.id} className="item-card-link">
              <div className="item-card">
                <img src={item.image_url} alt={item.name} className="item-card-image" />
                <div className="item-card-body">
                  <p className="item-card-name">{item.name}</p>
                  <p className="item-card-price">{item.price.toLocaleString()}円</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};