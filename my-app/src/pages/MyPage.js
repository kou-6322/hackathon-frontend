import { fireAuth } from "../firebase";

export const MyPage = () => {
  return(
    <>
    <button onClick={() => {
      fireAuth.signOut();
    }}>ログアウト</button>
    <div>My Page</div>
    </>
  );
}