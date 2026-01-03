// ===== DOM Elements =====
const header = document.getElementById('header');
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navClose = document.getElementById('nav-close');
const searchBtn = document.getElementById('search-btn');
const searchModal = document.getElementById('search-modal');
const searchClose = document.getElementById('search-close');
const cartBtn = document.getElementById('cart-btn');
const cartSidebar = document.getElementById('cart-sidebar');
const cartClose = document.getElementById('cart-close');
const cartOverlay = document.getElementById('cart-overlay');
const backToTop = document.getElementById('back-to-top');
const quickViewModal = document.getElementById('quick-view-modal');

// ===== Product Data =====
const products = [
    { id: 1, name: 'Midnight Oud', category: 'for-him', notes: 'Oud, Amber, Sandalwood', price: 1499, originalPrice: 1999, rating: 4.5, reviews: 48, image: 'WhatsApp Image 2026-01-03 at 12.22.19 AM.jpeg' },
    { id: 2, name: 'Rose Noir', category: 'for-her', notes: 'Bulgarian Rose, Musk, Vetiver', price: 1299, originalPrice: null, rating: 5, reviews: 62, image: 'WhatsApp Image 2026-01-03 at 12.22.18 AM.jpeg' },
    { id: 3, name: 'Café Absolute', category: 'unisex', notes: 'Coffee, Vanilla, Tonka Bean', price: 1199, originalPrice: 1599, rating: 4, reviews: 35, image: 'WhatsApp Image 2026-01-03 at 12.22.19 AM (1).jpeg' },
    { id: 4, name: "Gentleman's Reserve", category: 'for-him', notes: 'Leather, Tobacco, Bergamot', price: 1699, originalPrice: null, rating: 4.5, reviews: 41, image: 'WhatsApp Image 2026-01-03 at 12.22.18 AM (1).jpeg' },
    { id: 5, name: 'Jasmine Dreams', category: 'for-her', notes: 'Jasmine, Ylang-Ylang, White Musk', price: 999, originalPrice: 1299, rating: 5, reviews: 89, image: 'WhatsApp Image 2026-01-03 at 12.22.18 AM.jpeg' },
    { id: 6, name: 'Amber Elixir', category: 'unisex', notes: 'Amber, Saffron, Cedarwood', price: 1899, originalPrice: null, rating: 4.5, reviews: 27, image: 'WhatsApp Image 2026-01-03 at 12.22.19 AM.jpeg' },
    { id: 7, name: 'Velvet Petals', category: 'for-her', notes: 'Peony, Iris, Pink Pepper', price: 1149, originalPrice: null, rating: 4, reviews: 33, image: 'WhatsApp Image 2026-01-03 at 12.22.18 AM (1).jpeg' },
    { id: 8, name: 'Black Vetiver', category: 'for-him', notes: 'Vetiver, Black Pepper, Cypress', price: 1399, originalPrice: 1799, rating: 5, reviews: 56, image: 'WhatsApp Image 2026-01-03 at 12.22.19 AM (1).jpeg' }
];

// ===== Cart =====
let cart = JSON.parse(localStorage.getItem('perfuCafeCart')) || [];

// ===== Header Scroll Effect =====
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
        backToTop.classList.add('show');
    } else {
        header.classList.remove('scrolled');
        backToTop.classList.remove('show');
    }
});

// ===== Mobile Navigation =====
navToggle.addEventListener('click', () => {
    navMenu.classList.add('open');
    document.body.style.overflow = 'hidden';
});

navClose.addEventListener('click', () => {
    navMenu.classList.remove('open');
    document.body.style.overflow = '';
});

// Close menu when clicking nav links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        document.body.style.overflow = '';
    });
});

// Dropdown toggle for mobile
document.querySelectorAll('.nav-item.dropdown').forEach(item => {
    item.addEventListener('click', function(e) {
        if (window.innerWidth <= 992) {
            this.classList.toggle('open');
        }
    });
});

// ===== Search Modal =====
searchBtn.addEventListener('click', () => {
    searchModal.classList.add('open');
    document.body.style.overflow = 'hidden';
});

searchClose.addEventListener('click', () => {
    searchModal.classList.remove('open');
    document.body.style.overflow = '';
});

searchModal.addEventListener('click', (e) => {
    if (e.target === searchModal) {
        searchModal.classList.remove('open');
        document.body.style.overflow = '';
    }
});

// ===== Cart Sidebar =====
cartBtn.addEventListener('click', () => {
    cartSidebar.classList.add('open');
    cartOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
});

