# 🛒 Product Manager App

A simple, intuitive web-based product management system built using **HTML, CSS (Bootstrap)**, **JavaScript**, and **LocalStorage**. It allows users to **add, update, delete, and view products** with a clean UI enhanced by **SweetAlert** dialogs.

---

## 📌 Features

### ✅ 1. Add New Products

* Add a product by providing:

  * **Name**
  * **Price**
  * **Stock**
* Validates empty fields
* Shows success notifications using SweetAlert

### 🔄 2. Update Existing Products

* Update **stock** or **price** of any product
* Prevents negative values
* Live updates in table using re-render

### ❌ 3. Delete Products

* Delete product instantly with confirmation dialog
* Uses SweetAlert warning popup

### 💾 4. LocalStorage Integration

* All product changes (add/update/delete) are stored in LocalStorage
* Data persists even after page reloads

### 📊 5. Dynamic Rendering

* Products are displayed in an interactive table
* Completely re-renders on each update to ensure synced UI

---

## 🧠 How It Works

### **Initial Data Load**

The app checks LocalStorage:

* If data exists → load saved products
* If not → load default sample products

```js
const products = JSON.parse(localStorage.getItem('products')) || exProducts;
```

---

## 🔧 Functions Overview

### 🔹 `renderProducts()`

* Renders all products inside table
* Regenerates HTML rows
* Calls `saveToLocalStorage()` every time

### 🔹 `addProduct(e)`

* Adds a new product
* Handles form validation
* Shows Swal success popup

### 🔹 `updateStock(e)`

* Updates stock for selected item
* Ensures non-negative values

### 🔹 `updatePrice(e)`

* Updates price for selected item
* Ensures non-negative values

### 🔹 `deleteProduct(e)`

* Opens confirmation popup
* Deletes product on confirmation

### 🔹 `saveToLocalStorage()`

* Saves updated array in browser LocalStorage

---

## 🖼️ UI Interactions

Listeners are attached using event delegation:

```js
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('delete')) deleteProduct(e);
    else if (e.target.id === 'add') addProduct(e);
    else if (e.target.classList.contains('updateStock')) updateStock(e);
    else if (e.target.classList.contains('updatePrice')) updatePrice(e);
});
```

---

## 🚀 How to Run the Project

1. Download or clone the project folder
2. Open `index.html` in a browser
3. Start adding & managing products instantly

No backend needed — everything works on LocalStorage!

---

## 📝 Future Enhancements

* Search & filter products
* Category support
* Export product list as CSV
* Add product images
* Pagination for large inventories

---

## 👨‍💻 Author

Built by Bhushan as part of frontend development learning.

---
