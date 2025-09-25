import React, { useState } from 'react';
import { API_URL } from '../../data/apipath';

const AddFirm = () => {
  const [firmName, setFirmName] = useState("");
  const [area, setArea] = useState("");
  const [category, setCategory] = useState([]);
  const [region, setRegion] = useState([]);
  const [offer, setOffer] = useState("");
  const [file, setFile] = useState(null);

  const handleCategoryChange = (e) => {
    const value = e.target.value;
    setCategory((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    );
  };

  const handleRegionChange = (e) => {
    const value = e.target.value;
    setRegion((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    );
  };

  const handleImageUpload = (e) => {
    setFile(e.target.files[0]);
  };

  const handleFirmSubmit = async (e) => {
    e.preventDefault();
    try {
      const loginToken = localStorage.getItem('loginToken');
      if (!loginToken) {
        alert("User not authenticated");
        return;
      }

      const formData = new FormData();
      formData.append('firmName', firmName);
      formData.append('area', area);
      formData.append('offer', offer);
      formData.append('image', file);
      category.forEach((val) => formData.append('category', val));
      region.forEach((val) => formData.append('region', val));

      const response = await fetch(`${API_URL}/firm/add-firm`, {
        method: 'POST',
        headers: {
          'token': loginToken
        },
        body: formData
      });

      const data = await response.json();

      if (response.ok) {
        alert("Firm added successfully");

        console.log(data);

        // Reset form
        setFirmName("");
        setArea("");
        setCategory([]);
        setRegion([]);
        setOffer("");
        setFile("");

      }
      else if(data.message==="Vendor can have only one firm"){
          alert("Oops 🧑‍💼 You can have only one Firm");
      }else{
        alert("failed to add firm")
      }
    console.log("this is firmId",data.firmId)

    const mango = data.firmId;

    localStorage.setItem('firmId',mango)
    } catch (error) {
      console.error("Error:", error);
      alert("An error occurred. Please try again.");
    }
  };

  return (
    <div className="firmSection">
      <form className="tableForm" onSubmit={handleFirmSubmit}>
        <center><h3>Add Firm</h3></center>

        <label>Firm Name</label>
        <input type='text' value={firmName} onChange={(e) => setFirmName(e.target.value)} /><br />

        <label>Area</label>
        <input type='text' value={area} onChange={(e) => setArea(e.target.value)} /><br />

        <label>Category</label>
        <div>
          <label>
            <input type="checkbox" value="veg" checked={category.includes('veg')} onChange={handleCategoryChange} />
            Veg
          </label>
          <label>
            <input type="checkbox" value="non-veg" checked={category.includes('non-veg')} onChange={handleCategoryChange} />
            Non-Veg
          </label>
        </div><br />

        <label>Offer</label>
        <input type='text' value={offer} onChange={(e) => setOffer(e.target.value)} /><br />

        <label>Region</label>
        <div>
          <label>
            <input type="checkbox" value="south-indian" checked={region.includes('south-indian')} onChange={handleRegionChange} />
            South Indian
          </label>
          <label>
            <input type="checkbox" value="north-indian" checked={region.includes('north-indian')} onChange={handleRegionChange} />
            North Indian
          </label>
          <label>
            <input type="checkbox" value="chinese" checked={region.includes('chinese')} onChange={handleRegionChange} />
            Chinese
          </label>
        </div><br />

        <label>Firm Image</label>
        <input type="file" onChange={handleImageUpload} /><br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default AddFirm;
