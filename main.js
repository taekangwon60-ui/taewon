const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

// Check for saved theme in local storage
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    body.classList.add(savedTheme);
    themeToggle.checked = savedTheme === 'dark-mode';
}

themeToggle.addEventListener('change', () => {
    if (themeToggle.checked) {
        body.classList.add('dark-mode');
        localStorage.setItem('theme', 'dark-mode');
    } else {
        body.classList.remove('dark-mode');
        localStorage.setItem('theme', 'light-mode');
    }
});


const products = [
    {
        name: 'Classic Black T-Shirt',
        price: '$29.99',
        imageUrl: 'https://via.placeholder.com/300x300.png?text=Black+T-Shirt'
    },
    {
        name: 'Designer Hoodie',
        price: '$79.99',
        imageUrl: 'https://via.placeholder.com/300x300.png?text=Designer+Hoodie'
    },
    {
        name: 'Stylish Cap',
        price: '$19.99',
        imageUrl: 'https://via.placeholder.com/300x300.png?text=Stylish+Cap'
    },
        {
        name: 'Limited Edition Sneakers',
        price: '$129.99',
        imageUrl: 'https://via.placeholder.com/300x300.png?text=Limited+Sneakers'
    },
    {
        name: 'Graphic Print Backpack',
        price: '$59.99',
        imageUrl: 'https://via.placeholder.com/300x300.png?text=Graphic+Backpack'
    },
    {
        name: 'Aviator Sunglasses',
        price: '$49.99',
        imageUrl: 'https://via.placeholder.com/300x300.png?text=Aviator+Sunglasses'
    },
    {
        name: 'Leather Wallet',
        price: '$39.99',
        imageUrl: 'https://via.placeholder.com/300x300.png?text=Leather+Wallet'
    },
    {
        name: 'Chronograph Watch',
        price: '$199.99',
        imageUrl: 'https://via.placeholder.com/300x300.png?text=Chronograph+Watch'
    },
    {
        name: 'Denim Jacket',
        price: '$89.99',
        imageUrl: 'https://via.placeholder.com/300x300.png?text=Denim+Jacket'
    }
];

const productGrid = document.querySelector('.product-grid');

products.forEach(product => {
    const productCard = document.createElement('div');
    productCard.classList.add('product-card');

    productCard.innerHTML = `
        <img src="${product.imageUrl}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p class="price">${product.price}</p>
        <button>Add to Cart</button>
    `;

    productGrid.appendChild(productCard);
});
