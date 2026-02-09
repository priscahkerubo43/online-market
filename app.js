// Cookie Management
class CookieManager {
    static setCookie(name, value, days) {
        const expires = new Date();
        expires.setTime(expires.getTime() + (days * 24 * 60 * 60 * 1000));
        document.cookie = `${name}=${value};expires=${expires.toUTCString()};path=/`;
    }

    static getCookie(name) {
        const nameEQ = name + "=";
        const ca = document.cookie.split(';');
        for(let i = 0; i < ca.length; i++) {
            let c = ca[i];
            while (c.charAt(0) === ' ') c = c.substring(1);
            if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length);
        }
        return null;
    }

    static deleteCookie(name) {
        document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/`;
    }
}

// Cookie Consent Banner
class CookieConsent {
    constructor() {
        this.banner = document.getElementById('cookie-banner');
        this.acceptBtn = document.getElementById('accept-cookies');
        this.declineBtn = document.getElementById('decline-cookies');
        
        if (!this.getConsent()) {
            this.showBanner();
        }
        
        this.setupEventListeners();
    }

    showBanner() {
        if (this.banner) {
            this.banner.style.display = 'flex';
        }
    }

    hideBanner() {
        if (this.banner) {
            this.banner.style.display = 'none';
        }
    }

    getConsent() {
        return CookieManager.getCookie('cookie-consent');
    }

    acceptCookies() {
        CookieManager.setCookie('cookie-consent', 'accepted', 365);
        this.hideBanner();
        this.loadUserPreferences();
    }

    declineCookies() {
        CookieManager.setCookie('cookie-consent', 'declined', 365);
        this.hideBanner();
    }

    loadUserPreferences() {
        const userName = CookieManager.getCookie('user-name');
        if (userName) {
            this.updateUserGreeting(userName);
        }
    }

    updateUserGreeting(name) {
        const greetingElement = document.getElementById('user-greeting-text');
        if (greetingElement) {
            const now = new Date();
            const hour = now.getHours();
            let greeting;
            
            if (hour < 12) greeting = "Good morning";
            else if (hour < 18) greeting = "Good afternoon";
            else greeting = "Good evening";
            
            greetingElement.textContent = `${greeting}, ${name}!`;
        }
    }

    setupEventListeners() {
        if (this.acceptBtn) {
            this.acceptBtn.addEventListener('click', () => this.acceptCookies());
        }
        
        if (this.declineBtn) {
            this.declineBtn.addEventListener('click', () => this.declineCookies());
        }
    }
}

// Product Data
const productsData = [
    {
        id: 1,
        name: "Maasai Beaded Necklace",
        description: "Traditional Maasai beadwork necklace with vibrant colors",
        price: 1500,
        category: "bead",
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        artisan: "Maasai Women Collective",
        featured: true
    },
    {
        id: 2,
        name: "Olive Wood Carving",
        description: "Hand-carved olive wood sculpture of African wildlife",
        price: 3500,
        category: "wood",
        image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        artisan: "Kijiji Carvers",
        featured: true
    },
    {
        id: 3,
        name: "Sisal Basket Set",
        description: "Set of three handwoven sisal baskets with patterns",
        price: 2800,
        category: "basket",
        image: "https://images.unsplash.com/photo-1533481402816-76185615db6a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        artisan: "Coastal Weavers",
        featured: true
    },
    {
        id: 4,
        name: "Kitenge Fabric Dress",
        description: "Beautifully tailored dress from authentic Kitenge fabric",
        price: 4200,
        category: "textile",
        image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        artisan: "Nairobi Tailors",
        featured: false
    },
    {
        id: 5,
        name: "Wooden Animal Figurines",
        description: "Set of 5 carved wooden African animal figurines",
        price: 1800,
        category: "wood",
        image: "https://images.unsplash.com/photo-1562514947-bf9cf8e45b3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        artisan: "Savannah Carvers",
        featured: false
    },
    {
        id: 6,
        name: "Beaded Earrings",
        description: "Colorful Maasai style beaded earrings",
        price: 800,
        category: "bead",
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        artisan: "Bead Artisans",
        featured: false
    },
    {
        id: 7,
        name: "Storage Baskets",
        description: "Large handwoven storage baskets with lids",
        price: 3200,
        category: "basket",
        image: "https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        artisan: "Rural Weavers",
        featured: true
    },
    {
        id: 8,
        name: "African Print Shawl",
        description: "Warm shawl made from traditional African print fabric",
        price: 2500,
        category: "textile",
        image: "https://images.unsplash.com/photo-1520006403909-838d6b92c22e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        artisan: "Textile Masters",
        featured: false
    },
    {
        id: 9,
        name: "Ceramic Pottery Bowl",
        description: "Handcrafted ceramic bowl with tribal patterns",
        price: 1900,
        category: "pottery",
        image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        artisan: "Clay Artisans",
        featured: true
    },
    {
        id: 10,
        name: "Wooden Serving Board",
        description: "Carved wooden serving board with handle",
        price: 2200,
        category: "wood",
        image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        artisan: "Woodcraft Masters",
        featured: false
    }
];

// Product Renderer
class ProductRenderer {
    static createProductCard(product) {
        return `
            <div class="product-card" data-category="${product.category}" data-price="${product.price}">
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}" loading="lazy">
                </div>
                <div class="product-info">
                    <h3 class="product-title">${product.name}</h3>
                    <p class="product-description">${product.description}</p>
                    <div class="product-meta">
                        <span class="product-price">KES ${product.price.toLocaleString()}</span>
                        <span class="product-category">${this.getCategoryName(product.category)}</span>
                    </div>
                    <div class="product-actions">
                        <button class="btn-primary" onclick="ProductRenderer.showProductDetails(${product.id})">
                            <i class="fas fa-eye"></i> View Details
                        </button>
                        <button class="btn-secondary" onclick="ProductRenderer.addToCart(${product.id})">
                            <i class="fas fa-cart-plus"></i> Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    static getCategoryName(category) {
        const categories = {
            'wood': 'Wood Carvings',
            'bead': 'Beadwork',
            'basket': 'Basketry',
            'textile': 'Textiles',
            'pottery': 'Pottery'
        };
        return categories[category] || category;
    }

    static showProductDetails(productId) {
        const product = productsData.find(p => p.id === productId);
        if (product) {
            alert(`Product Details:\n\nName: ${product.name}\nPrice: KES ${product.price}\nCategory: ${this.getCategoryName(product.category)}\nArtisan: ${product.artisan}\n\n${product.description}`);
        }
    }

    static addToCart(productId) {
        const product = productsData.find(p => p.id === productId);
        if (product) {
            let cart = JSON.parse(localStorage.getItem('cart') || '[]');
            const existingItem = cart.find(item => item.id === productId);
            
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    quantity: 1,
                    image: product.image
                });
            }
            
            localStorage.setItem('cart', JSON.stringify(cart));
            this.showCartNotification();
        }
    }

    static showCartNotification() {
        const notification = document.createElement('div');
        notification.className = 'cart-notification';
        notification.innerHTML = `
            <i class="fas fa-check-circle"></i>
            <span>Item added to cart!</span>
        `;
        
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: var(--primary-color);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 5px;
            display: flex;
            align-items: center;
            gap: 10px;
            z-index: 1002;
            animation: slideIn 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 2000);
    }

    static loadFeaturedProducts() {
        const container = document.getElementById('featured-products');
        if (container) {
            const featuredProducts = productsData.filter(product => product.featured);
            container.innerHTML = featuredProducts.map(product => 
                this.createProductCard(product)
            ).join('');
        }
    }

    static loadAllProducts() {
        const container = document.getElementById('products-grid');
        if (container) {
            container.innerHTML = productsData.map(product => 
                this.createProductCard(product)
            ).join('');
        }
    }
}

