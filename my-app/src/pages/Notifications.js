import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fireAuth } from "../firebase";
import "./Notifications.css";

const formatDate = (s) =>
  new Date(s.endsWith("Z") ? s : `${s}Z`).toLocaleString("ja-JP", {
    month: "numeric",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

export const Notifications = () => {
  const [notifications, setNotifications] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const fetchNotifications = async () => {
      const user = fireAuth.currentUser;
      try {
        const res = await fetch(`${process.env.REACT_APP_API_URL}/users/me/notifications`, {
          headers: {
            Authorization: `Bearer ${await user.getIdToken()}`,
          },
        });
        if (!res.ok) {
          throw new Error("Failed to fetch notifications");
        }
        setNotifications(await res.json());
      } catch (error) {
        console.error("Error fetching notifications:", error);
        setErrorMessage("通知の取得に失敗しました");
      }
    };
    fetchNotifications();
  }, []);

  return (
    <div className="page">
      <h1>通知</h1>
      <p className="notice-lead">登録したほしいものに合う商品が出品されると、ここにお知らせが届きます。</p>

      {errorMessage && <p className="error">{errorMessage}</p>}
      {notifications === null && !errorMessage && <p className="empty">読み込み中…</p>}
      {notifications && notifications.length === 0 && (
        <p className="empty">
          まだ通知はありません。<Link to="/items/wishes">ほしいものを登録する</Link>
        </p>
      )}

      {notifications && notifications.length > 0 && (
        <ul className="notice-list">
          {notifications.map((n) => (
            <li key={n.id}>
              <Link to={`/items/${n.item_id}`} className={`notice-card${n.is_read ? "" : " notice-unread"}`}>
                <div className="notice-head">
                  <span className="notice-item">{n.item_name}</span>
                  <span className="notice-date">{formatDate(n.created_at)}</span>
                </div>
                <p className="notice-reason">{n.reason}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
