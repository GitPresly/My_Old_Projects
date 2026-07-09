document.addEventListener('DOMContentLoaded', () => {
    // --- DOM Elements ---
    const cartIconContainer = document.querySelector('.cart-icon-container');
    const cartModal = document.getElementById('cart-modal');
    const productDetailsModal = document.getElementById('product-details-modal');
    const closeButtons = document.querySelectorAll('.close-button'); // Select all close buttons
    const productGrid = document.querySelector('.product-grid');
    const cartItemsContainer = document.querySelector('.cart-items');
    const cartTotalSpan = document.getElementById('cart-total');
    const cartCountSpan = document.querySelector('.cart-count');
    const checkoutBtn = document.querySelector('.checkout-btn');
    const emptyCartMessage = document.querySelector('.empty-cart-message');
    const continueShoppingBtn = document.querySelector('.continue-shopping-btn');
    const clearCartBtn = document.querySelector('.clear-cart-btn');
    const notificationArea = document.getElementById('notification-area');

    // Product Details Modal Elements
    const productDetailsImage = productDetailsModal.querySelector('.product-details-image');
    const productDetailsName = productDetailsModal.querySelector('.product-details-name');
    const productDetailsDescription = productDetailsModal.querySelector('.product-details-description');
    const productDetailsPrice = productDetailsModal.querySelector('.product-details-price');
    const addProductToCartDetailsBtn = productDetailsModal.querySelector('.add-to-cart-details-btn');

    // --- Data (Products) ---
    const products = [{
        id: 'p1',
        name: 'Висококачествени слушалки',
        price: 79.99,
        img: 'images/product1.jpg',
        description: 'Насладете се на кристално чист звук и дълбок бас с нашите висококачествени слушалки. Идеален избор за музика, гейминг и разговори.'
    },
    {
        id: 'p2',
        name: 'Мощен геймърски лаптоп',
        price: 1499.00,
        img: 'images/product2.jpg',
        description: 'Потопете се в света на игрите с този мощен геймърски лаптоп. Снабден с последно поколение процесор и видео карта.'
    },
    {
        id: 'p3',
        name: 'Елегантна смарт гривна',
        price: 49.50,
        img: 'images/product3.jpg',
        description: 'Следете здравето и активността си с елегантната смарт гривна. Идеална за спорт и ежедневие.'
    },
    {
        id: 'p4',
        name: 'Безжична оптична мишка',
        price: 25.00,
        img: 'images/product4.jpg',
        description: 'Прецизност и комфорт в едно. Тази безжична мишка е идеална за работа и забавление.'
    },
    {
        id: 'p5',
        name: 'Механична клавиатура RGB',
        price: 110.00,
        img: 'images/product5.jpg',
        description: 'Изживейте ново ниво на писане и гейминг с тази механична клавиатура с пълно RGB осветление.'
    },
    {
        id: 'p6',
        name: 'Портативна Bluetooth колонка',
        price: 65.00,
        img: 'images/product6.jpg',
        description: 'Вземете музиката си навсякъде. Мощен звук и дълъг живот на батерията в компактен дизайн.'
    },
    ];

    let cart = JSON.parse(localStorage.getItem('shoppingCart')) || []; // Load cart from localStorage

    // --- Helper Functions ---

    // Function to save cart to localStorage
    function saveCart() {
        localStorage.setItem('shoppingCart', JSON.stringify(cart));
    }

    // Function to show a notification
    function showNotification(message, type = 'success') {
        const notificationDiv = document.createElement('div');
        notificationDiv.classList.add('notification', type);
        notificationDiv.innerHTML = `<i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i> ${message}`;
        notificationArea.appendChild(notificationDiv);

        // Remove the notification after its animation ends
        notificationDiv.addEventListener('animationend', () => {
            notificationDiv.remove();
        });
    }

    // --- Product Rendering ---
    function renderProducts() {
        productGrid.innerHTML = ''; // Clear existing products
        products.forEach(product => {
            const productCard = document.createElement('div');
            productCard.classList.add('product-card');
            productCard.dataset.id = product.id; // Store product ID

            productCard.innerHTML = `
                <img src="${product.img}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>${product.description.substring(0, 70)}...</p>
                <span class="price">$${product.price.toFixed(2)}</span>
                <button class="btn btn-primary add-to-cart-btn" data-id="${product.id}">
                    <i class="fas fa-cart-plus"></i> Добави в количката
                </button>
            `;
            productGrid.appendChild(productCard);
        });
    }

    // --- Cart Functions ---

    // Function to update the cart display in the modal and header
    function updateCartDisplay() {
        cartItemsContainer.innerHTML = ''; // Clear current items
        let total = 0;
        let itemCount = 0;

        if (cart.length === 0) {
            emptyCartMessage.style.display = 'block';
            checkoutBtn.disabled = true;
            clearCartBtn.disabled = true;
        } else {
            emptyCartMessage.style.display = 'none';
            checkoutBtn.disabled = false;
            clearCartBtn.disabled = false;

            cart.forEach(item => {
                const cartItemDiv = document.createElement('div');
                cartItemDiv.classList.add('cart-item');
                cartItemDiv.dataset.id = item.id;

                cartItemDiv.innerHTML = `
                    <img src="${item.img}" alt="${item.name}" class="cart-item-image">
                    <div class="cart-item-details">
                        <span class="item-name">${item.name}</span>
                        <span class="item-price">$${item.price.toFixed(2)}</span>
                    </div>
                    <div class="cart-item-quantity-controls">
                        <button class="quantity-btn decrease-quantity" data-id="${item.id}"><i class="fas fa-minus"></i></button>
                        <input type="number" class="item-quantity-input" data-id="${item.id}" value="${item.quantity}" min="1">
                        <button class="quantity-btn increase-quantity" data-id="${item.id}"><i class="fas fa-plus"></i></button>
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
        cartCountSpan.textContent = itemCount;
        saveCart(); // Save changes to localStorage
    }

    // Add product to cart
    function addToCart(productId, quantity = 1) {
        const productToAdd = products.find(p => p.id === productId);
        if (!productToAdd) {
            showNotification('Продуктът не е намерен!', 'error');
            return;
        }

        const existingItem = cart.find(item => item.id === productId);

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.push({
                id: productToAdd.id,
                name: productToAdd.name,
                price: productToAdd.price,
                img: productToAdd.img,
                quantity: quantity
            });
        }
        updateCartDisplay();
        showNotification(`${productToAdd.name} добавен в количката!`);
    }

    // --- Modal Management ---

    function openModal(modalElement) {
        modalElement.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent scrolling body
    }

    function closeModal(modalElement) {
        modalElement.classList.remove('active');
        // Delay overflow auto to allow transition to finish
        setTimeout(() => {
            document.body.style.overflow = 'auto';
        }, 300);
    }

    // --- Event Listeners ---

    // Open Cart Modal
    cartIconContainer.addEventListener('click', () => {
        openModal(cartModal);
        updateCartDisplay(); // Ensure cart is up-to-date when opened
    });

    // Close Modals
    closeButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const modalToClose = e.target.dataset.modal === 'cart' ? cartModal : productDetailsModal;
            closeModal(modalToClose);
        });
    });

    // Close modal when clicking outside of it
    window.addEventListener('click', (event) => {
        if (event.target === cartModal) {
            closeModal(cartModal);
        }
        if (event.target === productDetailsModal) {
            closeModal(productDetailsModal);
        }
    });

    // Add product to cart from product list click (delegation)
    productGrid.addEventListener('click', (e) => {
        const productCard = e.target.closest('.product-card');
        if (!productCard) return; // Not a product card click

        const productId = productCard.dataset.id;

        if (e.target.classList.contains('add-to-cart-btn') || e.target.closest('.add-to-cart-btn')) {
            addToCart(productId);
        } else {
            // Open product details modal if click is on card but not on add to cart button
            const product = products.find(p => p.id === productId);
            if (product) {
                productDetailsImage.src = product.img;
                productDetailsName.textContent = product.name;
                productDetailsDescription.textContent = product.description;
                productDetailsPrice.textContent = `$${product.price.toFixed(2)}`;
                addProductToCartDetailsBtn.dataset.id = product.id; // Set ID for adding to cart
                openModal(productDetailsModal);
            }
        }
    });

    // Add product to cart from details modal
    addProductToCartDetailsBtn.addEventListener('click', (e) => {
        const productId = e.target.dataset.id;
        addToCart(productId);
        closeModal(productDetailsModal); // Close details modal after adding to cart
    });


    // Handle quantity changes and removal from cart within the modal (delegation)
    cartItemsContainer.addEventListener('click', (e) => {
        const target = e.target;
        // Find the closest button or the button itself with a data-id
        const btn = target.closest('button');
        if (!btn) return; // Not a button click

        const productId = btn.dataset.id;
        if (!productId) return; // No product ID found on the button

        const itemIndex = cart.findIndex(item => item.id === productId);
        if (itemIndex === -1) return; // Item not found in cart

        // Increase quantity
        if (btn.classList.contains('increase-quantity')) {
            cart[itemIndex].quantity++;
        }
        // Decrease quantity
        else if (btn.classList.contains('decrease-quantity')) {
            if (cart[itemIndex].quantity > 1) {
                cart[itemIndex].quantity--;
            } else {
                // If quantity drops to 0, remove the item
                cart.splice(itemIndex, 1);
                showNotification('Продукт премахнат от количката.', 'error');
            }
        }
        // Remove item entirely
        else if (btn.classList.contains('remove-from-cart-btn')) {
            cart.splice(itemIndex, 1);
            showNotification('Продукт премахнат от количката.', 'error');
        }
        updateCartDisplay();
    });

    // Handle direct quantity input change in cart
    cartItemsContainer.addEventListener('change', (e) => {
        if (e.target.classList.contains('item-quantity-input')) {
            const productId = e.target.dataset.id;
            let newQuantity = parseInt(e.target.value);

            if (isNaN(newQuantity) || newQuantity < 1) {
                newQuantity = 1; // Default to 1 if invalid input
                e.target.value = 1; // Correct the input field
            }

            const itemIndex = cart.findIndex(item => item.id === productId);
            if (itemIndex > -1) {
                cart[itemIndex].quantity = newQuantity;
                if (cart[itemIndex].quantity === 0) {
                    cart.splice(itemIndex, 1); // Remove if quantity becomes 0
                    showNotification('Продукт премахнат от количката.', 'error');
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
            showNotification('Количката е изчистена!', 'error');
        }
    });

    // Continue Shopping button
    continueShoppingBtn.addEventListener('click', () => {
        closeModal(cartModal);
    });

    // Checkout button (dummy functionality)
    checkoutBtn.addEventListener('click', () => {
        if (cart.length > 0) {
            showNotification('Поръчката е приета! Благодарим ви!', 'success');
            cart = []; // Clear cart after "checkout"
            updateCartDisplay();
            closeModal(cartModal);
        } else {
            showNotification('Вашата количка е празна.', 'error');
        }
    });

    // --- Initial Load ---
    renderProducts(); // Render products when the page loads
    updateCartDisplay(); // Initial display of the cart (loads from localStorage)
});