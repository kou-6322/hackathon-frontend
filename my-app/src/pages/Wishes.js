import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { fireAuth } from "../firebase";
import categories_ja from "../data/categories_ja.json";
import category_structure from "../data/category_structure.json";
import "./ItemNew.css"

export const Wishes = () => {
  const cat_struct = category_structure;
  const cat_name = categories_ja; 
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");

  const [price, setPrice] = useState("");
  const [condition, setCondition] = useState("");

  const [errorMessage, setErrorMessage] = useState("");
  const [submitting, setSubmitting] = useState(false); // 連打で二重に登録されないようにする
  const navigate = useNavigate();
  const auth = fireAuth;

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

  const submitItem = async (e) => {
    e.preventDefault();
    const user = auth.currentUser;
    if (submitting) return;
    setErrorMessage("");
    setSubmitting(true);
    try {
      // メール認証の直後でも「認証済み」が反映されるように、ユーザー情報とトークンを取り直す
      await user.reload();
      const token = await user.getIdToken(true);
      const res = await fetch(`${process.env.REACT_APP_API_URL}/items/wishes`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          // Authorization: `Bearer ${await user.getIdToken()}`,
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          description: description,
          max_price: price === "" ? null : Number(price),
          category_id: category === "" ? null : Number(category),
          condition: condition === "" ? null : condition,
        }),
      });
      if (!res.ok) {
        // setErrorMessage("登録に失敗しました");
        setErrorMessage(res.status === 422 ? "入力内容を確認してください（予算は1円以上）" : "登録に失敗しました");
        setSubmitting(false);
      } else {
        navigate("/mypage");
      }
    } catch (error) {
      setErrorMessage("登録に失敗しました");
      setSubmitting(false);
    }
  };

  return (
    <div className="page">
      {/* <h1>登録する</h1> */}
      <h1>ほしいもの登録</h1>
      <form className="form" onSubmit={submitItem}>


        <p>欲しいものの説明</p>
        <textarea onChange={(e) => setDescription(e.target.value)} value={description} required />

        <p>カテゴリ（任意）</p>
          <div className="cat-picker">
            {path.length > 0 && (
              <div className="cat-breadcrumb">
                {path.map((id) => <span key={id}>{cat_name[id]}</span>)}
                {/* {category && <span className="cat-current">{cat_name[category]}</span>} */}
                {category && category !== path[path.length - 1] && <span className="cat-current">{cat_name[category]}</span>}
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

            {/* 「家電全般」のように、途中のカテゴリでも決められるようにする（backend は親カテゴリでの絞り込みに対応済み） */}
            {path.length > 0 && !category && (
              <button type="button" className="cat-reset" onClick={() => setCategory(path[path.length - 1])}>
                「{cat_name[path[path.length - 1]]}」全体で決定
              </button>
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

        <p>商品の状態</p>
        <div className="radio-group">
          <label><input type="radio" name="condition" value="" onChange={(e) => setCondition(e.target.value)} checked={condition === ""} /> 指定なし</label>
          <label><input type="radio" name="condition" value="new" onChange={(e) => setCondition(e.target.value)} checked={condition === "new"} /> 新品、未使用</label>
          <label><input type="radio" name="condition" value="like_new" onChange={(e) => setCondition(e.target.value)} checked={condition === "like_new"} /> 未使用に近い</label>
          <label><input type="radio" name="condition" value="good" onChange={(e) => setCondition(e.target.value)} checked={condition === "good"} /> 目立った傷や汚れなし</label>
          <label><input type="radio" name="condition" value="fair" onChange={(e) => setCondition(e.target.value)} checked={condition === "fair"} /> やや傷や汚れあり</label>
          <label><input type="radio" name="condition" value="poor" onChange={(e) => setCondition(e.target.value)} checked={condition === "poor"} /> 傷や汚れあり</label>
        </div>

        <p>予算の上限（円・任意）</p>
        {/* Number() にすると、欄を空にしたとき 0 円になってしまうので文字列のまま持つ */}
        {/* <input type="number" onChange={(e) => setPrice(Number(e.target.value))} value={price} /> */}
        <input type="number" min={1} onChange={(e) => setPrice(e.target.value)} value={price} />

        <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
          {submitting ? "登録しています…" : "登録する"}
        </button>
        {errorMessage && <p className="error">{errorMessage}</p>}
      </form>
    </div>
  );
};