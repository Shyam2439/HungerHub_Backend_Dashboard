import React, { useState } from 'react';
import { API_URL } from '../../data/apipath';
import { BiSolidFoodMenu } from "react-icons/bi";



const AddProduct = () => {
  const [productName, setProductName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState([]);
  const [bestSeller, setBestSeller] = useState(false);
  const [image, setImage] = useState(null);
  const [description, setDescription] = useState("");

  const handleCategoryChange = (e) => {
    const value = e.target.value;
    setCategory((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    );
  };

  const handleBestSeller = (e) => {
    const value = e.target.value === 'true';
    setBestSeller(value);
  };

  const handleImageUpload = (e) => {
    setImage(e.target.files[0]);
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();

    try {
      const loginToken = localStorage.getItem('loginToken');
      const firmId = localStorage.getItem("firmId");
      console.log("firmId:", firmId);


      if (!loginToken || !firmId) {
        alert("User not authenticated or firm not selected.");
        return;
      }

      const formData = new FormData();
      formData.append('productName', productName);
      formData.append('price', price);
      formData.append('description', description);
      formData.append('image', image);
      formData.append('bestSeller', bestSeller);
      category.forEach((val) => formData.append('category', val));

      const response = await fetch(`${API_URL}/product/add-product/${firmId}`, {
        method: 'POST',
        headers: {
          'token': loginToken 
        },
        body: formData
      });

      const data = await response.json();

      if (response.ok) {
        alert("Product added successfully");
        console.log(data);

        // Clear form
        setProductName("");
        setPrice("");
        setCategory([]);
        setBestSeller(false);
        setImage(null);
        setDescription("");
      } else {
        alert("Failed to add product");
      }

    } catch (error) {
      console.error("Error:", error);
      alert("An error occurred while adding product.");
    }
  };

  return (
    <div className="firmSection" >
      
      <form className="tableForm" onSubmit={handleAddProduct} >
        <center><h2>Add Product <BiSolidFoodMenu /> </h2></center>

        <label>Product Name</label>
        <input type='text' value={productName} onChange={(e) => setProductName(e.target.value)} /><br />

        <label>Price</label>
        <input type='text' value={price} onChange={(e) => setPrice(e.target.value)} /><br />

        <label>Category</label>
        <div className="inputContainer">
          <label>
            <input type="checkbox" value="veg" checked={category.includes('veg')} onChange={handleCategoryChange} />
            Veg
          </label>
          <label>
            <input type="checkbox" value="non-veg" checked={category.includes('non-veg')} onChange={handleCategoryChange} />
            Non-Veg
          </label>
        </div><br />

        <label>Best Seller</label>
        <div className="inputContainer">
          <label>
            <input type="radio" value="true" checked={bestSeller === true} onChange={handleBestSeller} />
            Yes
          </label>
          <label>
            <input type="radio" value="false" checked={bestSeller === false} onChange={handleBestSeller} />
            No
          </label>
        </div><br />

        <label>Description</label>
        <input type='text' value={description} onChange={(e) => setDescription(e.target.value)} /><br />

        <label>Product Image</label>
        <input type='file' onChange={handleImageUpload} /><br />

        <div className="btnSubmit">
          <button type='submit'>Submit</button>
        </div>
      </form>
    </div>
  );
};

export default AddProduct;
