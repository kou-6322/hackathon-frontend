import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

const CONDITION_LABELS = {
  new: "新品、未使用",
  like_new: "未使用に近い",
  good: "目立った傷や汚れなし",
  fair: "やや傷や汚れあり",
  poor: "傷や汚れあり",
};

export const ItemDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [errorMessage, setError] = useState("");
  const [item, setItem] = useState(null);

  useEffect(() => {
    const fetchItemDetail = async () => {
      try {
        const res = await fetch(`${process.env.REACT_APP_API_URL}/items/${id}`);
        if (!res.ok) {
          throw new Error("Failed to fetch item detail");
        }
        setItem(await res.json());
      } catch (error) {
        setError("商品の詳細取得に失敗しました");
      }
    };
    fetchItemDetail();
  }, [id]);

  return (
    <div className="page page-wide">
      {errorMessage && <p className="error">{errorMessage}</p>}
      {item && (
        <div className="detail">
          <img src={item.image_url} alt={item.name} className="detail-image" />
          <div>
            <h1 className="detail-name">{item.name}</h1>
            <p className="detail-price">¥{item.price.toLocaleString()}</p>

            {item.status === "on_sale" && (
              <button className="btn btn-primary btn-block" onClick={() => navigate(`/purchase/items/${id}`)}>
                購入手続きへ
              </button>
            )}
            {item.status === "sold" && <p className="sold-badge">売り切れました</p>}
            {item.status === "deleted" && <p className="sold-badge">この商品は削除されました</p>}

            <h2>商品の説明</h2>
            <p className="detail-description">{item.description}</p>

            <h2>商品の情報</h2>
            <dl className="detail-table">
              <dt>カテゴリ</dt>
              <dd>{item.category_id}</dd>
              <dt>商品の状態</dt>
              <dd>{CONDITION_LABELS[item.condition]}</dd>
            </dl>
          </div>
        </div>
      )}
    </div>
  );
};