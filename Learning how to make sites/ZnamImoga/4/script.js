document.addEventListener('DOMContentLoaded', () => {
    // --- DOM Elements ---
    const themeToggle = document.getElementById('theme-toggle');
    const favoritesIconContainer = document.querySelector('.favorites-icon-container');
    const favoritesModal = document.getElementById('favorites-modal');
    const assetDetailsModal = document.getElementById('asset-details-modal');
    const closeButtons = document.querySelectorAll('.close-button');
    const galleryGrid = document.querySelector('.gallery-grid');
    const favoritesItemsContainer = document.querySelector('.favorites-items');
    const favoritesCountSpan = document.querySelector('.favorites-count');
    const emptyFavoritesMessage = document.querySelector('.empty-favorites-message');
    const continueBrowseBtn = document.querySelector('.continue-Browse-btn');
    const clearFavoritesBtn = document.querySelector('.clear-favorites-btn');
    const notificationArea = document.getElementById('notification-area');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const loadMoreBtn = document.getElementById('load-more-btn');

    // Asset Details Modal Elements
    const assetDetailsImage = assetDetailsModal.querySelector('.asset-details-image');
    const assetDetailsName = assetDetailsModal.querySelector('.asset-details-name');
    const assetDetailsCategory = assetDetailsModal.querySelector('.asset-details-category');
    const assetDetailsDescription = assetDetailsModal.querySelector('.asset-details-description');
    const assetTagsContainer = assetDetailsModal.querySelector('.asset-tags');
    const addAssetToFavoritesDetailsBtn = assetDetailsModal.querySelector('.add-to-favorites-details-btn');
    const downloadBtn = assetDetailsModal.querySelector('.download-btn');

    // --- Data (Digital Assets) ---
    const allAssets = [{
        id: 'd1',
        name: 'Vector Art: Galaxy',
        category: 'art',
        tags: ['vector', 'space', 'illustration', 'galaxy'],
        img: 'assets/images/digital-art1.jpg',
        description: 'Зашеметяващо векторно изкуство, изобразяващо мистична галактика. Идеално за фон на уебсайтове или печат.'
    },
    {
        id: 'd2',
        name: 'UI Kit: Dashboard',
        category: 'ui',
        tags: ['ui', 'dashboard', 'template', 'web', 'design'],
        img: 'assets/images/digital-art2.jpg',
        description: 'Модерен UI кит за админ панели и табла за управление. Включва множество компоненти и е лесен за персонализиране.'
    },
    {
        id: 'd3',
        name: 'Nature Photography: Forest',
        category: 'photography',
        tags: ['photography', 'nature', 'forest', 'landscape', 'green'],
        img: 'assets/images/digital-art3.jpg',
        description: 'Висококачествена снимка на спокойна горска сцена. Идеална за фотографски проекти или блог постове.'
    },
    {
        id: 'd4',
        name: 'Custom Font: Elegance',
        category: 'typography',
        tags: ['font', 'typography', 'serif', 'elegant'],
        img: 'assets/images/digital-art4.jpg',
        description: 'Уникален серифен шрифт, създаден за елегантност и четливост. Подходящ за заглавия и брандиране.'
    },
    {
        id: 'd5',
        name: 'Abstract Painting',
        category: 'art',
        tags: ['abstract', 'painting', 'colorful', 'digital'],
        img: 'assets/images/digital-art5.jpg',
        description: 'Ярко и динамично абстрактно изкуство, което добавя цвят и енергия към всеки проект.'
    },
    {
        id: 'd6',
        name: 'Mobile App Mockup',
        category: 'ui',
        tags: ['ui', 'mobile', 'app', 'mockup', 'ios'],
        img: 'assets/images/digital-art6.jpg',
        description: 'Реалистичен макет на мобилно приложение за представяне на вашите UI/UX дизайни.'
    },
    {
        id: 'd7',
        name: 'Urban Photography: City Lights',
        category: 'photography',
        tags: ['photography', 'city', 'lights', 'urban', 'night'],
        img: 'assets/images/digital-art7.jpg',
        description: 'Завладяваща снимка на градски пейзаж през нощта, улавяща красотата на светлините.'
    },
    {
        id: 'd8',
        name: 'Handwritten Font: Creative Script',
        category: 'typography',
        tags: ['font', 'handwritten', 'script', 'creative'],
        img: 'assets/images/digital-art8.jpg',
        description: 'Топъл и дружелюбен ръкописен шрифт, идеален за творчески проекти и лични блогове.'
    },
    {
        id: 'd9',
        name: 'Fantasy Landscape',
        category: 'art',
        tags: ['fantasy', 'landscape', 'digital painting', 'magic'],
        img: 'assets/images/digital-art1.jpg', // Re-using for demo
        description: 'Епичен фентъзи пейзаж, изпълнен с магически елементи и наситени цветове.'
    },
    {
        id: 'd10',
        name: 'Clean Portfolio Template',
        category: 'ui',
        tags: ['template', 'portfolio', 'clean', 'minimalist', 'web'],
        img: 'assets/images/digital-art2.jpg', // Re-using for demo
        description: 'Изчистен и минималистичен уеб шаблон за представяне на вашето портфолио.'
    },
    ];

    let currentFavorites = JSON.parse(localStorage.getItem('digitalShowcaseFavorites')) || [];
    let displayedAssets = [];
    const assetsPerPage = 6; // How many assets to load at once
    let currentAssetIndex = 0;


    // --- Helper Functions ---

    // Function to save favorites to localStorage
    function saveFavorites() {
        localStorage.setItem('digitalShowcaseFavorites', JSON.stringify(currentFavorites));
    }

    // Function to show a notification
    function showNotification(message, type = 'success') {
        const notificationDiv = document.createElement('div');
        notificationDiv.classList.add('notification', type);
        notificationDiv.innerHTML = `<i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i> ${message}`;
        notificationArea.appendChild(notificationDiv);

        notificationDiv.addEventListener('animationend', () => {
            notificationDiv.remove();
        });
    }

    // --- Theme Toggle ---
    function toggleTheme() {
        document.body.classList.toggle('dark-mode');
        const isDarkMode = document.body.classList.contains('dark-mode');
        localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
        themeToggle.querySelector('i').className = isDarkMode ? 'fas fa-sun' : 'fas fa-moon';
    }

    // Apply saved theme on load
    const savedTheme = localStorage.getItem('theme') || 'light';
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        themeToggle.querySelector('i').className = 'fas fa-sun';
    } else {
        document.body.classList.remove('dark-mode');
        themeToggle.querySelector('i').className = 'fas fa-moon';
    }
    themeToggle.addEventListener('click', toggleTheme);


    // --- Asset Rendering & Filtering ---
    function renderAssets(assetsToRender) {
        // Clear grid only if it's the first load or a new filter applied
        if (currentAssetIndex === 0 || assetsToRender === allAssets) {
            galleryGrid.innerHTML = '';
            displayedAssets = [];
        }

        const startIndex = currentAssetIndex;
        const endIndex = Math.min(startIndex + assetsPerPage, assetsToRender.length);

        if (startIndex >= assetsToRender.length) {
            loadMoreBtn.style.display = 'none'; // Hide button if all assets are loaded
            return;
        }

        for (let i = startIndex; i < endIndex; i++) {
            const asset = assetsToRender[i];
            const assetCard = document.createElement('div');
            assetCard.classList.add('gallery-item');
            assetCard.dataset.id = asset.id;

            // Check if this asset is already in favorites
            const isFavorite = currentFavorites.some(fav => fav.id === asset.id);

            assetCard.innerHTML = `
                <img src="${asset.img}" alt="${asset.name}" class="gallery-item-image">
                <div class="gallery-item-info">
                    <h3>${asset.name}</h3>
                    <p>${asset.category.charAt(0).toUpperCase() + asset.category.slice(1)}</p>
                    <button class="btn add-to-favorites-btn ${isFavorite ? 'active' : ''}" data-id="${asset.id}">
                        <i class="fas fa-heart"></i> ${isFavorite ? 'В любими' : 'Добави в любими'}
                    </button>
                </div>
            `;
            galleryGrid.appendChild(assetCard);
            displayedAssets.push(asset); // Add to currently displayed assets
        }

        currentAssetIndex = endIndex; // Update index for next load
        if (currentAssetIndex >= assetsToRender.length) {
            loadMoreBtn.style.display = 'none'; // Hide button if all assets loaded
        } else {
            loadMoreBtn.style.display = 'block'; // Show button
        }
    }

    function applyFilter() {
        const activeFilter = document.querySelector('.filter-btn.active').dataset.filter;
        let filtered = [];

        if (activeFilter === 'all') {
            filtered = allAssets;
        } else {
            filtered = allAssets.filter(asset => asset.category === activeFilter);
        }

        currentAssetIndex = 0; // Reset index for new filter
        renderAssets(filtered); // Re-render with filtered assets
    }

    // --- Favorites Functions ---

    function updateFavoritesDisplay() {
        favoritesItemsContainer.innerHTML = '';
        if (currentFavorites.length === 0) {
            emptyFavoritesMessage.style.display = 'block';
            clearFavoritesBtn.disabled = true;
        } else {
            emptyFavoritesMessage.style.display = 'none';
            clearFavoritesBtn.disabled = false;

            currentFavorites.forEach(item => {
                const favItemDiv = document.createElement('div');
                favItemDiv.classList.add('favorites-item');
                favItemDiv.dataset.id = item.id;

                favItemDiv.innerHTML = `
                    <img src="${item.img}" alt="${item.name}" class="favorites-item-image">
                    <div class="favorites-item-details">
                        <span class="item-name">${item.name}</span>
                        <span class="item-category">${item.category.charAt(0).toUpperCase() + item.category.slice(1)}</span>
                    </div>
                    <button class="remove-from-favorites-btn" data-id="${item.id}" title="Премахни от любими">
                        <i class="fas fa-times-circle"></i>
                    </button>
                `;
                favoritesItemsContainer.appendChild(favItemDiv);
            });
        }
        favoritesCountSpan.textContent = currentFavorites.length;
        saveFavorites();
    }

    function toggleFavorite(assetId) {
        const asset = allAssets.find(a => a.id === assetId);
        if (!asset) return;

        const isFavorite = currentFavorites.some(fav => fav.id === assetId);
        if (isFavorite) {
            currentFavorites = currentFavorites.filter(fav => fav.id !== assetId);
            showNotification(`${asset.name} премахнат от любими.`, 'error');
        } else {
            currentFavorites.push(asset);
            showNotification(`${asset.name} добавен в любими!`, 'success');
        }
        updateFavoritesDisplay();
        // Update button text on product card if visible
        const cardButton = document.querySelector(`.product-card[data-id="${assetId}"] .add-to-favorites-btn`);
        if (cardButton) {
            if (isFavorite) {
                cardButton.classList.remove('active');
                cardButton.innerHTML = `<i class="fas fa-heart"></i> Добави в любими`;
            } else {
                cardButton.classList.add('active');
                cardButton.innerHTML = `<i class="fas fa-heart"></i> В любими`;
            }
        }
        // Update button text on details modal if open
        if (assetDetailsModal.classList.contains('active') && addAssetToFavoritesDetailsBtn.dataset.id === assetId) {
            addAssetToFavoritesDetailsBtn.innerHTML = `<i class="fas fa-heart"></i> ${!isFavorite ? 'В любими' : 'Добави в любими'}`;
        }
    }

    // --- Modal Management ---

    function openModal(modalElement) {
        modalElement.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeModal(modalElement) {
        modalElement.classList.remove('active');
        setTimeout(() => {
            document.body.style.overflow = 'auto';
        }, 300);
    }

    // --- Event Listeners ---

    // Open Favorites Modal
    favoritesIconContainer.addEventListener('click', () => {
        openModal(favoritesModal);
        updateFavoritesDisplay(); // Ensure display is updated when opened
    });

    // Close Modals
    closeButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const modalDataset = e.target.closest('.close-button').dataset.modal;
            const modalToClose = modalDataset === 'favorites' ? favoritesModal : assetDetailsModal;
            closeModal(modalToClose);
        });
    });

    // Close modal when clicking outside of it
    window.addEventListener('click', (event) => {
        if (event.target === favoritesModal) {
            closeModal(favoritesModal);
        }
        if (event.target === assetDetailsModal) {
            closeModal(assetDetailsModal);
        }
    });

    // Toggle favorite from gallery grid or add to favorites button
    galleryGrid.addEventListener('click', (e) => {
        const galleryItem = e.target.closest('.gallery-item');
        if (!galleryItem) return;

        const assetId = galleryItem.dataset.id;

        if (e.target.classList.contains('add-to-favorites-btn') || e.target.closest('.add-to-favorites-btn')) {
            toggleFavorite(assetId);
        } else {
            // Open asset details modal if click is on card but not on favorite button
            const asset = allAssets.find(a => a.id === assetId);
            if (asset) {
                assetDetailsImage.src = asset.img;
                assetDetailsName.textContent = asset.name;
                assetDetailsCategory.textContent = asset.category.charAt(0).toUpperCase() + asset.category.slice(1);
                assetDetailsDescription.textContent = asset.description;
                assetTagsContainer.innerHTML = ''; // Clear existing tags
                asset.tags.forEach(tag => {
                    const tagSpan = document.createElement('span');
                    tagSpan.classList.add('tag');
                    tagSpan.textContent = tag;
                    assetTagsContainer.appendChild(tagSpan);
                });

                // Update favorite button in details modal
                const isFavoriteInDetails = currentFavorites.some(fav => fav.id === assetId);
                addAssetToFavoritesDetailsBtn.dataset.id = asset.id;
                addAssetToFavoritesDetailsBtn.innerHTML = `<i class="fas fa-heart"></i> ${isFavoriteInDetails ? 'В любими' : 'Добави в любими'}`;
                addAssetToFavoritesDetailsBtn.classList.toggle('active', isFavoriteInDetails);

                openModal(assetDetailsModal);
            }
        }
    });

    // Toggle favorite from details modal
    addAssetToFavoritesDetailsBtn.addEventListener('click', (e) => {
        const assetId = e.target.dataset.id;
        toggleFavorite(assetId);
        // Do NOT close modal, allow user to continue viewing details
    });

    // Remove from favorites from favorites modal
    favoritesItemsContainer.addEventListener('click', (e) => {
        const removeBtn = e.target.closest('.remove-from-favorites-btn');
        if (!removeBtn) return;

        const assetIdToRemove = removeBtn.dataset.id;
        toggleFavorite(assetIdToRemove); // Use toggle to remove it
    });

    // Clear all favorites
    clearFavoritesBtn.addEventListener('click', () => {
        if (confirm('Сигурни ли сте, че искате да изчистите всички любими активи?')) {
            currentFavorites = [];
            updateFavoritesDisplay();
            renderAssets(allAssets); // Re-render gallery to update button states
            showNotification('Любимите активи са изчистени!', 'error');
        }
    });

    // Continue Browse button in favorites modal
    continueBrowseBtn.addEventListener('click', () => {
        closeModal(favoritesModal);
    });

    // Filter button click handler
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            applyFilter();
        });
    });

    // Load More Assets
    loadMoreBtn.addEventListener('click', () => {
        const activeFilter = document.querySelector('.filter-btn.active').dataset.filter;
        let filtered = [];
        if (activeFilter === 'all') {
            filtered = allAssets;
        } else {
            filtered = allAssets.filter(asset => asset.category === activeFilter);
        }
        renderAssets(filtered);
    });

    // Dummy download button
    downloadBtn.addEventListener('click', () => {
        showNotification('Демо изтеглянето не е налично в тази версия.', 'error');
    });

    // --- Initial Load ---
    renderAssets(allAssets); // Initial render of all assets
    updateFavoritesDisplay(); // Initial display of favorites (loads from localStorage)
});