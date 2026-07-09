document.addEventListener('DOMContentLoaded', () => {
    const cartIconContainer = document.querySelector('.cart-icon-container');
    const cartModal = document.getElementById('cart-modal');
    const closeButton = document.querySelector('.close-button');
    const productList = document.querySelector('.product-list');
    const cartItemsContainer = document.querySelector('.cart-items');
    const cartTotalSpan = document.getElementById('cart-total');
    const cartCountSpan = document.querySelector('.cart-count');
    const checkoutBtn = document.querySelector('.checkout-btn');
    const emptyCartMessage = document.querySelector('.empty-cart-message');
    const continueShoppingBtn = document.querySelector('.continue-shopping-btn');
    const clearCartBtn = document.querySelector('.clear-cart-btn');

    let cart = JSON.parse(localStorage.getItem('shoppingCart')) || []; // Load cart from localStorage

    // Function to save cart to localStorage
    function saveCart() {
        localStorage.setItem('shoppingCart', JSON.stringify(cart));
    }

    // Function to update the cart display in the modal and header
    function updateCartDisplay() {
        cartItemsContainer.innerHTML = ''; // Clear current items
        let total = 0;
        let itemCount = 0;

        if (cart.length === 0) {
            emptyCartMessage.style.display = 'block';
            checkoutBtn.disabled = true;
            clearCartBtn.disabled = true; // Disable clear cart button if empty
        } else {
            emptyCartMessage.style.display = 'none';
            checkoutBtn.disabled = false;
            clearCartBtn.disabled = false; // Enable clear cart button

            cart.forEach(item => {
                const cartItemDiv = document.createElement('div');
                cartItemDiv.classList.add('cart-item');
                cartItemDiv.dataset.id = item.id; // Add data-id for easier targeting

                cartItemDiv.innerHTML = `
                    <img src="${item.img}" alt="${item.name}" class="cart-item-image">
                    <div class="cart-item-details">
                        <span class="item-name">${item.name}</span>
                        <span class="item-price">$${item.price.toFixed(2)}</span>
                    </div>
                    <div class="cart-item-quantity-controls">
                        <button class="quantity-btn decrease-quantity" data-id="${item.id}">-</button>
                        <input type="number" class="item-quantity-input" data-id="${item.id}" value="${item.quantity}" min="1">
                        <button class="quantity-btn increase-quantity" data-id="${item.id}">+</button>
                    </div>
                    <span class="cart-item-subtotal">$${(item.price * item.quantity).toFixed(2)}</span>
                    <button class="remove-from-cart-btn" data-id="${item.id}"><i class="fas fa-trash-alt"></i></button>
                `;
                cartItemsContainer.appendChild(cartItemDiv);
                total += item.price * item.quantity;
                itemCount += item.quantity;
            });
        }
        cartTotalSpan.textContent = total.toFixed(2);
        cartCountSpan.textContent = itemCount; // Update cart icon count
        saveCart(); // Save changes to localStorage
    }

    // Open Cart Modal
    cartIconContainer.addEventListener('click', () => {
        cartModal.style.display = 'flex'; // Use flex to center content
        document.body.style.overflow = 'hidden'; // Prevent scrolling body when modal is open
        updateCartDisplay(); // Ensure cart display is fresh when opened
    });

    // Close Cart Modal (X button)
    closeButton.addEventListener('click', () => {
        cartModal.style.display = 'none';
        document.body.style.overflow = 'auto'; // Re-enable body scrolling
    });

    // Close Cart Modal (Continue Shopping button)
    continueShoppingBtn.addEventListener('click', () => {
        cartModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });

    // Close modal when clicking outside of it
    window.addEventListener('click', (event) => {
        if (event.target === cartModal) {
            cartModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // Add product to cart from product list
    productList.addEventListener('click', (e) => {
        if (e.target.classList.contains('add-to-cart-btn')) {
            const productItem = e.target.closest('.product-item');
            const productId = productItem.dataset.id;
            const productName = productItem.dataset.name;
            const productPrice = parseFloat(productItem.dataset.price);
            const productImg = productItem.dataset.img;

            const existingItem = cart.find(item => item.id === productId);

            if (existingItem) {
                existingItem.quantity++;
            } else {
                cart.push({
                    id: productId,
                    name: productName,
                    price: productPrice,
                    quantity: 1,
                    img: productImg
                });
            }
            updateCartDisplay();
        }
    });

    // Handle quantity changes and removal from cart within the modal
    cartItemsContainer.addEventListener('click', (e) => {
        const target = e.target;
        const productId = target.dataset.id || target.closest('button')?.dataset.id; // For trash icon

        if (!productId) return; // Exit if no product ID is found

        const itemIndex = cart.findIndex(item => item.id === productId);
        if (itemIndex === -1) return; // Exit if item not found in cart

        // Increase quantity
        if (target.classList.contains('increase-quantity')) {
            cart[itemIndex].quantity++;
        }
        // Decrease quantity
        else if (target.classList.contains('decrease-quantity')) {
            if (cart[itemIndex].quantity > 1) {
                cart[itemIndex].quantity--;
            } else {
                // If quantity drops to 0, remove the item
                cart.splice(itemIndex, 1);
            }
        }
        // Remove item entirely
        else if (target.classList.contains('remove-from-cart-btn') || target.closest('.remove-from-cart-btn')) {
            cart.splice(itemIndex, 1);
        }
        updateCartDisplay();
    });

    // Handle direct quantity input change
    cartItemsContainer.addEventListener('change', (e) => {
        if (e.target.classList.contains('item-quantity-input')) {
            const productId = e.target.dataset.id;
            let newQuantity = parseInt(e.target.value);

            if (isNaN(newQuantity) || newQuantity < 1) {
                newQuantity = 1; // Default to 1 if invalid input
            }

            const itemIndex = cart.findIndex(item => item.id === productId);
            if (itemIndex > -1) {
                cart[itemIndex].quantity = newQuantity;
                if (cart[itemIndex].quantity === 0) {
                    cart.splice(itemIndex, 1); // Remove if quantity becomes 0
                }
            }
            updateCartDisplay();
        }
    });

    // Clear entire cart
    clearCartBtn.addEventListener('click', () => {
        if (confirm('Сигурни ли сте, че искате да изчистите цялата количка?')) {
            cart = [];
            updateCartDisplay();
        }
    });

    // Initial display of the cart when the page loads
    updateCartDisplay();
});