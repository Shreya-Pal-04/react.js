import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addProduct, updateProduct } from "../redux/product/productThunk";
import { uploadImage } from "../services/cloudinary";
import { useLocation, useNavigate } from "react-router-dom";
import "./product.css";

function ProductForm() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const editData = location.state || null;

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [quantity, setQuantity] = useState("");
  const [brand, setBrand] = useState("");
  const [rating, setRating] = useState("");
  const [file, setFile] = useState(null);

  useEffect(() => {
    if (editData) {
      setName(editData.name || "");
      setPrice(editData.price || "");
      setDescription(editData.description || "");
      setCategory(editData.category || "");
      setQuantity(editData.quantity || "");
      setBrand(editData.brand || "");
      setRating(editData.rating || "");
    }
  }, [editData]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !price || !description || !category || !quantity) {
      alert("All fields required");
      return;
    }

    let imageUrl = "";

    if (file) {
      imageUrl = await uploadImage(file);
    } else if (editData) {
      imageUrl = editData.image;
    } else {
      alert("Image required");
      return;
    }

    const productData = {
      name,
      price,
      description,
      category,
      quantity,
      brand: brand || "No Brand",
      rating: rating || 0,
      image: imageUrl
    };

    if (editData) {
      dispatch(updateProduct(editData.id, productData));
    } else {
      dispatch(addProduct(productData));
    }

    navigate("/");
  };

  return (
    <div className="form-container">
      <div className="form-card">
        <h2>{editData ? "Edit Product" : "Add New Product"}</h2>

        <form onSubmit={handleSubmit}>
          <div className="grid">
            <input placeholder="Product Name" value={name} onChange={e => setName(e.target.value)} />
            <input placeholder="Price" value={price} onChange={e => setPrice(e.target.value)} />
            <input placeholder="Brand" value={brand} onChange={e => setBrand(e.target.value)} />
            <input placeholder="Quantity" value={quantity} onChange={e => setQuantity(e.target.value)} />

            <select value={category} onChange={e => setCategory(e.target.value)}>
              <option value="">Select Category</option>
              <option value="Electronics">Electronics</option>
              <option value="Clothing">Clothing</option>
              <option value="Shoes">Shoes</option>
              <option value="Beauty">Beauty</option>
              <option value="Home">Home</option>
            </select>

            <input placeholder="Rating (0-5)" value={rating} onChange={e => setRating(e.target.value)} />
          </div>

          <textarea
            placeholder="Description"
            value={description}
            onChange={e => setDescription(e.target.value)}
          />

          <input type="file" onChange={e => setFile(e.target.files[0])} />

          <button className="submit-btn">
            {editData ? "Update Product" : "Add Product"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default ProductForm;