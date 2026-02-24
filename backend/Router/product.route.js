const router = require('express').Router();

// Sample product data
const products = [
    { id: 1, name: "Mobile", image: "https://i.pinimg.com/736x/94/b5/86/94b586a1c97ced61348cb263afa6661b.jpg", price: 20000, category: "communication device", description: "To become a global technology leader by delivering innovative and intelligent smartphone solutions" },
    { id: 2, name: "Mobile", image: "https://i.pinimg.com/1200x/6d/4c/38/6d4c3873f1332e691e1fe56da3b980ca.jpg", price: 20000, category: "communication device", description: "Another phone" },
    { id: 3, name: "Mobile", image: "https://i.pinimg.com/736x/49/26/8b/49268b78450588518d574fc8f5c89461.jpg", price: 20000, category: "electronics", description: "Electronics phone" },
    { id: 4, name: "Laptop", image: "https://i.pinimg.com/736x/38/65/94/386594135756b1c8572b20991e9dd963.jpg", price: 20000, category: "electronics", description: "Laptop computer" },
    { id: 5, name: "Mobile", image: "https://i.pinimg.com/1200x/9e/0d/2e/9e0d2e156682e59c727ffa9b5fa4a795.jpg", price: 20000, category: "electronics", description: "Laptop computer" },
    { id: 6, name: "Mobile", image: "https://i.pinimg.com/736x/f9/4b/2c/f94b2ce11f2b6d9ca89bec1706097645.jpg", price: 20000, category: "electronics", description: "Laptop computer" },
    { id: 7, name: "Mobile", image: "https://i.pinimg.com/736x/76/6f/bb/766fbbdf2f2a552aa626ec1c87353457.jpg", price: 20000, category: "electronics", description: "Laptop computer" },
    { id: 8, name: "Mobile", image: "https://i.pinimg.com/1200x/35/88/61/3588615b46e6212a0f40be0d77da0b65.jpg", price: 20000, category: "electronics", description: "Laptop computer" },
    // Add remaining products here
];

// GET all products
router.get('/', (req, res) => {
    res.json(products);
});

// GET single product by ID
router.get('/:id', (req, res) => {
    const { id } = req.params;
    const product = products.find(p => p.id === parseInt(id));

    if (!product) return res.status(404).json({ message: "Product not found" });

    res.json(product);
});

module.exports = router;
