import React, { useState, useEffect, use } from "react";
import { API_URL } from "../data/apipath";
import { MdOutlineNoFood } from "react-icons/md";

function AllProducts() {
  const [products, setProducts] = useState([]);

  const ProductsHandler = async () => {
    const firmId = localStorage.getItem("firmId");
    try {
      const response = await fetch(`${API_URL}/product/${firmId}/products`);
      const newProdcutsData = await response.json();
      setProducts(newProdcutsData.products);
      console.log(newProdcutsData);
    } catch (error) {
      console.error("Error fetching products:", error);
      alert("Error fetching products. Please try again later.");
    }
  };
  useEffect(() => {
    ProductsHandler();
    console.log("this is useEffect ");
  }, []);

const deleteProductById = async (productId) => {
  const confirmDelete = window.confirm("Are you sure you want to delete this product?");
  if (!confirmDelete) return;

  try {
    const response = await fetch(`${API_URL}/product/${productId}`, {
      method: "DELETE",
    });

    const result = await response.json();

    if (response.ok) {
      setProducts(prevProducts => prevProducts.filter(product => product._id !== productId));
      alert(result.message || "Product deleted successfully");
    } else {
      alert(result.error || "Failed to delete product");
    }
  } catch (error) {
    console.error("Error deleting product:", error);
    alert("Error deleting product. Please try again later.");
  }
};



  return (
    <div>
      {products.length === 0 ? (
        <p>No Prodcuts added <MdOutlineNoFood /></p>
      ) : (
        <table className="products-table">
          <thead>
            <tr>
              <th>Product Name</th>
              <th>Price</th>
              <th>Image</th>
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>
            {products.map((item) => {
              return (
                <>
                  <tr key={item._id}>
                    <td>{item.productName}</td>
                    <td>{item.price}</td>
                    <td>
                      {item.image && (
                        <img
                          src={`${API_URL}/uploads/${item.image}`}
                          alt={item.productName}
                          width="100px"
                          height='50px'
                        />
                      )}
                    </td>

                    <td>
                      <button onClick={()=>deleteProductById(item._id)}>Delete</button>
                    </td>
                  </tr>
                </>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AllProducts;
