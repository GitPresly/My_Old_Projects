document.addEventListener('DOMContentLoaded', () => {
    // --- Burger Menu Toggle ---
    const navToggle = document.querySelector('.nav-toggle');
    const primaryNav = document.getElementById('primary-navigation');

    navToggle.addEventListener('click', () => {
        const isVisible = primaryNav.getAttribute('data-visible') === 'true';
        primaryNav.setAttribute('data-visible', !isVisible);
        navToggle.setAttribute('aria-expanded', !isVisible);
    });

    // --- API Integration: Fetch Products ---
    const productListContainer = document.getElementById('product-list');

    // Може да използвате реален API ключ, ако е необходим
    const API_BASE_URL = 'https://fakestoreapi.com'; // Пример за публично API

    async function fetchProducts() {
        try {
            // Избираме продукти от категориите електроника и бижута за по-добър пример
            const [electronicsResponse, jewelryResponse] = await Promise.all([
                fetch(`${API_BASE_URL}/products/category/electronics?limit=4`),
                fetch(`${API_BASE_URL}/products/category/jewelery?limit=4`)
            ]);

            if (!electronicsResponse.ok || !jewelryResponse.ok) {
                throw new Error(`HTTP error! status: ${electronicsResponse.status || jewelryResponse.status}`);
            }

            const electronicsProducts = await electronicsResponse.json();
            const jewelryProducts = await jewelryResponse.json();
            const products = [...electronicsProducts, ...jewelryProducts]; // Обединяваме резултатите
            displayProducts(products);
        } catch (error) {
            console.error('Грешка при извличане на продукти:', error);
            productListContainer.innerHTML = '<p class="error-message">Неуспешно зареждане на продуктите. Моля, опитайте по-късно.</p>';
        }
    }

    function displayProducts(products) {
        if (!products || products.length === 0) {
            productListContainer.innerHTML = '<p>Няма намерени продукти.</p>';
            return;
        }

        productListContainer.innerHTML = ''; // Изчистване на старото съдържание
        products.forEach(product => {
            const productCard = document.createElement('div');
            productCard.classList.add('product-card');

            const imageUrl = product.image || 'images/placeholder-product.webp'; // Fallback изображение
            const price = product.price ? product.price.toFixed(2) : 'N/A';
            const description = product.description ? product.description.substring(0, 100) + '...' : 'Няма налично описание.'; // Кратко описание

            productCard.innerHTML = `
                <img src="${imageUrl}" alt="${product.title}" loading="lazy">
                <h3>${product.title}</h3>
                <p>${description}</p>
                <p class="price">${price} лв.</p>
                <button class="button primary-button add-to-cart"
                        data-id="${product.id}"
                        data-name="${product.title}"
                        data-price="${product.price}"
                        data-image="${imageUrl}">
                    Добави в кошницата
                </button>
            `;
            productListContainer.appendChild(productCard);
        });

        addAddToCartListeners();
    }

    // --- Shopping Cart Logic (Simple LocalStorage) ---
    const cartModal = document.getElementById('cart-modal');
    const openCartModalButton = document.getElementById('open-cart-modal');
    const closeCartModalButton = document.getElementById('close-cart-modal');
    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartTotalPriceSpan = document.getElementById('cart-total-price');
    const emptyCartMessage = document.getElementById('empty-cart-message');
    const clearCartButton = document.getElementById('clear-cart-button');
    const checkoutButton = document.getElementById('checkout-button');
    const cartItemCountSpan = document.getElementById('cart-item-count'); // Брояч в хедъра

    let cart = JSON.parse(localStorage.getItem('shoppingCart')) || [];

    function updateCartCount() {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartItemCountSpan.textContent = totalItems;
    }

    function saveCart() {
        localStorage.setItem('shoppingCart', JSON.stringify(cart));
        updateCartCount();
        renderCartItems(); // Обновява модалната количка при всяка промяна
    }

    function addAddToCartListeners() {
        const addToCartButtons = document.querySelectorAll('.add-to-cart');
        addToCartButtons.forEach(button => {
            button.addEventListener('click', (event) => {
                const productId = event.target.dataset.id;
                const productName = event.target.dataset.name;
                const productPrice = parseFloat(event.target.dataset.price);
                const productImage = event.target.dataset.image;

                const existingItem = cart.find(item => item.id === productId);

                if (existingItem) {
                    existingItem.quantity++;
                } else {
                    cart.push({
                        id: productId,
                        name: productName,
                        price: productPrice,
                        image: productImage,
                        quantity: 1
                    });
                }
                saveCart();
                // alert(`${productName} добавен в кошницата!`); // Може да премахнете този alert
                openCartModal(); // Отвори модалния прозорец веднага след добавяне
            });
        });
    }

    function renderCartItems() {
        cartItemsContainer.innerHTML = ''; // Изчиства преди рендиране

        if (cart.length === 0) {
            emptyCartMessage.style.display = 'block';
            checkoutButton.disabled = true;
            clearCartButton.disabled = true;
        } else {
            emptyCartMessage.style.display = 'none';
            checkoutButton.disabled = false;
            clearCartButton.disabled = false;

            cart.forEach(item => {
                const cartItemDiv = document.createElement('div');
                cartItemDiv.classList.add('cart-item');
                cartItemDiv.dataset.id = item.id; // Добавяме data-id за по-лесно премахване

                cartItemDiv.innerHTML = `
                    <img src="${item.image}" alt="${item.name}">
                    <div class="cart-item-details">
                        <h4>${item.name}</h4>
                        <p>${item.price.toFixed(2)} лв. x ${item.quantity}</p>
                    </div>
                    <div class="cart-item-controls">
                        <input type="number" value="${item.quantity}" min="1" class="item-quantity">
                        <button class="remove-item-button" data-id="${item.id}">Премахни</button>
                    </div>
                `;
                cartItemsContainer.appendChild(cartItemDiv);
            });
            updateCartTotal();
            addCartItemEventListeners();
        }
    }

    function updateCartTotal() {
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotalPriceSpan.textContent = total.toFixed(2);
    }

    function addCartItemEventListeners() {
        // Слушатели за промяна на количеството
        document.querySelectorAll('.item-quantity').forEach(input => {
            input.addEventListener('change', (event) => {
                const itemId = event.target.closest('.cart-item').dataset.id;
                const newQuantity = parseInt(event.target.value);

                if (newQuantity < 1) { // Ако количеството стане 0 или по-малко, премахваме продукта
                    removeItemFromCart(itemId);
                } else {
                    const item = cart.find(i => i.id === itemId);
                    if (item) {
                        item.quantity = newQuantity;
                        saveCart();
                    }
                }
            });
        });

        // Слушатели за премахване на продукт
        document.querySelectorAll('.remove-item-button').forEach(button => {
            button.addEventListener('click', (event) => {
                const itemId = event.target.dataset.id;
                removeItemFromCart(itemId);
            });
        });
    }

    function removeItemFromCart(id) {
        cart = cart.filter(item => item.id !== id);
        saveCart();
    }

    function clearCart() {
        cart = [];
        saveCart();
    }

    // --- Modal functionality ---
    function openCartModal() {
        cartModal.classList.add('open');
        document.body.style.overflow = 'hidden'; // Предотвратява скрол на основния екран
        renderCartItems(); // Опреснява съдържанието на кошницата при отваряне
    }

    function closeCartModal() {
        cartModal.classList.remove('open');
        document.body.style.overflow = ''; // Възстановява скрола
    }

    openCartModalButton.addEventListener('click', openCartModal);
    closeCartModalButton.addEventListener('click', closeCartModal);

    // Затваряне на модала при клик извън съдържанието
    cartModal.addEventListener('click', (event) => {
        if (event.target === cartModal) {
            closeCartModal();
        }
    });

    // Затваряне на модала при натискане на ESC
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && cartModal.classList.contains('open')) {
            closeCartModal();
        }
    });

    // --- Cart Action Buttons ---
    clearCartButton.addEventListener('click', () => {
        if (confirm('Сигурни ли сте, че искате да изчистите кошницата?')) {
            clearCart();
        }
    });

    checkoutButton.addEventListener('click', () => {
        if (cart.length > 0) {
            alert('Продължаване към плащане! (Тази функция е демо.)');
            // Тук бихте пренасочили потребителя към страница за плащане или изпратили поръчката до API
            clearCart(); // Изчистване на кошницата след "плащане"
            closeCartModal();
        } else {
            alert('Кошницата ви е празна!');
        }
    });


    // --- Contact Form Submission ---
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (event) => {
            event.preventDefault(); // Предотвратява презареждане на страницата

            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;

            console.log('Изпратени данни от формата:', { name, email, message });
            // В реален проект тук бихте изпратили данните към API (напр. fetch POST заявка)
            alert('Вашето съобщение е изпратено успешно!');
            contactForm.reset(); // Изчистване на формата
        });
    }

    // --- Initial Load ---
    fetchProducts(); // Зареждане на продуктите при стартиране
    updateCartCount(); // Актуализиране на брояча на кошницата
});