// Sample products data
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 59.99,
        description: "High-quality sound with noise cancellation",
        emoji: "🎧"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 99.99,
        description: "Track your fitness and stay connected",
        emoji: "⌚"
    },
    {
        id: 3,
        name: "Portable Speaker",
        price: 55.99,
        description: "Compact and powerful audio device",
        emoji: "🔊"
    },
    {
        id: 4,
        name: "USB-C Cable",
        price: 17.99,
        description: "Fast charging and data transfer",
        emoji: "🔌"
    },
    {
        id: 5,
        name: "Phone Case",
        price: 29.99,
        description: "Durable protection for your device",
        emoji: "📱"
    },
    {
        id: 6,
        name: "Screen Protector",
        price: 19.99,
        description: "Tempered glass for maximum protection",
        emoji: "💎"
    },
    {
        id: 7,
        name: "Webcam",
        price: 59.99,
        description: "1080p HD video for video calls",
        emoji: "📹"
    },
    {
        id: 8,
        name: "Keyboard",
        price: 89.99,
        description: "Mechanical keyboard with RGB lighting",
        emoji: "⌨️"
    },
    {
        id: 9,
        name: "Mouse",
        price: 34.99,
        description: "Ergonomic design with precision tracking",
        emoji: "🖱️"
    }
];

// Shopping cart
let cart = [];

// DOM elements
const productsGrid = document.getElementById('productsGrid');
const cartItems = document.getElementById('cartItems');
const cartCount = document.querySelector('.cart-count');
const subtotalEl = document.getElementById('subtotal');
const taxEl = document.getElementById('tax');
const totalEl = document.getElementById('total');
const checkoutBtn = document.getElementById('checkoutBtn');

// Initialize the app
function init() {
    renderProducts();
    updateCart();
    checkoutBtn.addEventListener('click', checkout);
}

// Render products
function renderProducts() {
    productsGrid.innerHTML = products.map(product => `
        <div class="product-card">
            <div class="product-image">${product.emoji}</div>
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                <div class="product-description">${product.description}</div>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        </div>
    `).join('');
}

// Add product to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();
}

// Remove product from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

// Update quantity
function updateQuantity(productId, quantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = Math.max(1, quantity);
        updateCart();
    }
}

// Update cart display
function updateCart() {
    // Update cart items
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="item-details">
                    <div class="item-name">${item.name}</div>
                    <div class="item-quantity">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity - 1})">−</button>
                        <span>${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                    </div>
                </div>
                <div class="item-price">$${(item.price * item.quantity).toFixed(2)}</div>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        `).join('');
    }

    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;

    // Update totals
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.1;
    const total = subtotal + tax;

    subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
    taxEl.textContent = `$${tax.toFixed(2)}`;
    totalEl.textContent = `$${total.toFixed(2)}`;
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) * 1.1;
    alert(`Thank you for your purchase! Total: $${total.toFixed(2)}\n\nOrder confirmed!`);
    
    // Clear cart
    cart = [];
    updateCart();
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', init);
