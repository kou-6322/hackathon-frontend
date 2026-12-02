import logo from './logo.svg';
import './App.css';
import {BrowserRouter, Routes, Route} from "react-router-dom";
import {useEffect, useState} from "react";
import {fireAuth} from "./firebase";
//import {Top} from "./pages/Top";
import {Login} from "./pages/Login";
//import { Search } from "./pages/Search";
//import { ItemDetail } from "./pages/ItemDetail";
//import { ItemNew } from "./pages/ItemNew";
//import { Purchase } from "./pages/Purchase";
//import { PurchaseDone } from "./pages/PurchaseDone";
//import { MyPage } from "./pages/MyPage";
////import { Wishes } from "./pages/Wishes";
//import { RequireLogin } from "./components/RequireLogin";


function App() {
  
  return (
    <BrowserRouter>
      <Routes>
        
        <Route path="/login" element={<Login />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
