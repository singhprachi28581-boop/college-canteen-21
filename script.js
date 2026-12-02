
// Creating an empty cart
let cart = [];


// FUNCTION 1: ADD FOOD TO CART

function addToCart(name, price) {

    // Check if item already exists in cart
    let existingItem = cart.find(function(item) {
        return item.name === name;
    });

    if (existingItem) {

        // Increase quantity if item already exists
        existingItem.quantity++;

    } else {

        // Add new item to cart
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });

    }

    // Update cart display
    displayCart();
}


// FUNCTION 2: DISPLAY CART ITEMS

function displayCart() {

    let cartItems = document.getElementById("cart-items");

    let total = 0;
    let itemCount = 0;

    // Clear previous cart display
    cartItems.innerHTML = "";

    // Check if cart is empty
    if (cart.length === 0) {

        cartItems.innerHTML = `
            <div class="empty-cart">
                <h3>🛍️ Your cart is empty!</h3>
                <p>Add some delicious food to get started.</p>
            </div>
        `;

    } else {

        // Display every item in cart
        cart.forEach(function(item, index) {

            let li = document.createElement("div");

            li.className = "cart-item";

            li.innerHTML = `
                <div>
                    <h4>${item.name}</h4>
                    <p>₹${item.price} × ${item.quantity}</p>
                </div>

                <div>
                    <strong>₹${item.price * item.quantity}</strong>

                    <button class="remove-btn"
                        onclick="removeItem(${index})">
                        Remove
                    </button>
                </div>
            `;

            cartItems.appendChild(li);

            // Calculate total amount
            total = total + (item.price * item.quantity);

            // Calculate total quantity
            itemCount = itemCount + item.quantity;

        });

    }

    // Update total bill
    document.getElementById("total").innerText = total;

    // Update total number of items
    document.getElementById("item-count").innerText = itemCount;

}


// FUNCTION 3: REMOVE ITEM FROM CART

function removeItem(index) {

    // Remove selected food item
    cart.splice(index, 1);

    // Update cart
    displayCart();

}


// FUNCTION 4: CLEAR ENTIRE CART

function clearCart() {

    // Empty the cart
    cart = [];

    // Update cart display
    displayCart();

}
