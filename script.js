
let cart = [];

function addToCart(name, price) {
    let item = cart.find(product => product.name === name);

    if (item) {
        item.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    updateCart();
    alert(name + " added to cart!");
}

function updateCart() {
    let cartItems = document.getElementById("cart-items");
    let total = 0;
    let count = 0;

    cartItems.innerHTML = "";

    cart.forEach((item, index) => {
        let itemTotal = item.price * item.quantity;
        total += itemTotal;
        count += item.quantity;

        cartItems.innerHTML += `
            <p>
                ${item.name} - ₹${item.price}
                <button onclick="changeQuantity(${index}, -1)">-</button>
                ${item.quantity}
                <button onclick="changeQuantity(${index}, 1)">+</button>
                = ₹${itemTotal}
                <button onclick="removeItem(${index})">Remove</button>
            </p>
        `;
    });

    document.getElementById("total").innerText = total;
    document.getElementById("cart-count").innerText = count;
}

function changeQuantity(index, amount) {
    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    updateCart();
}

function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

function showCart() {
    document.getElementById("cart-section")
        .scrollIntoView({ behavior: "smooth" });
}

function searchProducts() {
    let input = document.getElementById("search")
        .value.toLowerCase();

    let products = document.querySelectorAll(".product");

    products.forEach(product => {
        let name = product.querySelector("h3")
            .innerText.toLowerCase();

        product.style.display =
            name.includes(input) ? "block" : "none";
    });
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
    } else {
        alert("Order placed successfully! Thank you for shopping.");
        cart = [];
        updateCart();
    }
}
