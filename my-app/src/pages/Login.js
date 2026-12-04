

// import './Login.css';
import {fireAuth} from "../firebase";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword} from "firebase/auth";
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
      }}>signup</button>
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
          <p>name</p>
          <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />
          <button type="submit">Sign Up</button>
        </form>
        <button onClick={() => {
          setIsLogin(true)
          setErrorMessage("")
        }}>login</button>   
        {errorMessage && <p>{errorMessage}</p>}
      </>
    )
  }
  
}

