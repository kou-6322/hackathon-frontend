import { fireAuth } from "../firebase";
import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export const Purchase = () => {
  const { id } = useParams();
  const [errorMessage, setError] = useState("");
  const [item, setItem] = useState(null);
  const [submitting, setSubmitting] = useState(false); // 連打防止

  const navigate = useNavigate();

  useEffect(()=> {
      const fetchItemDetail = async () => {
        try {
          const res = await fetch(`${process.env.REACT_APP_API_URL}/items/${id}`);
          if (!res.ok) {
            throw new Error("Failed to fetch item detail");
          } else {
          const data = await res.json();
          setItem(data);
          }
        } catch (error) {
          setError("商品の詳細取得に失敗しました");
        } 
      }
      fetchItemDetail();
      }
      , [id]);

  const buy = async (e) => {
    e.preventDefault();
    const user = fireAuth.currentUser;
    if (submitting) return;
    setSubmitting(true);
    setError("");
    try{
      const res = await fetch(`${process.env.REACT_APP_API_URL}/items/${id}/purchase`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${await user.getIdToken()}`
        }
      });
      // 失敗の理由がわかるように、ステータスごとにメッセージを変える
      if (res.status === 400) {
        setError("自分が出品した商品は購入できません");
        setSubmitting(false);
        return;
      }
      if (res.status === 409) {
        setError("この商品はすでに売り切れました");
        setItem({ ...item, status: "sold" });
        setSubmitting(false);
        return;
      }
      if (!res.ok) {
        throw new Error("Failed to purchase item");
      }
      navigate(`/mypage`);
    } catch (error) {
      setError("商品の購入に失敗しました");
      setSubmitting(false);
    }
  }

  return (
    <div className="page page-narrow">
      <h1>購入内容の確認</h1>
      {errorMessage && <p className="error">{errorMessage}</p>}
      {item && (
        <>
          <div className="purchase-summary">
            <img src={item.image_url} alt={item.name} className="purchase-image" />
            <div>
              <p className="purchase-name">{item.name}</p>
              <p className="purchase-price">¥{item.price.toLocaleString()}</p>
            </div>
          </div>
          {item.status === "on_sale" && (
            <button className="btn btn-primary btn-block" onClick={buy} disabled={submitting}>
              {submitting ? "購入しています…" : "購入する"}
            </button>
          )}
          {item.status === "sold" && <p className="sold-badge" style={{ marginTop: 24 }}>この商品は売り切れです</p>}
          {item.status === "deleted" && <p className="sold-badge" style={{ marginTop: 24 }}>この商品は削除されました</p>}
        </>
      )}
    </div>
  );
}