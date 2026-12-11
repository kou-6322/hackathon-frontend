import { Link, useNavigate } from "react-router-dom";
import "./Header.css";
import { useState } from "react";

export const Header = ({ user }) => {
  const [content, setContent] = useState("");
  const navigate = useNavigate();

  const search = (e) => {
    e.preventDefault();
    if (!content.trim()) return;
    navigate(`/search?q=${encodeURIComponent(content)}`);
  };

  return (
    <header className="header">
      <div className="header-inner">
        <Link to="/" className="header-logo">フリマ</Link>
        <form className="header-search" onSubmit={search}>
          <input
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="商品を検索"
          />
          <button type="submit">検索</button>
        </form>
        <nav className="header-nav">
          {user ? (
            <>
              <Link to="/items/new" className="header-button">出品する</Link>
              <Link to="/items/wishes" className="header-link">ほしいもの登録</Link>
              <Link to="/notifications" className="header-link">通知</Link>
              <Link to="/mypage" className="header-link">マイページ</Link>
            </>
          ) : (
            <Link to="/login" className="header-link">ログイン</Link>
          )}
        </nav>
      </div>
    </header>
  );
};