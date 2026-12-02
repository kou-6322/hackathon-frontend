import logo from './logo.svg';
import './App.css';
import {BrowserRouter, Routes, Route} from "react-router-dom";
import {useEffect, useState} from "react";
import {fireAuth} from "./firebase";
import {Top} from "./pages/Top";
import {Login} from "./pages/Login";
import { Search } from "./pages/Search";
import { ItemDetail } from "./pages/ItemDetail";
import { ItemNew } from "./pages/ItemNew";
import { Purchase } from "./pages/Purchase";
import { PurchaseDone } from "./pages/PurchaseDone";
import { MyPage } from "./pages/MyPage";
import { Wishes } from "./pages/Wishes";
import { RequireLogin } from "./components/RequireLogin";


function App() {
  
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Top />} />
        <Route path="/login" element={<Login />} />
        <Route path="/search" element={<Search />} />
        <Route path="/item/:id" element={<ItemDetail />} />
        <Route path="/item/new" element={<RequireLogin><ItemNew /></RequireLogin>} />
        <Route path="/purchase/:id" element={<RequireLogin><Purchase /></RequireLogin>} />
        <Route path="/purchase/done" element={<RequireLogin><PurchaseDone /></RequireLogin>} />
        <Route path="/mypage" element={<RequireLogin><MyPage /></RequireLogin>} />
        <Route path="/wishes" element={<RequireLogin><Wishes /></RequireLogin>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