const closeCart = () => {
    cartSidebar.classList.remove('open');
    cartOverlay.classList.remove('open');
    document.body.style.overflow = '';
};

cartClose.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

// ===== Cart Functions =====
function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    document.querySelector('.cart-count').textContent = count;
}

function updateCartUI() {
    const cartItemsEl = document.getElementById('cart-items');
    const cartEmptyEl = document.getElementById('cart-empty');
    const cartFooterEl = document.getElementById('cart-footer');
    const cartSubtotalEl = document.getElementById('cart-subtotal');

    if (cart.length === 0) {
        cartItemsEl.innerHTML = '';
        cartEmptyEl.style.display = 'flex';
        cartFooterEl.classList.remove('show');
    } else {
        cartEmptyEl.style.display = 'none';
        cartFooterEl.classList.add('show');

        cartItemsEl.innerHTML = cart.map(item => `
            <div class="cart-item" data-id="${item.id}">
                <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p class="cart-item-size">${item.size || '50ml'}</p>
                    <div class="cart-item-qty">
                        <button class="qty-decrease" data-id="${item.id}">-</button>
                        <span>${item.quantity}</span>
                        <button class="qty-increase" data-id="${item.id}">+</button>
                    </div>
                </div>
                <div class="cart-item-price">
                    <span>₹${item.price * item.quantity}</span>
                    <button class="cart-item-remove" data-id="${item.id}">&times;</button>
                </div>
            </div>
        `).join('');

        const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
        cartSubtotalEl.textContent = `₹${subtotal.toLocaleString()}`;

        // Add event listeners
        cartItemsEl.querySelectorAll('.qty-decrease').forEach(btn => {
            btn.addEventListener('click', () => decreaseQty(parseInt(btn.dataset.id)));
        });
        cartItemsEl.querySelectorAll('.qty-increase').forEach(btn => {
            btn.addEventListener('click', () => increaseQty(parseInt(btn.dataset.id)));
        });
        cartItemsEl.querySelectorAll('.cart-item-remove').forEach(btn => {
            btn.addEventListener('click', () => removeFromCart(parseInt(btn.dataset.id)));
        });
    }

    updateCartCount();
    localStorage.setItem('perfuCafeCart', JSON.stringify(cart));
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1,
            size: '50ml'
        });
    }

    updateCartUI();
    cartSidebar.classList.add('open');
    cartOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    
    showNotification(`${product.name} added to cart!`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

function increaseQty(productId) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity++;
        updateCartUI();
    }
}

function decreaseQty(productId) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        if (item.quantity > 1) {
            item.quantity--;
        } else {
            removeFromCart(productId);
        }
        updateCartUI();
    }
}

// ===== Notification =====
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = `<i class="fas fa-check-circle"></i> ${message}`;
    notification.style.cssText = `
        position: fixed;
        bottom: 2rem;
        left: 50%;
        transform: translateX(-50%);
        background: var(--color-primary-dark, #3E2723);
        color: white;
        padding: 1rem 2rem;
        border-radius: 8px;
        z-index: 9999;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        animation: slideUp 0.3s ease;
    `;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideDown 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ===== Product Filter =====
const tabBtns = document.querySelectorAll('.tab-btn');
const productCards = document.querySelectorAll('.product-card');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.filter;
        
        productCards.forEach(card => {
            if (filter === 'all' || card.dataset.category === filter) {
                card.style.display = 'block';
                card.style.animation = 'fadeIn 0.5s ease';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// ===== Add to Cart & Quick View =====
document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        addToCart(parseInt(btn.dataset.product));
    });
});

document.querySelectorAll('.quick-view-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        openQuickView(parseInt(btn.dataset.product));
    });
});

// ===== Quick View Modal =====
function openQuickView(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    document.getElementById('modal-product-image').src = product.image;
    document.getElementById('modal-category').textContent = product.category.replace('-', ' ');
    document.getElementById('modal-title').textContent = product.name;
    document.getElementById('modal-notes').textContent = product.notes;
    
    // Generate rating stars
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= Math.floor(product.rating)) {
            stars += '<i class="fas fa-star"></i>';
        } else if (i - 0.5 <= product.rating) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        } else {
            stars += '<i class="far fa-star"></i>';
        }
    }
    stars += `<span>(${product.reviews} reviews)</span>`;
    document.getElementById('modal-rating').innerHTML = stars;

    // Price
    let priceHTML = `<span class="price-current">₹${product.price}</span>`;
    if (product.originalPrice) {
        priceHTML += `<span class="price-original">₹${product.originalPrice}</span>`;
    }
    document.getElementById('modal-price').innerHTML = priceHTML;

    quickViewModal.classList.add('open');
    document.body.style.overflow = 'hidden';
}

