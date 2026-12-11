import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import "./Top.css";

export const Search = () => {
  const [searchParams] = useSearchParams();
  const q = searchParams.get("q") || "";
  const [items, setItems] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (!q.trim()) {
      setItems([]);
      return;
    }
    const fetchResults = async () => {
      setItems(null);
      setErrorMessage("");
      try {
        const res = await fetch(`${process.env.REACT_APP_API_URL}/items/search`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ content: q }),
        });
        if (!res.ok) {
          throw new Error("search failed");
        }
        setItems(await res.json());
      } catch (error) {
        setErrorMessage("検索に失敗しました");
        setItems([]);
      }
    };
    fetchResults();
  }, [q]);

  return (
    <div className="page page-wide">
      <h1>「{q}」の検索結果</h1>
      {errorMessage && <p className="error">{errorMessage}</p>}
      {items === null && <p className="empty">検索中…</p>}
      {items && items.length === 0 && !errorMessage && <p className="empty">見つかりませんでした</p>}
      {items && items.length > 0 && (
        <div className="item-grid">
          {items.map((item) => (
            <Link to={`/items/${item.id}`} key={item.id} className="item-card-link">
              <div className="item-card">
                <img src={item.image_url} alt={item.name} className="item-card-image" />
                <div className="item-card-body">
                  <p className="item-card-name">{item.name}</p>
                  <p className="item-card-price">¥{item.price.toLocaleString()}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};