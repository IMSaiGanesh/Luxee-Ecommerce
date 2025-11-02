
// ===== PRODUCT DATA =====
const products = [
            { id: 1, name: 'Premium Leather Jacket', category: 'mens', price: 299.99, oldPrice: 399.99, rating: 4.8, reviews: 124, badge: 'NEW', badgeType: 'new', emoji: '' },
            { id: 2, name: 'Classic White Sneakers', category: 'footwear', price: 129.99, oldPrice: null, rating: 4.9, reviews: 256, badge: 'BESTSELLER', badgeType: '', emoji: '' },
            { id: 3, name: 'Luxury Watch', category: 'accessories', price: 499.99, oldPrice: 699.99, rating: 4.7, reviews: 89, badge: 'SALE', badgeType: 'sale', emoji: '' },
            { id: 4, name: 'Designer Sunglasses', category: 'accessories', price: 199.99, oldPrice: null, rating: 4.6, reviews: 145, badge: null, badgeType: '', emoji: '' },
            { id: 5, name: 'Casual Denim Jeans', category: 'mens', price: 89.99, oldPrice: 129.99, rating: 4.5, reviews: 312, badge: 'SALE', badgeType: 'sale', emoji: '' },
            { id: 6, name: 'Cotton T-Shirt Pack', category: 'mens', price: 49.99, oldPrice: null, rating: 4.8, reviews: 428, badge: 'BESTSELLER', badgeType: '', emoji: '' },
            { id: 7, name: 'Leather Handbag', category: 'womens', price: 249.99, oldPrice: null, rating: 4.9, reviews: 189, badge: 'NEW', badgeType: 'new', emoji: '' },
            { id: 8, name: 'Winter Wool Coat', category: 'womens', price: 349.99, oldPrice: 449.99, rating: 4.9, reviews: 93, badge: 'SALE', badgeType: 'sale', emoji: '' },
            { id: 9, name: 'Running Shoes', category: 'footwear', price: 159.99, oldPrice: null, rating: 4.7, reviews: 278, badge: 'BESTSELLER', badgeType: '', emoji: '' },
            { id: 10, name: 'Silk Scarf', category: 'womens', price: 79.99, oldPrice: null, rating: 4.6, reviews: 156, badge: null, badgeType: '', emoji: '' },
            { id: 11, name: 'Leather Belt', category: 'accessories', price: 59.99, oldPrice: 89.99, rating: 4.5, reviews: 203, badge: 'SALE', badgeType: 'sale', emoji: '' },
            { id: 12, name: 'Summer Dress', category: 'womens', price: 129.99, oldPrice: null, rating: 4.8, reviews: 167, badge: 'NEW', badgeType: 'new', emoji: '' },
        ];

        // ===== CART STATE =====
        let cart = [];
        let currentFilter = 'all';

        // ===== INITIALIZE =====
document.addEventListener('DOMContentLoaded', function() {
            renderProducts();
            setupScrollAnimations();
            setupNavbar();
            setupScrollTop();
        });

        // ===== RENDER PRODUCTS =====
function renderProducts(filter = 'all') {
            const grid = document.getElementById('productsGrid');
            const filteredProducts = filter === 'all' 
                ? products 
                : products.filter(p => p.category === filter || (filter === 'sale' && p.oldPrice));

            grid.innerHTML = filteredProducts.map(product => `
                <div class="product-card reveal-scale" data-category="${product.category}">
                    <div class="product-image">
                        ${product.badge ? `<div class="product-badge ${product.badgeType}">${product.badge}</div>` : ''}
                        <div class="product-actions">
                            <button class="action-btn" onclick="addToCart(${product.id})" title="Add to Cart">🛒</button>
                            <button class="action-btn" onclick="addToWishlist(${product.id})" title="Add to Wishlist">❤️</button>
                            <button class="action-btn" onclick="quickView(${product.id})" title="Quick View">👁️</button>
                        </div>
                        <img src="product-${product.id}.jpg" alt="${product.name}" style="width: 100%; height: 100%; object-fit: cover;">
                        
                    </div>
                    <div class="product-info">
                        <div class="product-category">${product.category.toUpperCase()}</div>
                        <h3 class="product-name">${product.name}</h3>
                        <div class="product-rating">
                            <span class="stars">⭐⭐⭐⭐⭐</span>
                            <span class="rating-count">(${product.reviews})</span>
                        </div>
                        <div class="product-price">
                            <span class="current-price">${product.price.toFixed(2)}</span>
                            ${product.oldPrice ? `<span class="old-price">${product.oldPrice.toFixed(2)}</span>` : ''}
                        </div>
                        <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
                    </div>
                </div>
            `).join('');

            // Re-trigger scroll animations for new products
            setTimeout(setupScrollAnimations, 100);
 }

        // ===== FILTER PRODUCTS FUNCTION =====
