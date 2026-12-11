
import { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import "./Top.css";
import cat_parent from "../data/category_parents.json"
import cat_ja from "../data/categories_ja.json"
import { onAuthStateChanged } from "firebase/auth";
import { fireAuth } from "../firebase";

// カテゴリを 大 | 中 | 小 の順に並べる（途中のカテゴリでも undefined を出さない）
const categoryPath = (id) => {
  const names = [];
  let cur = id;
  while (cur != null && cat_ja[cur] !== undefined) {
    names.unshift(cat_ja[cur]);
    cur = cat_parent[cur];
  }
  return names.join(" | ");
};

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
  const [similar, setSimilar] = useState(null);
  const [myUserId, setMyUserId] = useState(null); // ログイン中のユーザーの DB 上の id（自分の商品か判定する）

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(fireAuth, async (firebaseUser) => {
      if (!firebaseUser) {
        setMyUserId(null);
        return;
      }
      try {
        const res = await fetch(`${process.env.REACT_APP_API_URL}/users/me`, {
          headers: { Authorization: `Bearer ${await firebaseUser.getIdToken()}` },
        });
        if (res.ok) {
          setMyUserId((await res.json()).id);
        }
      } catch (error) {
        console.log("ユーザー情報の取得に失敗");
      }
    });
    return unsubscribe;
  }, []);

  const isMine = item && myUserId !== null && item.seller_id === myUserId;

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

    const fetchSimilar = async () => {
      try{
        const res = await fetch(`${process.env.REACT_APP_API_URL}/items/${id}/similar`);
        if (!res.ok) {
          throw new Error("Failed to fetch item detail");
        }
        setSimilar(await res.json());
      } catch (error) {
        console.log("similarに失敗");
      }
    }

    fetchItemDetail();
    fetchSimilar();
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

            {/* {item.status === "on_sale" && ( */}
            {item.status === "on_sale" && !isMine && (
              <button className="btn btn-primary btn-block" onClick={() => navigate(`/purchase/items/${id}`)}>
                購入手続きへ
              </button>
            )}
            {item.status === "on_sale" && isMine && <p className="sold-badge">あなたが出品した商品です</p>}
            {item.status === "sold" && <p className="sold-badge">売り切れました</p>}
            {item.status === "deleted" && <p className="sold-badge">この商品は削除されました</p>}

            <h2>商品の説明</h2>
            <p className="detail-description">{item.description}</p>

            <h2>商品の情報</h2>
            <dl className="detail-table">
              <dt>カテゴリ</dt>
              {/* <dd>{item && `${cat_ja[cat_parent[cat_parent[item.category_id]]]} | ${cat_ja[cat_parent[item.category_id]]} | ${cat_ja[item.category_id]}`}</dd> */}
              <dd>{categoryPath(item.category_id)}</dd>
              <dt>商品の状態</dt>
              <dd>{CONDITION_LABELS[item.condition]}</dd>
            </dl>
          </div>
        </div>
      )}

      {similar && similar.length > 0 && (
        <section className="similar-section">
          <h2>この商品を見た方へおすすめ</h2>
          <div className="item-grid">
            {similar.map((s) => (
              <Link to={`/items/${s.id}`} key={s.id} className="item-card-link">
                <div className="item-card">
                  <img src={s.image_url} alt={s.name} className="item-card-image" />
                  <div className="item-card-body">
                    <p className="item-card-name">{s.name}</p>
                    <p className="item-card-price">¥{s.price.toLocaleString()}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};