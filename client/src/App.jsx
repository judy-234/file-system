import { useEffect, useState } from "react";
import ArticleForm from "./ArticleForm";

function App() {
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);

  // =========================
  // GET - Get all products
  // =========================
  const getProducts = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/products"
      );

      const data = await response.json();

      setProducts(data);
    } catch (error) {
      console.error("GET Error:", error);
      alert("Could not connect to the server");
    }
  };

  // Run GET when page loads
  useEffect(() => {
    getProducts();
  }, []);

  // =========================
  // POST - Add product
  // =========================
  const addProduct = async (product) => {
    try {
      const response = await fetch(
        "http://localhost:5000/products",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(product),
        }
      );

      const newProduct = await response.json();

      if (response.ok) {
        setProducts((previousProducts) => [
          ...previousProducts,
          newProduct,
        ]);

        alert("Product added successfully");
      } else {
        alert(newProduct.message);
      }
    } catch (error) {
      console.error("POST Error:", error);
      alert("Could not connect to the server");
    }
  };

  // =========================
  // PUT - Update product
  // =========================
  const updateProduct = async (product) => {
    try {
      const response = await fetch(
        `http://localhost:5000/products/${product.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(product),
        }
      );

      const updatedProduct = await response.json();

      if (response.ok) {
        setProducts((previousProducts) =>
          previousProducts.map((item) =>
            item.id === updatedProduct.id
              ? updatedProduct
              : item
          )
        );

        setEditingProduct(null);

        alert("Product updated successfully");
      } else {
        alert(updatedProduct.message);
      }
    } catch (error) {
      console.error("PUT Error:", error);
      alert("Could not connect to the server");
    }
  };

  // =========================
  // DELETE - Delete product
  // =========================
  const deleteProduct = async (id) => {
    console.log("DELETE BUTTON CLICKED");
    console.log("Deleting product ID:", id);

    try {
      const response = await fetch(
        `http://localhost:5000/products/${id}`,
        {
          method: "DELETE",
        }
      );

      console.log(
        "DELETE response status:",
        response.status
      );

      const data = await response.json();

      console.log(
        "DELETE server response:",
        data
      );

      if (response.ok) {
        alert("Product deleted successfully");

        setProducts((previousProducts) =>
          previousProducts.filter(
            (product) => product.id !== id
          )
        );
      } else {
        alert(
          data.message || "Product could not be deleted"
        );
      }
    } catch (error) {
      console.error("DELETE Error:", error);

      alert("Could not connect to the server");
    }
  };

  // =========================
  // DISPLAY
  // =========================

  return (
    <div>
      <h1>Online Store Management System</h1>

      {/* ADD / UPDATE FORM */}

      <ArticleForm
        onProductAdded={addProduct}
        editingProduct={editingProduct}
        onProductUpdated={updateProduct}
      />

      <hr />

      <h2>Products</h2>

      {products.length === 0 ? (
        <p>No products available.</p>
      ) : (
        products.map((product) => (
          <div key={product.id}>
            <h3>{product.name}</h3>

            <p>
              Category: {product.category}
            </p>

            <p>
              Price: ₹{product.price}
            </p>

            <p>
              Quantity: {product.quantity}
            </p>

            {/* EDIT BUTTON */}

            <button
              onClick={() =>
                setEditingProduct(product)
              }
            >
              Edit
            </button>

            {" "}

            {/* DELETE BUTTON */}

            <button
              onClick={() => {
                console.log(
                  "DELETE BUTTON CLICKED"
                );

                deleteProduct(product.id);
              }}
            >
              Delete
            </button>

            <hr />
          </div>
        ))
      )}
    </div>
  );
}

export default App;

            