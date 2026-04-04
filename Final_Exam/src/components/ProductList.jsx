import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts, deleteProduct } from "../redux/product/productThunk";
import { useNavigate } from "react-router-dom";
import "./productList.css";

function ProductList() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const products = useSelector(state => state.product.products);

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const filteredProducts = products
    ?.filter((p) =>
      p.name?.toLowerCase().includes(search.toLowerCase())
    )
    ?.filter((p) =>
      category ? p.category === category : true
    )
    ?.sort((a, b) => {
      if (sort === "low") return a.price - b.price;
      if (sort === "high") return b.price - a.price;
      return 0;
    });

  return (
    <div className="product-page">

<div className="filter-bar">

  <div className="left"></div>

  <div className="center">
    <input
      placeholder=" Search products..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  </div>

  <div className="right">
    <select onChange={(e) => setSort(e.target.value)}>
      <option value="">Sort</option>
      <option value="low">Price Low → High</option>
      <option value="high">Price High → Low</option>
    </select>

    <select onChange={(e) => setCategory(e.target.value)}>
      <option value="">Category</option>
      <option value="Electronics">Electronics</option>
      <option value="Clothing">Clothing</option>
      <option value="Shoes">Shoes</option>
      <option value="Beauty">Beauty</option>
      <option value="Home">Home</option>
    </select>
  </div>

</div>

<div className="product-grid">
  {filteredProducts?.map((p) => (
    <div className="product-card" key={p.id}>

      <img src={p.image || "https://via.placeholder.com/150"} />

      <p><b>Name:</b> {p.name}</p>
      <p><b>Price:</b> ₹{p.price}</p>
      <p><b>Description:</b> {p.description}</p>
      <p><b>Category:</b> {p.category}</p>
      <p><b>Quantity:</b> {p.quantity}</p>
      <p><b>Brand:</b> {p.brand}</p>
      <p><b>Rating:</b> {p.rating}</p>

      <div className="btn-group">
        <button
          className="edit"
          onClick={() => navigate(`/edit/${p.id}`, { state: p })}
        >
          Edit
        </button>

        <button
          className="delete"
          onClick={() => dispatch(deleteProduct(p.id))}
        >
          Delete
        </button>
      </div>

    </div>
  ))}
</div>
    </div>
  );
}

export default ProductList;