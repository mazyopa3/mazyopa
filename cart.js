document.addEventListener('DOMContentLoaded', () => {
    const cartItemsDiv = document.getElementById('cart-items');
    const emptyCartMessage = document.getElementById('empty-cart-message');
    const cartSubtotalSpan = document.getElementById('cart-subtotal');
    const cartDeliveryFeeSpan = document.getElementById('cart-delivery-fee');
    const cartTotalSpan = document.getElementById('cart-total');
    const checkoutButton = document.getElementById('checkout-button');

    // --- Mock Cart Data (In a real app, this would come from local storage or backend) ---
    let cart = [
        {
            id: 1,
            name: 'Lusaka Fresh Tomatoes',
            image: 'https://images.unsplash.com/photo-1598170068307-60f3801f4c75?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80',
            pricePerUnit: 35, // ZMW per kg
            unit: 'kg',
            quantity: 2
        },
        {
            id: 3,
            name: 'Copperbelt Garden Eggs',
            image: 'https://images.unsplash.com/photo-1629851694212-094d0e6b8a24?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80',
            pricePerUnit: 20, // ZMW per heap
            unit: 'heap',
            quantity: 3
        }
    ];

    const DELIVERY_FEE = 25.00; // Example fixed delivery fee

    // --- Function to render cart items ---
    function renderCart() {
        cartItemsDiv.innerHTML = ''; // Clear current display
        if (cart.length === 0) {
            emptyCartMessage.style.display = 'block';
            checkoutButton.disabled = true; // Disable checkout if cart is empty
        } else {
            emptyCartMessage.style.display = 'none';
            checkoutButton.disabled = false;
            cart.forEach(item => {
                const cartItemDiv = document.createElement('div');
                cartItemDiv.classList.add('cart-item');
                cartItemDiv.dataset.itemId = item.id;

                cartItemDiv.innerHTML = `
                    <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                    <div class="cart-item-details">
                        <h4>${item.name}</h4>
                        <p>Price: ZMW ${item.pricePerUnit.toFixed(2)} / ${item.unit}</p>
                    </div>
                    <div class="cart-item-quantity">
                        <button class="quantity-btn decrease-quantity">-</button>
                        <input type="number" class="quantity-input" value="${item.quantity}" min="1">
                        <button class="quantity-btn increase-quantity">+</button>
                    </div>
                    <div class="cart-item-price">ZMW ${(item.pricePerUnit * item.quantity).toFixed(2)}</div>
                    <button class="remove-item-btn">&times;</button>
                `;
                cartItemsDiv.appendChild(cartItemDiv);
            });
        }
        updateCartSummary();
    }

    // --- Function to update cart summary ---
    function updateCartSummary() {
        let subtotal = cart.reduce((sum, item) => sum + (item.pricePerUnit * item.quantity), 0);
        let total = subtotal + DELIVERY_FEE;

        cartSubtotalSpan.textContent = `ZMW ${subtotal.toFixed(2)}`;
        cartDeliveryFeeSpan.textContent = `ZMW ${DELIVERY_FEE.toFixed(2)}`;
        cartTotalSpan.textContent = `ZMW ${total.toFixed(2)}`;
    }

    // --- Event listener for quantity changes and item removal ---
    cartItemsDiv.addEventListener('click', (event) => {
        const itemId = parseInt(event.target.closest('.cart-item').dataset.itemId);
        let itemIndex = cart.findIndex(item => item.id === itemId);

        if (event.target.classList.contains('increase-quantity')) {
            cart[itemIndex].quantity++;
        } else if (event.target.classList.contains('decrease-quantity')) {
            if (cart[itemIndex].quantity > 1) {
                cart[itemIndex].quantity--;
            }
        } else if (event.target.classList.contains('remove-item-btn')) {
            cart.splice(itemIndex, 1); // Remove item from array
        }

        renderCart(); // Re-render the cart after changes
    });

    cartItemsDiv.addEventListener('change', (event) => {
        if (event.target.classList.contains('quantity-input')) {
            const itemId = parseInt(event.target.closest('.cart-item').dataset.itemId);
            let itemIndex = cart.findIndex(item => item.id === itemId);
            let newQuantity = parseInt(event.target.value);

            if (!isNaN(newQuantity) && newQuantity >= 1) {
                cart[itemIndex].quantity = newQuantity;
            } else {
                // If invalid input, revert to previous valid quantity
                event.target.value = cart[itemIndex].quantity;
            }
            renderCart();
        }
    });


    // --- Checkout Button Action (Placeholder) ---
    checkoutButton.addEventListener('click', () => {
        if (cart.length > 0) {
            alert('Proceeding to checkout! (This is a placeholder action)');
            // In a real app, this would navigate to a checkout page or send data to a backend
            // For now, let's clear the cart after "checkout"
            cart = [];
            renderCart();
        } else {
            alert('Your cart is empty. Please add items before checking out.');
        }
    });

    // Initial render of the cart when the page loads
    renderCart();
});

