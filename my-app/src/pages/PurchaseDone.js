import { Link } from "react-router-dom";

export const PurchaseDone = () => {
  return (
    <div className="page page-narrow done">
      <h1>購入が完了しました</h1>
      <p>ご購入ありがとうございます。</p>
      <Link to="/" className="btn btn-primary">トップに戻る</Link>
      <Link to="/mypage" className="btn btn-secondary">購入した商品を見る</Link>
    </div>
  );
};