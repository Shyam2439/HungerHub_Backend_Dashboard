const SideBar = ({ showFirmHandler ,showAddProductHandler,showAllProductsHandler,showFirmTitle,showDashboardHandler}) => {
  return (
    <div className="sideBarSection">
        <ul>
          {showFirmTitle ? <li onClick={showFirmHandler}>Add Firm</li> : " "}
          <li onClick={showDashboardHandler}>DashBord</li>
            <li onClick={showAddProductHandler}>Add Product</li>
            <li onClick={showAllProductsHandler}>All Products</li>
            {/* <li>User Details</li> */}
        </ul>
    </div>
  )
}
export default SideBar