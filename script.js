// shopping cart script.js

class ShoppingCart {
    constructor() {
        this.cart = [];
        this.loadCart();
    }

    loadCart() {
        const savedCart = localStorage.getItem('shoppingCart');
        if (savedCart) {
            this.cart = JSON.parse(savedCart);
        }
    }

    saveCart() {
        localStorage.setItem('shoppingCart', JSON.stringify(this.cart));
    }

    addItem(item) {
        this.cart.push(item);
        this.saveCart();
    }

    removeItem(itemId) {
        this.cart = this.cart.filter(item => item.id !== itemId);
        this.saveCart();
    }

    checkout() {
        if (this.cart.length === 0) {
            console.log('Your cart is empty.');
            return;
        }
        console.log('Proceeding to checkout with items:', this.cart);
        // Clear cart after checkout
        this.cart = [];
        this.saveCart();
    }
}

// Example usage
const myCart = new ShoppingCart();
myCart.addItem({ id: 1, name: 'Product 1', price: 100 });
myCart.addItem({ id: 2, name: 'Product 2', price: 150 });
myCart.checkout();