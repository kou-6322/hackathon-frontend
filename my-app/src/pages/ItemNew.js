import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { fireAuth } from "../firebase";
import categories_ja from "../data/categories_ja.json";
import category_structure from "../data/category_structure.json";
import "./ItemNew.css"

export const ItemNew = () => {
  const cat_struct = category_structure;
  const cat_name = categories_ja; 
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState(0);
  const [category, setCategory] = useState("");
  const [imageurl, setImageurl] = useState("");
  const [condition, setCondition] = useState("new");
  const [errorMessage, setErrorMessage] = useState("");
  const [error_ex, setError_ex] = useState("");
  const navigate = useNavigate();
  const auth = fireAuth;
  const [low, setLow] = useState(null);
  const [high, setHigh] = useState(null);

  const [level, setLevel] = useState(0);
  const [path, setPath] = useState([]);
  const [cats_ids, setCats] = useState(Object.keys(cat_struct));

  const list_up = (parent) => {
    if (level === 0) {
      setCats(Object.keys(cat_struct[parent]));
      setPath([parent]);
      setLevel(1);
    } else if (level === 1) {
      setCats(cat_struct[path[0]][parent]);
      setPath([...path, parent]);
      setLevel(2);
    } else {
      setCategory(parent);
    }
  };

  const expect = async () => {
    const user = fireAuth.currentUser;
    try {
      const res = await fetch(`${process.env.REACT_APP_API_URL}/items/predict-price`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${await user.getIdToken()}`,
        },
        body: JSON.stringify({
          name: name,
          category_id: Number(category),
          condition: condition,
        }),
      });
      if (!res.ok) {
        setError_ex("価格予想に失敗しました");
        return;
      }
      const p = await res.json();
      setLow(p.low_jpy);
      setHigh(p.high_jpy);
      setError_ex("");
    } catch (error) {
      setError_ex("価格予想に失敗しました");
    }
  };

  const submitItem = async (e) => {
    e.preventDefault();
    const user = auth.currentUser;
    try {
      const res = await fetch(`${process.env.REACT_APP_API_URL}/items`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${await user.getIdToken()}`,
        },
        body: JSON.stringify({
          name: name,
          description: description,
          price: price,
          category_id: Number(category),
          image_url: imageurl,
          condition: condition,
        }),
      });
      if (!res.ok) {
        setErrorMessage("出品に失敗しました");
      } else {
        navigate("/mypage");
      }
    } catch (error) {
      setErrorMessage("出品に失敗しました");
    }
  };

  return (
    <div className="page">
      <h1>出品する</h1>
      <form className="form" onSubmit={submitItem}>
        <p>商品名</p>
        <input type="text" onChange={(e) => setName(e.target.value)} value={name} />

        <p>商品の説明</p>
        <textarea onChange={(e) => setDescription(e.target.value)} value={description} />

        <p>カテゴリ</p>
          <div className="cat-picker">
            {path.length > 0 && (
              <div className="cat-breadcrumb">
                {path.map((id) => <span key={id}>{cat_name[id]}</span>)}
                {category && <span className="cat-current">{cat_name[category]}</span>}
              </div>
            )}

            {!category && (
              <div className="cat-list">
                {cats_ids.map((cat_id) => (
                  <button type="button" key={cat_id} className="cat-item" onClick={() => list_up(cat_id)}>
                    {cat_name[cat_id]}
                  </button>
                ))}
              </div>
             )}

            {path.length > 0 && (
              <button
                type="button"
                className="cat-reset"
                onClick={() => { setPath([]); setCategory(""); setLevel(0); setCats(Object.keys(cat_struct)); }}
              >
                選び直す
              </button>
            )}
    </div>

        <p>画像の URL</p>
        <input type="text" onChange={(e) => setImageurl(e.target.value)} value={imageurl} />

        <p>商品の状態</p>
        <div className="radio-group">
          <label><input type="radio" name="condition" value="new" onChange={(e) => setCondition(e.target.value)} checked={condition === "new"} /> 新品、未使用</label>
          <label><input type="radio" name="condition" value="like_new" onChange={(e) => setCondition(e.target.value)} checked={condition === "like_new"} /> 未使用に近い</label>
          <label><input type="radio" name="condition" value="good" onChange={(e) => setCondition(e.target.value)} checked={condition === "good"} /> 目立った傷や汚れなし</label>
          <label><input type="radio" name="condition" value="fair" onChange={(e) => setCondition(e.target.value)} checked={condition === "fair"} /> やや傷や汚れあり</label>
          <label><input type="radio" name="condition" value="poor" onChange={(e) => setCondition(e.target.value)} checked={condition === "poor"} /> 傷や汚れあり</label>
        </div>

        <p>価格（円）</p>
        <input type="number" onChange={(e) => setPrice(Number(e.target.value))} value={price} />
        <button type="button" className="btn btn-secondary" style={{ marginTop: 12 }} onClick={expect}>
          AI で価格の目安を見る
        </button>
        {low && (
          <p style={{ fontWeight: 700 }}>
            価格の目安：¥{low.toLocaleString()} 〜 ¥{high.toLocaleString()}
          </p>
        )}
        {error_ex && <p className="error">{error_ex}</p>}

        <button type="submit" className="btn btn-primary btn-block">出品する</button>
        {errorMessage && <p className="error">{errorMessage}</p>}
      </form>
    </div>
  );
};