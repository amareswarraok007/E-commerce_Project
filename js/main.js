const productContainer = document.getElementById('product-container');

// 1. Fetch Data from API
async function getProducts() {
    try {
        const response = await fetch('https://fakestoreapi.com/products');
        const data = await response.json();
        
        // Save data globally to use for filtering later
        window.allProducts = data; 
        
        renderProducts(data);
    } catch (error) {
        console.error("Error fetching products:", error);
    }
}

// 2. Render Products to Screen
function renderProducts(products) {
    productContainer.innerHTML = ''; // Clear existing content

    products.forEach(product => {
        // Truncate Title (Max 15 chars)
        const shortTitle = product.title.length > 20 
            ? product.title.substring(0, 20) + '...' 
            : product.title;

        // Truncate Description (Max 2 lines approx 60 chars)
        const shortDesc = product.description.length > 60
            ? product.description.substring(0, 60) + '...'
            : product.description;

        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${product.image}" alt="${product.title}">
            <h3>${shortTitle}</h3>
            <p>${shortDesc}</p>
            <span class="price">$${product.price}</span>
            <br>
            <button class="btn" style="background:#333; color:white; margin-top:10px;" onclick="addToCart(${product.id})">Add to Cart</button>
            <button class="btn" style="margin-top:10px;">Details</button>
        `;
        
        productContainer.appendChild(card);
    });
}
// 3. Filter Logic
/*function filterProduct(category) {
    // 1. Update Active Button Style
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => {
        if (btn.innerText.toLowerCase().includes(category === 'all' ? 'all' : category.split(' ')[0])) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    // 2. Filter Data
    if (category === 'all') {
        renderProducts(window.allProducts);
    } else {
        const filtered = window.allProducts.filter(product => product.category === category);
        renderProducts(filtered);
    }
}*/
// 3. Filter Logic (Corrected)
function filterProduct(category) {
    const buttons = document.querySelectorAll('.filter-btn');
    
    // 1. Update Active Button Style
    buttons.forEach(btn => {
        // Remove 'active' from everyone first
        btn.classList.remove('active');
        
        // Check strict match: "All" === "all", "Men's Clothing" === "men's clothing"
        if (btn.innerText.toLowerCase() === category.toLowerCase()) {
            btn.classList.add('active');
        }
    });

    // 2. Filter Data
    if (category === 'all') {
        renderProducts(window.allProducts);
    } else {
        // Filter based on the API category
        const filtered = window.allProducts.filter(product => product.category === category);
        renderProducts(filtered);
    }
}
// Initialize
// 4. Add to Cart Logic
function addToCart(productId) {
    // Find the product details from the global list using the ID
    const product = window.allProducts.find(p => p.id === productId);
    
    // Get current cart from local storage (or create an empty array if none exists)
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Check if item already exists in the cart
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        // If it exists, just increase the quantity
        existingItem.qty += 1;
    } else {
        // If it's new, add it with quantity = 1
        // We use '...' to copy product properties and add 'qty'
        cart.push({ ...product, qty: 1 });
    }
    
    // Save the updated cart back to local storage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    alert(`${product.title.substring(0, 10)}... added to cart!`);
}
getProducts();