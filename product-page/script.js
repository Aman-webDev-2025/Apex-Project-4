const products = [
    { id: 1, name: "Wireless Headphones", category: "Electronics", price: 150, rating: 4.5 },
    { id: 2, name: "Running Shoes", category: "Footwear", price: 80, rating: 4.2 },
    { id: 3, name: "Smartphone", category: "Electronics", price: 800, rating: 4.8 },
    { id: 4, name: "Leather Boots", category: "Footwear", price: 120, rating: 4.0 }
];

const container = document.getElementById('product-container');
const categoryFilter = document.getElementById('category-filter');
const priceSort = document.getElementById('price-sort');

function displayProducts(data) {
    container.innerHTML = data.map(p => `
        <div class="product-card">
            <h3>${p.name}</h3>
            <p>Category: ${p.category}</p>
            <p><strong>$${p.price}</strong> | Rating: ${p.rating}⭐</p>
        </div>
    `).join('');
}

function updateDisplay() {
    let filtered = [...products];

    // 1. Filter
    const cat = categoryFilter.value;
    if (cat !== 'all') {
        filtered = filtered.filter(p => p.category === cat);
    }

    // 2. Sort
    const sortOrder = priceSort.value;
    if (sortOrder === 'low') filtered.sort((a, b) => a.price - b.price);
    if (sortOrder === 'high') filtered.sort((a, b) => b.price - a.price);

    displayProducts(filtered);
}

categoryFilter.addEventListener('change', updateDisplay);
priceSort.addEventListener('change', updateDisplay);

displayProducts(products); // Initial load