function filterProducts(category) {
    currentFilter = category;
    
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.textContent.toLowerCase().includes(category) || 
            (category === 'all' && btn.textContent === 'All Products') ||
            (category === 'sale' && btn.textContent === 'Sale')) {
            btn.classList.add('active');
        }
    });
    
    // If "All Products" clicked
    if (category === 'all') {
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector('.filter-btn').classList.add('active');
    }
    
    // Render filtered products
    renderProducts(category);
    
// Show notification
const categoryNames = {
        'all': 'All Products',
        'mens': "Men's Collection",
        'womens': "Women's Collection",
        'accessories': 'Accessories',
        'footwear': 'Footwear',
        'sale': 'Sale Items'
    };
    showNotification(`Showing ${categoryNames[category]}`);
}

// ===== SCROLL TO PRODUCTS SECTION =====
function scrollToProducts() {
    const productsSection = document.getElementById('shop');
    if (productsSection) {
        const offsetTop = productsSection.offsetTop - 100;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

// ===== ADD TO CART =====
function addToCart(productId) {
            const product = products.find(p => p.id === productId);
            const existingItem = cart.find(item => item.id === productId);

            if (existingItem) {
                existingItem.quantity++;
            } else {
                cart.push({ ...product, quantity: 1 });
            }

            updateCart();
            showNotification(`${product.name} added to cart!`, '✓');
            
            // Add pulse animation to cart icon
            const cartBadge = document.getElementById('cartCount');
            cartBadge.style.animation = 'none';
            setTimeout(() => {
                cartBadge.style.animation = 'pulse 2s infinite';
            }, 10);
}

// ===== UPDATE CART =====
function updateCart() {
            const cartCount = document.getElementById('cartCount');
            const cartItemCount = document.getElementById('cartItemCount');
            const cartItems = document.getElementById('cartItems');
            const cartSubtotal = document.getElementById('cartSubtotal');
            const cartShipping = document.getElementById('cartShipping');
            const cartTotal = document.getElementById('cartTotal');
            const cartFooter = document.getElementById('cartFooter');

            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
            const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            const shipping = subtotal >= 100 ? 0 : 10;
            const total = subtotal + shipping;

            cartCount.textContent = totalItems;
            cartItemCount.textContent = totalItems;

            if (cart.length === 0) {
                cartItems.innerHTML = `
                    <div class="cart-empty">
                        <div class="cart-empty-icon">🛒</div>
                        <p>Your cart is empty</p>
                        <p style="font-size: 0.9rem; margin-top: 0.5rem;">Start shopping to add items</p>
                    </div>
                `;
                cartFooter.style.display = 'none';
            } else {
                cartItems.innerHTML = cart.map(item => `
                    <div class="cart-item">
                        <div class="cart-item-img">${products.find(p => p.id === item.id).img}</div>
                        <div class="cart-item-info">
                            <div class="cart-item-name">${item.name}</div>
                            <div class="cart-item-price">${item.price.toFixed(2)}</div>
                            <div class="quantity-control">
                                <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                                <span>${item.quantity}</span>
                                <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                                <button class="qty-btn remove-btn" onclick="removeFromCart(${item.id})">🗑️</button>
                            </div>
                        </div>
                    </div>
                `).join('');
                
                cartSubtotal.textContent = `${subtotal.toFixed(2)}`;
                cartShipping.textContent = shipping === 0 ? 'Free' : `${shipping.toFixed(2)}`;
                cartTotal.textContent = `${total.toFixed(2)}`;
                cartFooter.style.display = 'block';
            }
}

// ===== UPDATE QUANTITY =====
function updateQuantity(productId, change) {
            const item = cart.find(item => item.id === productId);
            if (item) {
                item.quantity += change;
                if (item.quantity <= 0) {
                    removeFromCart(productId);
                } else {
                    updateCart();
                }
            }
}



// ===== REMOVE FROM CART =====
function removeFromCart(productId) {
            const product = cart.find(item => item.id === productId);
            cart = cart.filter(item => item.id !== productId);
            updateCart();
            showNotification(`${product.name} removed from cart`, '🗑️');
}

// ===== TOGGLE CART =====
function toggleCart() {
            const sidebar = document.getElementById('cartSidebar');
            const overlay = document.getElementById('cartOverlay');
            sidebar.classList.toggle('active');
            overlay.classList.toggle('active');
            
            // Prevent body scroll when cart is open
            if (sidebar.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
}

// ===== ADD TO WISHLIST =====
function addToWishlist(productId) {
            const product = products.find(p => p.id === productId);
            showNotification(`${product.name} added to wishlist!`, '❤️');
}

// ===== QUICK VIEW =====
function quickView(productId) {
            const product = products.find(p => p.id === productId);
            alert(`Quick View: ${product.name}\nPrice: ${product.price}\nRating: ${product.rating}/5\n\n(Connect this to a modal or product detail page)`);
}

// ===== SHOW NOTIFICATION =====
function showNotification(message, icon = '✓') {
            const notification = document.getElementById('notification');
            const notificationText = document.getElementById('notificationText');
            const notificationIcon = notification.querySelector('.notification-icon');
            
            notificationIcon.textContent = icon;
            notificationText.textContent = message;
            
            notification.classList.add('show');
            
            setTimeout(() => {
                notification.classList.remove('show');
            }, 3000);
}

// ===== NEWSLETTER SUBSCRIBE =====
function subscribeNewsletter() {
            const email = document.getElementById('newsletterEmail').value;
            showNotification(`Thanks for subscribing with ${email}!`, '📧');
            document.getElementById('newsletterEmail').value = '';
}

// ===== SCROLL ANIMATIONS =====
function setupScrollAnimations() {
            const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
            
            const revealObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('active');
                    }
                });
            }, {
                threshold: 0.15,
                rootMargin: '0px 0px -50px 0px'
            });

            reveals.forEach(reveal => {
                revealObserver.observe(reveal);
            });
}

 // ===== NAVBAR SCROLL EFFECT =====
