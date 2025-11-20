const exProducts = [
    {
        name: "Shampoo",
        price: 120,
        stock: 15
    },
    {
        name: "Hand Wash",
        price: 45,
        stock: 20
    },
    {
        name: "Toothpaste",
        price: 60,
        stock: 30
    },
    {
        name: "Body Lotion",
        price: 150,
        stock: 12
    },
    {
        name: "Face Wash",
        price: 100,
        stock: 25
    }
];

const products = JSON.parse(localStorage.getItem('products')) || exProducts;

const tbody = document.querySelector('#tbody');


function renderProducts(){
    tbody.innerHTML = '';
    products.forEach((product, idx) => {
        tbody.innerHTML+=`
                    <tr>
                        <td>${idx + 1}</td>
                        <td>${product.name}</td>
                        <td>${product.price} ₹</td>
                        <td class="text-center">${product.stock}</td>
                        <td>
                            <div class="d-flex gap-3 justify-content-center">
                                <form class="d-flex justify-content-center gap-2">
                                    <input id="updateStockInput${idx}" type="number" class="form-control" placeholder="update stock">
                                    <button data-id=${idx} type="submit" class="btn btn-info updateStock">Apply</button>
                                </form>
                                 <form class="d-flex justify-content-center gap-2">
                                    <input id="updatePriceInput${idx}" type="number" class="form-control" placeholder="update Price">
                                    <button data-id=${idx} type="submit" class="btn btn-info updatePrice">Apply</button>
                                </form>
                                <div class="d-flex justify-content-center">
                                    <button data-id=${idx} class="delete btn btn-danger">Delete</button>
                                </div>
                            </div>
                        </td>
                    </tr>`
    })
    saveToLocalStorage();
}

function deleteProduct(e){
    Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!"
        }).then((result) => {
        if (result.isConfirmed) {
            Swal.fire({
            title: "Deleted!",
            text: "Product has been removed.",
            icon: "success"
            });
            const id = Number(e.target.dataset.id);
            products.splice(id, 1);
            renderProducts();
        }
    });
}

function addProduct(e){
    e.preventDefault();
    const name = document.querySelector('#name').value;
    const price = document.querySelector('#price').value;
    const stock = document.querySelector('#stock').value;
    if (!name || !price || !stock){
        Swal.fire({
            title: "All fields are required!",
            icon: "error"
        });
        return;
    }
    const product = {
        name,
        price: Number(price),
        stock: Number(stock)
    }
    products.push(product)
    renderProducts();
    
    document.querySelector('#name').value = "";
    document.querySelector('#price').value = "";
    document.querySelector('#stock').value = "";
    
    Swal.fire({
        title: "New Product Added!",
        text: `${name}`,
        icon: "success"
    });
}

function updateStock(e){
    e.preventDefault();
    const idx = Number(e.target.dataset.id);
    const newStock = document.querySelector(`#updateStockInput${idx}`).value;
    if (!newStock){
        Swal.fire({
            title: "Stock field is required!",
            icon: "error"
        });
        return;
    }
    if (newStock < 0) {
        return Swal.fire({
            title: "Value cannot be negative!",
            icon: "error"
        });
    }

    products[idx].stock = Number(newStock);
    renderProducts();
    Swal.fire({
        title: "Stock updated successfully",
        text: `New Stock : ${newStock}`,
        icon: "success"
    });

}

function updatePrice(e){
    e.preventDefault();
    const idx = Number(e.target.dataset.id);
    const newPrice = document.querySelector(`#updatePriceInput${idx}`).value;
    if (!newPrice){
        Swal.fire({
            title: "Price field is required!",
            icon: "error"
        });
        return;
    }
    if (newPrice < 0) {
        return Swal.fire({
            title: "Value cannot be negative!",
            icon: "error"
        });
    }   

    products[idx].price = Number(newPrice);
    renderProducts();
    console.log("test");
    Swal.fire({
        title: "Price updated successfully",
        text: `New price : ${newPrice}`,
        icon: "success"
    });
}

function saveToLocalStorage(){
    localStorage.setItem('products', JSON.stringify(products))
}

$(document).ready(function(){
    renderProducts();
    document.addEventListener('click', (e)=>{
        if(e.target.classList.contains('delete')){
            deleteProduct(e);
        } else if (e.target.id === 'add'){
            addProduct(e);
        } else if (e.target.classList.contains('updateStock')){
            updateStock(e);
        } else if (e.target.classList.contains('updatePrice')){
            updatePrice(e);
        }
    })
})

