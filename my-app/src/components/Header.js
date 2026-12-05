import { Link } from "react-router-dom";
import "./Header.css";

export const Header = ({ user }) => {
  return (
    <header className="header">
      <div className="header-inner">
        <Link to="/" className="header-logo">フリマ</Link>
        <nav className="header-nav">
          {user ? (
            <>
              <Link to="/items/new" className="header-button">出品する</Link>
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