

import React, { useEffect, useState } from "react";
import axios from "axios";
import { addCartData } from "../redux/cartSlice";
import { useDispatch } from "react-redux";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const dispatch = useDispatch();

  const [searchTerm, setSearchTerm] = useState("");

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await axios.get("http://localhost:8000/product/productshow");
      setProducts(response.data);
    } catch (err) {
      setError("Failed to fetch products");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const searchProducts = async (query) => {
    try {
      setLoading(true);
      setError("");
      if (!query) {
        await fetchProducts();
        return;
      }

      const response = await axios.get(
        `http://localhost:8000/product/search?q=${encodeURIComponent(query)}`
      );
      setProducts(response.data);
    } catch (err) {
      setError("Failed to search products");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    searchProducts(searchTerm.trim());
  };

  const addDataToCart = (id, productname, price, productimage) => {
    dispatch(
      addCartData({
        id,
        productname,
        price,
        productimage,
        qnty: 1,
      })
    );
  };

  if (loading) return <p className="text-center mt-10">Loading products...</p>;
  if (error) return <p className="text-center text-red-600 mt-10">{error}</p>;

  return (
    <>
     
      <form onSubmit={handleSubmit} className="max-w-md mx-auto flex gap-2">
        <input
          type="text"
          placeholder="Search Product Name"
          value={searchTerm}
          onChange={handleChange}
          className="flex-grow p-2 border rounded-md"
        />
        <button
          type="submit"
          className="bg-green-700 p-3 rounded-md text-white font-bold"
        >
          Search
        </button>
      </form>

      <div className="grid grid-cols-1 p-2 md:grid-cols-4 gap-4 mt-6">
        {products.length === 0 ? (
          <p className="text-center col-span-full">No products found.</p>
        ) : (
          products.map((item) => (
            <div
              key={item._id || item.id}
              className="border border-gray-400 rounded-md p-3"
            >
              <img
                src={item.photo || item.productimage || ""}
                alt={item.productname || item.name || "product image"}
                className="rounded-md h-60 w-full object-cover"
              />
              <h2 className="font-semibold pt-2">
              Name: {item.productname || item.name}
              </h2>
              <p className="font-semibold">Price: ${item.price}</p>
              <div className="flex items-center justify-start gap-3">
                <button
                  className="p-2 text-sm bg-green-600 border-neutral-50 text-white shadow-md font-bold border rounded-md mt-4 flex gap-2 cursor-pointer"
                  onClick={() =>
                    addDataToCart(
                      item._id || item.id,
                      item.productname || item.name,
                      item.price,
                      item.photo || item.productimage
                    )
                  }
                >
                  Add To Cart
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </>
  );
};

export default Home;
