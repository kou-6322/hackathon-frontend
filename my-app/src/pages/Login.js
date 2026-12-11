
import './Login.css';
import {fireAuth} from "../firebase";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, sendEmailVerification} from "firebase/auth";
import {useState} from "react";
import { useNavigate } from "react-router-dom";

export function Login () {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();
  const auth = fireAuth;

  const login_email_password = (e) => {
      e.preventDefault();
      signInWithEmailAndPassword(auth, email, password)
          .then( async (userCredential) => {
              // Signed in
              // ...
            const token = await userCredential.user.getIdToken()
            const res = await fetch(`${process.env.REACT_APP_API_URL}/users/me`, {
              method: 'POST',
              headers: {
                "Authorization": "Bearer " + token
              },
            })
            if(!res.ok){
              setErrorMessage("Failed to fetch user data");
            } else{
              navigate("/mypage");
            }
          })
          .catch((error) => {
              //const errorCode = error.code;
              setErrorMessage(error.message);
              // ..
          });
  };

  const signup_email_password = (e) => {
      e.preventDefault();
      createUserWithEmailAndPassword(auth, email, password)
        .then( async (userCredential) => {
              // Signed in
              //const user = userCredential.user;
              // ...
          // 確認メールを送る。確認が済んだアドレスにだけ、ほしいものの通知メールが届く
          sendEmailVerification(userCredential.user).catch((err) => console.error("確認メールの送信に失敗:", err));
          const token = await userCredential.user.getIdToken()
          const res = await fetch(`${process.env.REACT_APP_API_URL}/users/me`, {
            method: 'POST',
            headers: {
              "Content-Type": "application/json",
              "Authorization": "Bearer " + token
            },
            body: JSON.stringify({name: name})
          })
          if(!res.ok){
            setErrorMessage("Failed to fetch user data");
          } else {
              navigate("/mypage");
            }
        })
        .catch((error) => {
              //const errorCode = error.code;
              setErrorMessage(error.message);
              // ..
        });
  }

    if (isLogin) {
    return (
      <div className="page page-narrow login-page">
        <h1 className="login-title">ログイン</h1>
        <form className="form" onSubmit={login_email_password}>
          <p>メールアドレス</p>
          <input type="email" placeholder="example@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
          <p>パスワード</p>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          <button type="submit" className="btn btn-primary btn-block">ログイン</button>
          {errorMessage && <p className="error">{errorMessage}</p>}
        </form>
        <button type="button" className="text-link" onClick={() => { setIsLogin(false); setErrorMessage(""); }}>
          アカウントをお持ちでない方はこちら（新規登録）
        </button>
      </div>
    );
  } else {
    return (
      <div className="page page-narrow login-page">
        <h1 className="login-title">新規登録</h1>
        <form className="form" onSubmit={signup_email_password}>
          <p>ニックネーム</p>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
          <p>メールアドレス</p>
          <input type="email" placeholder="example@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
          <p>パスワード（6文字以上）</p>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          <button type="submit" className="btn btn-primary btn-block">登録する</button>
          {errorMessage && <p className="error">{errorMessage}</p>}
        </form>
        <button type="button" className="text-link" onClick={() => { setIsLogin(true); setErrorMessage(""); }}>
          すでにアカウントをお持ちの方はこちら（ログイン）
        </button>
      </div>
    );
  }
  
}

