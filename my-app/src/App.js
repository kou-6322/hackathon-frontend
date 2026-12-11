
import './App.css';
import { Header } from "./components/Header";
import {BrowserRouter, Routes, Route} from "react-router-dom";
import {useState, useEffect} from "react";
import {onAuthStateChanged } from "firebase/auth";
import {fireAuth} from "./firebase";


import {Top} from "./pages/Top";
import {Login} from "./pages/Login";
import { Search } from "./pages/Search";
import { ItemDetail } from "./pages/ItemDetail";
import { ItemNew } from "./pages/ItemNew";
import { Purchase } from "./pages/Purchase";
//import { PurchaseDone } from "./pages/PurchaseDone";
import { MyPage } from "./pages/MyPage";
import { Wishes } from "./pages/Wishes";
import { Notifications } from "./pages/Notifications";
import { RequireLogin } from "./components/RequireLogin";


function App() {
  const [user, setUser] = useState(null);
  const [Loading, setLoading] = useState(true);

  //ページ読み込むとuseeffectが発火して、onAuthStateChangedが呼ばれる。onAuthStateChanged内部のこーるバックはユーザーのログイン状態が変化したとき、とコールバック登録時に呼ばれる。unsubscribeはコールバックを消す。
  useEffect(() => {
  const unsubscribe = onAuthStateChanged(fireAuth, (firebaseUser) => {
    setUser(firebaseUser);
    setLoading(false);
  });
  return unsubscribe;
  }, []);

  return (
    <BrowserRouter>
      <Header user={user} />
      <Routes>




        <Route path="/" element={<Top />} />
        <Route path="/login" element={<Login />} />
        <Route path="/mypage" element={<RequireLogin user={user} Loading={Loading}><MyPage /></RequireLogin>} /> 
        <Route path="/items/new" element={<RequireLogin user={user} Loading={Loading}><ItemNew /></RequireLogin>} /> 
        <Route path="/items/wishes" element={<RequireLogin user={user} Loading={Loading}><Wishes /></RequireLogin>} />
        <Route path="/notifications" element={<RequireLogin user={user} Loading={Loading}><Notifications /></RequireLogin>} />
        <Route path="/items/:id" element={<ItemDetail />} />
        <Route path="/search" element={<Search />} />
        <Route path="/purchase/items/:id" element={<RequireLogin user={user} Loading={Loading}><Purchase /></RequireLogin>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
