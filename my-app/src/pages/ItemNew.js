import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { fireAuth } from "../firebase";

export const ItemNew = () => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState(0);
  const [category, setCategory] = useState("");
  const [imageurl, setImageurl] = useState("");
  const [condition, setCondition] = useState("new");
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();
  const auth = fireAuth;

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
      setErrorMessage("Failed to submit item");
    } else {
      navigate("/mypage");
    }
  } catch (error) {
    setErrorMessage("Failed to submit item");
  }
};

  return(
    <form onSubmit={submitItem}>
      <p>name</p><input type="text" onChange={(e) => setName(e.target.value)} value={name} />
      <p>description</p><input type="text" onChange={(e) => setDescription(e.target.value)} value={description} />
      <p>price（円）</p><input type="number" onChange={(e) => setPrice(Number(e.target.value))} value={price} />
      <p>category</p><input type="text" onChange={(e) => setCategory(e.target.value)} value={category} />
      <p>image</p><input type="text" onChange={(e) => setImageurl(e.target.value)} value={imageurl} />
      <p>condition</p>
      <label><input type="radio" name="condition" value="new" onChange={(e) => setCondition(e.target.value)} checked={condition === "new"} /> New</label>
      <label><input type="radio" name="condition" value="like_new" onChange={(e) => setCondition(e.target.value)} checked={condition === "like_new"} /> Like new</label>
      <label><input type="radio" name="condition" value="good" onChange={(e) => setCondition(e.target.value)} checked={condition === "good"} /> Good</label>
      <label><input type="radio" name="condition" value="fair" onChange={(e) => setCondition(e.target.value)} checked={condition === "fair"} /> Fair</label>
      <label><input type="radio" name="condition" value="poor" onChange={(e) => setCondition(e.target.value)} checked={condition === "poor"} /> Poor</label>
      <button type="submit">submit</button>
      {errorMessage && <p>{errorMessage}</p>}
    </form>
  )
};