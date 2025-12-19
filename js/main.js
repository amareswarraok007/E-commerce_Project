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

// Initialize
getProducts();