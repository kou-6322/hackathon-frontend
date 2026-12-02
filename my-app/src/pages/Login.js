

// import './Login.css';
import {fireAuth} from "../firebase";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword} from "firebase/auth";
import {useState} from "react";

export function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isLogin, setIsLogin] = useState(true);
  const auth = fireAuth;

  const login_email_password = (e) => {
      e.preventDefault();
      signInWithEmailAndPassword(auth, email, password)
          .then((userCredential) => {
              // Signed in
              // ...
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
          .then((userCredential) => {
              // Signed in
              //const user = userCredential.user;
              // ...
          })
          .catch((error) => {
              //const errorCode = error.code;
              setErrorMessage(error.message);
              // ..
          });
  }

  if (isLogin){
    return (
    <>
      <form onSubmit={login_email_password}>
        <h3>Login</h3>
        <p>email</p>
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <p>password</p>
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button type="submit">Login</button>
        {errorMessage && <p>{errorMessage}</p>}
      </form>
      <button onClick={() => {
        setIsLogin(false)
        setErrorMessage("")
      }}>アカウント未登録の方はこちら</button>
    </>
    );
  } else {
    return (
      <>
        <form onSubmit={signup_email_password}>
          <h3>Sign Up</h3>
          <p>email</p>
          <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <p>password</p>
          <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
          <button type="submit">Sign Up</button>
        </form>
        <button onClick={() => {
          setIsLogin(true)
          setErrorMessage("")
        }}>アカウント作成済みの方はこちら</button>   
        {errorMessage && <p>{errorMessage}</p>}
      </>
    )
  }
  
}

