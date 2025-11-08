document.addEventListener('DOMContentLoaded', () => {
    const productListDiv = document.getElementById('product-list');
    const modal = document.getElementById('product-detail-modal');
    const closeButton = document.querySelector('.close-button');
    const modalProductName = document.getElementById('modal-product-name');
    const modalProductImage = document.getElementById('modal-product-image');
    const modalFarmerName = document.getElementById('modal-farmer-name');
    const modalProductPrice = document.getElementById('modal-product-price');
    const modalProductQuantity = document.getElementById('modal-product-quantity');
    const modalProductDescription = document.getElementById('modal-product-description');
    const addToCartBtn = document.querySelector('.add-to-cart-btn');

    // --- Mock Data (In a real application, this would come from an API) ---
    const products = [
        {
            id: 1,
            name: 'Lusaka Fresh Tomatoes',
            image: 'https://images.unsplash.com/photo-1598170068307-60f3801f4c75?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80', // Tomato field
            farmer: 'Chibesa Farms',
            price: 'ZMW 35/kg',
            quantity: '50 kg available',
            description: 'Locally grown, sun-ripened red tomatoes from the heart of Lusaka. Perfect for fresh salads, rich sauces, and adding a vibrant touch to any meal. Hand-picked for peak flavor.'
        },
        {
            id: 2,
            name: 'Organic Mpika Maize Meal',
            image: 'https://images.unsplash.com/photo-1582236940809-5a557a26f43e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80', // Maize field
            farmer: 'Green Fields Co-op',
            price: 'ZMW 120/25kg bag',
            quantity: '20 bags available',
            description: 'Finely ground, organic maize meal sourced from the fertile lands of Mpika. This staple is ideal for preparing delicious nshima, offering a truly authentic Zambian taste. Sustainably farmed with no chemicals.'
        },
        {
            id: 3,
            name: 'Copperbelt Garden Eggs',
            image: 'https://images.unsplash.com/photo-1629851694212-094d0e6b8a24?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80', // Eggplant/garden eggs
            farmer: 'Mwape Vegetables',
            price: 'ZMW 20/heap',
            quantity: '10 heaps available',
            description: 'Freshly picked, plump garden eggs from the rich soils of the Copperbelt. A versatile vegetable, excellent for traditional Zambian dishes like bondwe and various stews. Cultivated with care for maximum freshness.'
        },
        {
            id: 4,
            name: 'Mazabuka Hass Avocados',
            image: 'https://images.unsplash.com/photo-1580227181057-08b534449832?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80', // Avocado tree
            farmer: 'Sunshine Orchards',
            price: 'ZMW 50/crate',
            quantity: '15 crates available',
            description: 'Creamy and rich Hass avocados from the sunny orchards of Mazabuka. Perfect for a healthy snack, vibrant guacamole, or adding to your favorite salads. Available seasonally, ensuring peak ripeness and flavor.'
        }
    ];

    // --- Function to display products ---
    function displayProducts() {
        productListDiv.innerHTML = ''; // Clear existing content
        products.forEach(product => {
            const productCard = document.createElement('div');
            productCard.classList.add('product-card');
            productCard.dataset.productId = product.id; // Store ID for lookup

            productCard.innerHTML = `
                <img src="${product.image}" alt="${product.name}">
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p>Farmer: ${product.farmer}</p>
                    <p class="price">${product.price}</p>
                </div>
            `;
            productListDiv.appendChild(productCard);
        });
    }

    // --- Event Listener for Product Card Clicks (to open modal) ---
    productListDiv.addEventListener('click', (event) => {
        const productCard = event.target.closest('.product-card');
        if (productCard) {
            const productId = parseInt(productCard.dataset.productId);
            const selectedProduct = products.find(p => p.id === productId);

            if (selectedProduct) {
                modalProductName.textContent = selectedProduct.name;
                modalProductImage.src = selectedProduct.image;
                modalProductImage.alt = selectedProduct.name;
                modalFarmerName.textContent = selectedProduct.farmer;
                modalProductPrice.textContent = selectedProduct.price;
                modalProductQuantity.textContent = selectedProduct.quantity;
                modalProductDescription.textContent = selectedProduct.description;

                modal.style.display = 'flex'; // Show modal
            }
        }
    });

    // --- Close Modal Event Listeners ---
    closeButton.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });

    // --- Add to Cart Button (Example - no actual cart functionality here) ---
    addToCartBtn.addEventListener('click', () => {
        alert('Product added to cart! (This is a placeholder action)');
        modal.style.display = 'none'; // Close modal after adding
    });

    // --- Initial Load ---
    displayProducts();
});