// Mobile Menu Toggle
class MobileMenu {
    constructor() {
        this.menuBtn = document.querySelector('.mobile-menu-btn');
        this.navLinks = document.querySelector('.nav-links');
        
        if (this.menuBtn && this.navLinks) {
            this.setupEventListeners();
        }
    }

    setupEventListeners() {
        this.menuBtn.addEventListener('click', () => this.toggleMenu());
        
        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!this.menuBtn.contains(e.target) && !this.navLinks.contains(e.target)) {
                this.navLinks.classList.remove('active');
            }
        });
    }

    toggleMenu() {
        this.navLinks.classList.toggle('active');
    }
}

// Form Validation Utilities
class ValidationUtils {
    static validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    static validatePhone(phone) {
        const re = /^[\+]\d{1,3}[\s]\d{9,10}$/;
        return re.test(phone);
    }

    static validatePassword(password) {
        // At least 8 characters, 1 uppercase, 1 lowercase, 1 number
        const re = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
        return re.test(password);
    }

    static showError(element, message) {
        element.textContent = message;
        element.style.display = 'block';
    }

    static hideError(element) {
        element.textContent = '';
        element.style.display = 'none';
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize cookie consent
    new CookieConsent();
    
    // Initialize mobile menu
    new MobileMenu();
    
    // Load products based on page
    if (document.getElementById('featured-products')) {
        ProductRenderer.loadFeaturedProducts();
    }
    
    if (document.getElementById('products-grid')) {
        ProductRenderer.loadAllProducts();
    }
    
    // Add CSS animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
        
        .cart-notification {
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        }
    `;
    document.head.appendChild(style);
});

// Export for use in other files
window.CookieManager = CookieManager;
window.ProductRenderer = ProductRenderer;
window.ValidationUtils = ValidationUtils;