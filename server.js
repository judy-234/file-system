const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();

const PORT = 5000;
const FILE = "./articles.json";

app.use(cors());
app.use(express.json());


// ========================================
// GET - Display all products
// ========================================

app.get("/products", (req, res) => {

    try {

        const data = fs.readFileSync(FILE, "utf-8");

        const products = JSON.parse(data);

        res.json(products);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Error reading products"
        });

    }

});


// ========================================
// POST - Add a new product
// ========================================

app.post("/products", (req, res) => {

    try {

        const products = JSON.parse(
            fs.readFileSync(FILE, "utf-8")
        );

        const newProduct = {

            id: Date.now(),

            name: req.body.name,

            category: req.body.category,

            price: Number(req.body.price),

            quantity: Number(req.body.quantity)

        };

        products.push(newProduct);

        fs.writeFileSync(
            FILE,
            JSON.stringify(products, null, 2)
        );

        res.status(201).json(newProduct);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Error adding product"
        });

    }

});


// ========================================
// PUT - Update a product
// ========================================

app.put("/products/:id", (req, res) => {

    try {

        const products = JSON.parse(
            fs.readFileSync(FILE, "utf-8")
        );

        const id = Number(req.params.id);

        const index = products.findIndex(
            product => product.id === id
        );

        if (index === -1) {

            return res.status(404).json({
                message: "Product not found"
            });

        }

        products[index] = {

            id: id,

            name: req.body.name,

            category: req.body.category,

            price: Number(req.body.price),

            quantity: Number(req.body.quantity)

        };

        fs.writeFileSync(
            FILE,
            JSON.stringify(products, null, 2)
        );

        res.json(products[index]);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Error updating product"
        });

    }

});


// ========================================
// DELETE - Delete a product
// ========================================

app.delete("/products/:id", (req, res) => {

    try {

        const products = JSON.parse(
            fs.readFileSync(FILE, "utf-8")
        );

        const id = Number(req.params.id);

        console.log("DELETE request received. ID:", id);

        const newProducts = products.filter(
            product => product.id !== id
        );

        if (products.length === newProducts.length) {

            return res.status(404).json({
                message: "Product not found"
            });

        }

        fs.writeFileSync(
            FILE,
            JSON.stringify(newProducts, null, 2)
        );

        console.log("Product deleted successfully.");

        res.json({
            message: "Product deleted successfully"
        });

    } catch (error) {

        console.error("DELETE ERROR:", error);

        res.status(500).json({
            message: "Error deleting product"
        });

    }

});


// ========================================
// START SERVER
// ========================================

app.listen(PORT, () => {

    console.log(
        `Server running on http://localhost:${PORT}`
    );

});