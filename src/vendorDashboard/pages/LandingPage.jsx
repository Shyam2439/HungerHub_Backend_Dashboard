import React, { useState, useEffect } from 'react';
import NavBar from '../components/NavBar';
import SideBar from '../components/SideBar';
import Login from '../components/forms/Login';
import Register from '../components/forms/Register';
import AddFirm from '../components/forms/AddFirm';
import AddProduct from '../components/forms/AddProduct';
import Welcome from '../components/Welcome';
import AllProducts from '../components/AllProducts';
import Dashboard from '../components/DashBoard';

const LandingPage = () => {
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [showFirm, setShowFirm] = useState(false);
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);
  const [showAllProducts, setShowAllProducts] = useState(false);
  const [showLogout, setShowLogout] = useState(false);
  const [firmName, setFirmName] = useState(localStorage.getItem('firmName'));
  const [dashboard, setDashboard] = useState(false);

  // Check if user is logged in
  useEffect(() => {
    const loginToken = localStorage.getItem("loginToken");
    if (loginToken) {
      setShowLogout(true);
    }
  }, []);

  // Sync firmName state with localStorage changes
  useEffect(() => {
    const firm = localStorage.getItem('firmName');
    if (firm) {
      setFirmName(firm);
    }
  }, [showWelcome, showFirm, dashboard]);

  const logOutHandler = () => {
    localStorage.removeItem("loginToken");
    localStorage.removeItem("firmId");
    localStorage.removeItem("firmName");
    setShowLogout(false);
    setFirmName(null);
    setShowLogin(false);
    setShowRegister(false);
    setShowFirm(false);
    setShowAddProduct(false);
    setShowWelcome(false);
    setShowAllProducts(false);
    setDashboard(false);
  };

  const showLoginHandler = () => {
    setShowLogin(true);
    setShowRegister(false);
    setShowFirm(false);
    setShowAddProduct(false);
    setShowWelcome(false);
    setShowAllProducts(false);
    setDashboard(false);
  };

  const showRegisterHandler = () => {
    setShowRegister(true);
    setShowLogin(false);
    setShowFirm(false);
    setShowAddProduct(false);
    setShowWelcome(false);
    setShowAllProducts(false);
    setDashboard(false);
  };

  const showFirmHandler = () => {
    if (showLogout) {
      setShowFirm(true);
      setShowLogin(false);
      setShowRegister(false);
      setShowAddProduct(false);
      setShowWelcome(false);
      setShowAllProducts(false);
      setDashboard(false);
    } else {
      alert("Please login to add a firm");
      setShowLogin(true);
    }
  };

  const showAddProductHandler = () => {
    if (showLogout) {
      setShowAddProduct(true);
      setShowLogin(false);
      setShowRegister(false);
      setShowFirm(false);
      setShowWelcome(false);
      setShowAllProducts(false);
      setDashboard(false);
    } else {
      alert("Please login to add a product");
      setShowLogin(true);
    }
  };

  const showWelcomeHandler = () => {
    setShowWelcome(true);
    setShowLogin(false);
    setShowRegister(false);
    setShowFirm(false);
    setShowAddProduct(false);
    setShowAllProducts(false);
    setDashboard(false);
    setFirmName(localStorage.getItem('firmName')); // update firm name immediately
    setShowLogout(true);
  };

  const showAllProductsHandler = () => {
    if (showLogout) {
      setShowAllProducts(true);
      setShowLogin(false);
      setShowRegister(false);
      setShowFirm(false);
      setShowAddProduct(false);
      setShowWelcome(false);
      setDashboard(false);
    } else {
      alert("Please login to view all products");
      setShowLogin(true);
    }
  };

  // ✅ NEW: Show Dashboard
  const showDashboardHandler = () => {
    if (showLogout) {
      setDashboard(true);
      setShowLogin(false);
      setShowRegister(false);
      setShowFirm(false);
      setShowAddProduct(false);
      setShowWelcome(false);
      setShowAllProducts(false);
    } else {
      alert("Please login to view dashboard");
      setShowLogin(true);
    }
  };

  return (
    <section className="landingSection">
      <NavBar
        showLoginHandler={showLoginHandler}
        showRegisterHandler={showRegisterHandler}
        showLogout={showLogout}
        logOutHandler={logOutHandler}
      />
      <div className="collectionSection">
        <SideBar
          showFirmHandler={showFirmHandler}
          showAddProductHandler={showAddProductHandler}
          showAllProductsHandler={showAllProductsHandler}
          showFirmTitle={!firmName}
          showDashboardHandler={showDashboardHandler} // ✅ pass to sidebar
        />

        {showLogin && <Login showWelcomeHandler={showWelcomeHandler} />}
        {showRegister && <Register showLoginHandler={showLoginHandler} />}
        {showFirm && showLogout && <AddFirm />}
        {showAddProduct && showLogout && <AddProduct />}
        {showWelcome && <Welcome />}
        {showAllProducts && showLogout && <AllProducts />}
        {dashboard && showLogout && <Dashboard showDashboardHandler={showDashboardHandler}/>}  {/* ✅ condition added */}
      </div>
    </section>
  );
};

export default LandingPage;
