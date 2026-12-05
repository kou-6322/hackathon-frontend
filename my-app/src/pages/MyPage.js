import { fireAuth } from "../firebase";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Top.css";


export const MyPage = () => {
  const [myitem, setMyitem] = useState(null);
  const [mypurchase, setMypurchase] = useState(null);
  const [errorMessage1, setError1] = useState("");
  const [errorMessage2, setError2] = useState("");
  
  useEffect(() => {
    const fetchGetmyItem = async () => {
      const user = fireAuth.currentUser;
      try {
        const res = await fetch(`${process.env.REACT_APP_API_URL}/users/me/items`,{
        method: "GET",
        headers: {
          Authorization: `Bearer ${await user.getIdToken()}`
        }
      });
      if (!res.ok){
          throw new Error("Failed to fetch items");
        }
        setMyitem( await res.json());
      } catch(error){
        console.error("Error fetching items:", error);
        setError1("出品履歴の取得に失敗しました");
      }
    }

    const fetchGetmyPurchase = async () => {
      const user = fireAuth.currentUser;
      try{
        const res = await fetch(`${process.env.REACT_APP_API_URL}/users/me/purchases`,{
        method: "GET",
        headers: {
          Authorization: `Bearer ${await user.getIdToken()}`
        }
      });
      if (!res.ok){
        throw new Error ("Failed to fetch purchases")
      }
      setMypurchase(await res.json());
      } catch (error) {
        console.error("Error fetching purchases:", error);
        setError2("購入履歴の取得に失敗しました");
      }
    }
    fetchGetmyItem();
    fetchGetmyPurchase();
  },[]);

  const renderItems = (items) =>
    items.length === 0 ? (
      <p className="empty">まだありません</p>
    ) : (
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
    );

  return (
    <div className="page page-wide">
      <h1>マイページ</h1>

      <section className="mypage-section">
        <h2>出品した商品</h2>
        {errorMessage1 && <p className="error">{errorMessage1}</p>}
        {myitem && renderItems(myitem)}
      </section>

      <section className="mypage-section">
        <h2>購入した商品</h2>
        {errorMessage2 && <p className="error">{errorMessage2}</p>}
        {mypurchase && renderItems(mypurchase)}
      </section>

      <button className="btn btn-secondary" style={{ marginTop: 40 }} onClick={() => fireAuth.signOut()}>
        ログアウト
      </button>
    </div>
  );
}