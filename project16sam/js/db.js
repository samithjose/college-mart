// db.js - Handles all LocalStorage interactions for the mock database

const DB_KEY = 'college_ecommerce_db';

class Database {
    constructor() {
        this.init();
    }

    init() {
        if (!localStorage.getItem(DB_KEY)) {
            const initialData = {
                users: [
                    { id: 1, name: 'Admin User', email: 'admin@college.edu', password: 'password123', role: 'admin', status: 'active' }
                ],
                products: [],
                orders: []
            };
            localStorage.setItem(DB_KEY, JSON.stringify(initialData));
        }
    }

    getData() {
        return JSON.parse(localStorage.getItem(DB_KEY));
    }

    saveData(data) {
        localStorage.setItem(DB_KEY, JSON.stringify(data));
    }

    // --- Users ---
    getUsers() {
        return this.getData().users;
    }

    getUserByEmail(email) {
        return this.getUsers().find(u => u.email === email);
    }

    getUserById(id) {
        return this.getUsers().find(u => u.id === id);
    }

    addUser(user) {
        const data = this.getData();
        user.id = data.users.length > 0 ? Math.max(...data.users.map(u => u.id)) + 1 : 1;
        data.users.push(user);
        this.saveData(data);
        return user;
    }

    updateUser(id, updates) {
        const data = this.getData();
        const index = data.users.findIndex(u => u.id === id);
        if (index !== -1) {
            data.users[index] = { ...data.users[index], ...updates };
            this.saveData(data);
            return data.users[index];
        }
        return null;
    }
    
    deleteUser(id) {
        const data = this.getData();
        data.users = data.users.filter(u => u.id !== id);
        this.saveData(data);
    }

    // --- Products ---
    getProducts() {
        return this.getData().products;
    }

    getProductById(id) {
        return this.getProducts().find(p => p.id === id);
    }

    getProductsBySellerId(sellerId) {
        return this.getProducts().filter(p => p.sellerId === sellerId);
    }

    addProduct(product) {
        const data = this.getData();
        product.id = data.products.length > 0 ? Math.max(...data.products.map(p => p.id)) + 1 : 1;
        data.products.push(product);
        this.saveData(data);
        return product;
    }

    updateProduct(id, updates) {
        const data = this.getData();
        const index = data.products.findIndex(p => p.id === id);
        if (index !== -1) {
            data.products[index] = { ...data.products[index], ...updates };
            this.saveData(data);
            return data.products[index];
        }
        return null;
    }

    deleteProduct(id) {
        const data = this.getData();
        data.products = data.products.filter(p => p.id !== id);
        this.saveData(data);
    }

    // --- Orders ---
    getOrders() {
        return this.getData().orders;
    }

    getOrderById(id) {
        return this.getOrders().find(o => o.id === id);
    }

    getOrdersByCustomerId(customerId) {
        return this.getOrders().filter(o => o.customerId === customerId);
    }

    // Get orders containing products from a specific seller
    getOrdersBySellerId(sellerId) {
        const orders = this.getOrders();
        return orders.filter(order => order.items.some(item => item.sellerId === sellerId));
    }

    addOrder(order) {
        const data = this.getData();
        order.id = data.orders.length > 0 ? Math.max(...data.orders.map(o => o.id)) + 1 : 1;
        order.date = new Date().toISOString();
        order.status = 'Pending';
        data.orders.push(order);
        this.saveData(data);
        return order;
    }
    
    updateOrderStatus(id, status) {
        const data = this.getData();
        const index = data.orders.findIndex(o => o.id === id);
        if (index !== -1) {
            data.orders[index].status = status;
            this.saveData(data);
            return data.orders[index];
        }
        return null;
    }
}

const db = new Database();
