import { useEffect, useState } from "react";

function ArticleForm({
    onProductAdded,
    editingProduct,
    onProductUpdated
}) {

    const [name, setName] = useState("");
    const [category, setCategory] = useState("");
    const [price, setPrice] = useState("");
    const [quantity, setQuantity] = useState("");


    // Fill form when Edit is clicked
    useEffect(() => {

        if (editingProduct) {

            setName(editingProduct.name);
            setCategory(editingProduct.category);
            setPrice(editingProduct.price);
            setQuantity(editingProduct.quantity);

        }

    }, [editingProduct]);


    const handleSubmit = async (e) => {

        e.preventDefault();


        const product = {

            name: name,

            category: category,

            price: price,

            quantity: quantity

        };


        // =================================
        // PUT - Update Product
        // =================================

        if (editingProduct) {

            const response = await fetch(

                `http://localhost:5000/products/${editingProduct.id}`,

                {
                    method: "PUT",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(product)
                }

            );


            const updatedProduct =
                await response.json();


            onProductUpdated(updatedProduct);

        }


        // =================================
        // POST - Add Product
        // =================================

        else {

            const response = await fetch(

                "http://localhost:5000/products",

                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(product)
                }

            );


            const newProduct =
                await response.json();


            onProductAdded(newProduct);

        }


        // Clear form

        setName("");
        setCategory("");
        setPrice("");
        setQuantity("");

    };


    return (

        <form onSubmit={handleSubmit}>

            <h2>

                {editingProduct
                    ? "Update Product"
                    : "Add Product"}

            </h2>


            <input
                type="text"
                placeholder="Product Name"
                value={name}
                onChange={(e) =>
                    setName(e.target.value)
                }
                required
            />


            <br />
            <br />


            <input
                type="text"
                placeholder="Category"
                value={category}
                onChange={(e) =>
                    setCategory(e.target.value)
                }
                required
            />


            <br />
            <br />


            <input
                type="number"
                placeholder="Price"
                value={price}
                onChange={(e) =>
                    setPrice(e.target.value)
                }
                required
            />


            <br />
            <br />


            <input
                type="number"
                placeholder="Quantity"
                value={quantity}
                onChange={(e) =>
                    setQuantity(e.target.value)
                }
                required
            />


            <br />
            <br />


            <button type="submit">

                {editingProduct
                    ? "Update Product"
                    : "Add Product"}

            </button>

        </form>

    );
}

export default ArticleForm;