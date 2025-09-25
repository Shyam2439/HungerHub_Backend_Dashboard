import React from "react";
import { GrRestaurant } from "react-icons/gr";

const NavBar = ({
  showLoginHandler,
  showRegisterHandler,
  showLogout,
  logOutHandler,
}) => {
  const firmName = localStorage.getItem("firmName");
  return (
    <div className="navSection">
      <div className="company">Vendor Dashboard</div>
      <div className="firmName">
        <h4>
          Your Firm Name{" "}
          <GrRestaurant /> :{"  "}
          {firmName}
        </h4>
      </div>
      <div className="userAuth">
        {!showLogout ? (
          <>
            <span onClick={showLoginHandler}>Login/ </span>
            <span onClick={showRegisterHandler}>Register</span>
          </>
        ) : (
          <span onClick={logOutHandler}>Logout</span>
        )}
      </div>
    </div>
  );
};

export default NavBar;
