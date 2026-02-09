// Products Page Functionality
class ProductsPage {
    constructor() {
        this.searchInput = document.getElementById('search-input');
        this.categoryFilter = document.getElementById('category-filter');
        this.priceFilter = document.getElementById('price-filter');
        this.resetBtn = document.getElementById('reset-filters');
        this.productsGrid = document.getElementById('products-grid');
        this.noProductsMsg = document.getElementById('no-products-message');
        
        this.setupEventListeners();
        this.filterProducts();
    }

    setupEventListeners() {
        if (this.searchInput) {
            this.searchInput.addEventListener('input', () => this.filterProducts());
        }
        
        if (this.categoryFilter) {
            this.categoryFilter.addEventListener('change', () => this.filterProducts());
        }
        
        if (this.priceFilter) {
            this.priceFilter.addEventListener('change', () => this.filterProducts());
        }
        
        if (this.resetBtn) {
            this.resetBtn.addEventListener('click', () => this.resetFilters());
        }
        
        // Search button
        const searchBtn = document.getElementById('search-btn');
        if (searchBtn) {
            searchBtn.addEventListener('click', () => this.filterProducts());
        }
    }

    filterProducts() {
        const searchTerm = this.searchInput ? this.searchInput.value.toLowerCase() : '';
        const category = this.categoryFilter ? this.categoryFilter.value : 'all';
        const priceRange = this.priceFilter ? this.priceFilter.value : 'all';
        
        let filteredProducts = [...productsData];
        
        // Filter by search term
        if (searchTerm) {
            filteredProducts = filteredProducts.filter(product => 
                product.name.toLowerCase().includes(searchTerm) ||
                product.description.toLowerCase().includes(searchTerm) ||
                product.artisan.toLowerCase().includes(searchTerm)
            );
        }
        
        // Filter by category
        if (category !== 'all') {
            filteredProducts = filteredProducts.filter(product => 
                product.category === category
            );
        }
        
        // Filter by price range
        if (priceRange !== 'all') {
            filteredProducts = filteredProducts.filter(product => {
                switch(priceRange) {
                    case 'low': return product.price < 1000;
                    case 'medium': return product.price >= 1000 && product.price <= 5000;
                    case 'high': return product.price > 5000;
                    default: return true;
                }
            });
        }
        
        this.displayProducts(filteredProducts);
    }

    displayProducts(products) {
        if (!this.productsGrid) return;
        
        if (products.length === 0) {
            this.productsGrid.style.display = 'none';
            if (this.noProductsMsg) {
                this.noProductsMsg.style.display = 'block';
            }
        } else {
            this.productsGrid.style.display = 'grid';
            if (this.noProductsMsg) {
                this.noProductsMsg.style.display = 'none';
            }
            
            this.productsGrid.innerHTML = products.map(product => 
                ProductRenderer.createProductCard(product)
            ).join('');
        }
    }

    resetFilters() {
        if (this.searchInput) this.searchInput.value = '';
        if (this.categoryFilter) this.categoryFilter.value = 'all';
        if (this.priceFilter) this.priceFilter.value = 'all';
        this.filterProducts();
    }

    // Check URL parameters for category filter
    checkUrlParameters() {
        const urlParams = new URLSearchParams(window.location.search);
        const category = urlParams.get('category');
        
        if (category && this.categoryFilter) {
            this.categoryFilter.value = category;
            this.filterProducts();
        }
    }
}

// Initialize products page
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('products-grid')) {
        const productsPage = new ProductsPage();
        productsPage.checkUrlParameters();
    }
});