document.querySelector('.modal-close').addEventListener('click', () => {
    quickViewModal.classList.remove('open');
    document.body.style.overflow = '';
});

quickViewModal.addEventListener('click', (e) => {
    if (e.target === quickViewModal) {
        quickViewModal.classList.remove('open');
        document.body.style.overflow = '';
    }
});

// ===== Quantity Selector in Modal =====
document.querySelectorAll('.qty-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const input = this.parentElement.querySelector('.qty-input');
        let value = parseInt(input.value);
        
        if (this.classList.contains('plus')) {
            value++;
        } else if (this.classList.contains('minus') && value > 1) {
            value--;
        }
        
        input.value = value;
    });
});

// ===== Size Selector =====
document.querySelectorAll('.size-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
    });
});

// ===== Wishlist =====
document.querySelectorAll('.product-wishlist').forEach(wishlist => {
    wishlist.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        this.classList.toggle('active');
        const icon = this.querySelector('i');
        
        if (this.classList.contains('active')) {
            icon.classList.remove('far');
            icon.classList.add('fas');
            showNotification('Added to wishlist!');
        } else {
            icon.classList.remove('fas');
            icon.classList.add('far');
        }
    });
});

// ===== Back to Top =====
backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== Smooth Scroll for Nav Links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
    });
});

// ===== Testimonials Slider =====
let currentTestimonial = 0;
const testimonialCards = document.querySelectorAll('.testimonial-card');
const testimonialPrev = document.querySelector('.testimonial-prev');
const testimonialNext = document.querySelector('.testimonial-next');

function updateTestimonials() {
    if (window.innerWidth <= 992) {
        testimonialCards.forEach((card, index) => {
            card.style.display = index === currentTestimonial ? 'block' : 'none';
        });
    } else {
        testimonialCards.forEach(card => card.style.display = 'block');
    }
}

if (testimonialPrev && testimonialNext) {
    testimonialPrev.addEventListener('click', () => {
        currentTestimonial = (currentTestimonial - 1 + testimonialCards.length) % testimonialCards.length;
        updateTestimonials();
    });

    testimonialNext.addEventListener('click', () => {
        currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
        updateTestimonials();
    });
}

window.addEventListener('resize', updateTestimonials);
updateTestimonials();

// ===== Newsletter Form =====
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterForm.querySelector('input').value;
        if (email) {
            showNotification('Thank you for subscribing!');
            newsletterForm.reset();
        }
    });
}

// ===== Initialize =====
updateCartUI();

// ===== Animation Styles =====
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }
    @keyframes slideUp {
        from { opacity: 0; transform: translate(-50%, 20px); }
        to { opacity: 1; transform: translate(-50%, 0); }
    }
    @keyframes slideDown {
        from { opacity: 1; transform: translate(-50%, 0); }
        to { opacity: 0; transform: translate(-50%, 20px); }
    }
    .cart-item {
        display: flex;
        gap: 1rem;
        padding: 1rem 0;
        border-bottom: 1px solid #D7CCC8;
    }
    .cart-item-img {
        width: 80px;
        height: 80px;
        object-fit: cover;
        border-radius: 8px;
    }
    .cart-item-info {
        flex: 1;
    }
    .cart-item-info h4 {
        font-size: 1rem;
        margin-bottom: 0.25rem;
    }
    .cart-item-size {
        font-size: 0.85rem;
        color: #6B5B4F;
        margin-bottom: 0.5rem;
    }
    .cart-item-qty {
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    .cart-item-qty button {
        width: 28px;
        height: 28px;
        border: 1px solid #D7CCC8;
        background: none;
        cursor: pointer;
        border-radius: 4px;
    }
    .cart-item-price {
        text-align: right;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
    }
    .cart-item-price span {
        font-weight: 600;
    }
    .cart-item-remove {
        background: none;
        border: none;
        font-size: 1.5rem;
        cursor: pointer;
        color: #6B5B4F;
    }
    .notification i {
        color: #C9A962;
    }
`;
document.head.appendChild(style);

console.log('Perfu Cafe - A Café of Scents | Website Loaded Successfully');
