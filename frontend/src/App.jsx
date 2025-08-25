import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import Authorization from './components/Authorization'
import Front from './components/Front'
import ProtectedData from './components/ProtectedData'
import {BrowserRouter as Router,Routes,Route} from "react-router-dom";
import CategoryRes from './components/CategoryRes'
import AdminDashboard from './components/AdminDashboard';
import FoodPage from './components/FoodPage';
import ViewFood from './components/ViewFood';
import RestaurantPage from './components/RestaurantPage';
import ViewRestaurant from './components/ViewRestaurant';
import UserViewFood from './components/UserViewFood';
import OrderFood from './components/OrderFood';


function App() {
  const [token,setToken]=useState(null)

  const restaurants = [
    { name: "jamalis", img: "/jamalis.jpg", rating: "⭐ 4.5" },
    { name: "Al - Razi", img: "/alrazi.jpg", rating: "⭐ 4.2" },
    { name: "Dongtos", img: "/dongtos.jpg", rating: "⭐ 4.8" },
  ];

  return (
    <>
    <Router>
      <Routes>
        <Route path="/" element={<Front/> }/>
        <Route path="/category/:name" element={<ViewFood/>}/>
        <Route path="/restaurant/:id" element={<CategoryRes restaurants={restaurants} />} />
        <Route path="/authorization" element={!token ? <Authorization setToken={setToken}/>:<ProtectedData token={token}/>} />
        <Route path="/AdminDashboard" element={<AdminDashboard/>}/>
        <Route path="/Foodpage" element={<FoodPage/>}/>
        <Route path="/ViewFood" element={<ViewFood/>}/>
        <Route path="/RestaurantPage" element={<RestaurantPage/>}/>
        <Route path="/ViewRestaurant" element={<ViewRestaurant/>}/>
        <Route path="/UserViewFood" element={<UserViewFood/>}/>
        <Route path="/OrderFood" element={<OrderFood/>}/>
       
      </Routes>
    </Router>
    </>
  )
}

export default App
