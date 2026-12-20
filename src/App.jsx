import React from "react";
import { Route, Routes } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import Home from "./pages/Home/Home";
import Cart from "./pages/Home/Cart/Cart";
import CheckOut from "./pages/CheckOut/CheckOut";
import ViewDetails from "./components/FeaturedProduct/ViewDetails";

const App = () => {
  return (
    <div>
      <Navbar></Navbar>
      <Routes>
        <Route path="/" element={<Home></Home>}></Route>
        <Route
          path="/viewdetails/:id"
          element={<ViewDetails></ViewDetails>}
        ></Route>
        <Route path="/cart" element={<Cart></Cart>}></Route>
        <Route path="/checkout" element={<CheckOut></CheckOut>}></Route>
      </Routes>
      <Footer></Footer>
    </div>
  );
};

export default App;