function setupNavbar() {
            let lastScroll = 0;
            const navbar = document.getElementById('navbar');

            window.addEventListener('scroll', () => {
                const currentScroll = window.pageYOffset;

                if (currentScroll > 100) {
                    navbar.classList.add('scrolled');
                } else {
                    navbar.classList.remove('scrolled');
                }

                lastScroll = currentScroll;
            });

            // Active nav link on scroll
            const sections = document.querySelectorAll('section[id]');
            
            window.addEventListener('scroll', () => {
                let current = '';
                
                sections.forEach(section => {
                    const sectionTop = section.offsetTop;
                    const sectionHeight = section.clientHeight;
                    if (pageYOffset >= sectionTop - 200) {
                        current = section.getAttribute('id');
                    }
                });

                document.querySelectorAll('.nav-center a').forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${current}`) {
                        link.classList.add('active');
                    }
                });
            });
}

// ===== SCROLL TO TOP BUTTON =====
function setupScrollTop() {
            const scrollTop = document.getElementById('scrollTop');

            window.addEventListener('scroll', () => {
                if (window.pageYOffset > 500) {
                    scrollTop.classList.add('visible');
                } else {
                    scrollTop.classList.remove('visible');
                }
            });
}

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                const href = this.getAttribute('href');
                if (href === '#') return;
                
                e.preventDefault();
                const target = document.querySelector(href);
                
                if (target) {
                    const offsetTop = target.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
});

// ===== KEYBOARD SHORTCUTS =====
document.addEventListener('keydown', (e) => {
            // ESC to close cart
            if (e.key === 'Escape') {
                const cartSidebar = document.getElementById('cartSidebar');
                if (cartSidebar.classList.contains('active')) {
                    toggleCart();
                }
            }
});


 // ===== PERFORMANCE: Debounce Function =====
function debounce(func, wait) {
            let timeout;
            return function executedFunction(...args) {
                const later = () => {
                    clearTimeout(timeout);
                    func(...args);
                };
                clearTimeout(timeout);
                timeout = setTimeout(later, wait);
            };
}

        // ===== ANALYTICS TRACKING  =====
function trackEvent(eventName, eventData) {
            
            console.log('Event tracked:', eventName, eventData);
}

 
trackEvent('page_view', { page_title: document.title });

function trackAddToCart(product) {
            trackEvent('add_to_cart', {
                item_name: product.name,
                item_id: product.id,
                price: product.price,
                item_category: product.category
            });
}