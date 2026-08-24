let cart = [];


function addToCart(name, price) {

    const existing =
        cart.find(item => item.name === name);

    if (existing) {

        existing.quantity++;

    } else {

        cart.push({
            name: name,
            price: price,
            quantity: 1
        });

    }

    updateCart();

    showToast(name + " added to cart! 🎉");
}


function updateCart() {

    const cartItems =
        document.getElementById("cart-items");

    const cartCount =
        document.getElementById("cart-count");

    const cartTotal =
        document.getElementById("cart-total");


    if (!cartItems) return;


    cartItems.innerHTML = "";


    let total = 0;
    let count = 0;


    if (cart.length === 0) {

        cartItems.innerHTML = `
            <div class="empty-cart">
                <div>🛒</div>
                <p>Your cart is empty.</p>
                <small>Add some delicious food!</small>
            </div>
        `;

    } else {

        cart.forEach((item, index) => {

            total += item.price * item.quantity;

            count += item.quantity;


            cartItems.innerHTML += `

                <div class="cart-item">

                    <div>

                        <div class="cart-item-name">
                            ${item.name}
                        </div>

                        <div class="cart-item-price">
                            ₱${item.price}
                        </div>

                        <div class="quantity">

                            <button
                                onclick="decreaseQuantity(${index})"
                            >
                                −
                            </button>

                            <strong>
                                ${item.quantity}
                            </strong>

                            <button
                                onclick="increaseQuantity(${index})"
                            >
                                +
                            </button>

                        </div>

                    </div>


                    <button
                        class="delete"
                        onclick="removeItem(${index})"
                    >
                        Delete
                    </button>

                </div>

            `;

        });

    }


    if (cartCount) {
        cartCount.textContent = count;
    }

    if (cartTotal) {
        cartTotal.textContent = total;
    }

}


function increaseQuantity(index) {

    cart[index].quantity++;

    updateCart();

}


function decreaseQuantity(index) {

    cart[index].quantity--;

    if (cart[index].quantity <= 0) {

        cart.splice(index, 1);

    }

    updateCart();

}


function removeItem(index) {

    cart.splice(index, 1);

    updateCart();

    showToast("Item removed.");

}


function openCart() {

    const modal =
        document.getElementById("cart-modal");

    if (modal) {

        modal.classList.add("show");

        updateCart();

    }

}


function closeCart() {

    const modal =
        document.getElementById("cart-modal");

    if (modal) {

        modal.classList.remove("show");

    }

}


function checkout() {

    if (cart.length === 0) {

        showToast("Your cart is empty!");

        return;

    }


    closeCart();


    const modal =
        document.getElementById("checkout-modal");

    if (modal) {

        modal.classList.add("show");

    }

}


function closeCheckout() {

    const modal =
        document.getElementById("checkout-modal");

    if (modal) {

        modal.classList.remove("show");

    }

}


function confirmOrder(event) {

    event.preventDefault();


    const name =
        document.getElementById("customer-name").value;


    const payment =
        document.getElementById("payment").value;


    alert(
        "Thank you, " +
        name +
        "!\n\n" +
        "Your order has been confirmed.\n" +
        "Payment: " +
        payment
    );


    cart = [];

    updateCart();

    closeCheckout();

    document
        .getElementById("checkout-form")
        .reset();

}


function showToast(message) {

    const toast =
        document.getElementById("toast");

    if (!toast) return;

    toast.textContent = message;

    toast.classList.add("show");


    setTimeout(() => {

        toast.classList.remove("show");

    }, 2500);

}


function filterFood(category, button) {

    const cards =
        document.querySelectorAll(".food-card");

    const buttons =
        document.querySelectorAll(".category");


    buttons.forEach(btn => {

        btn.classList.remove("active");

    });


    button.classList.add("active");


    cards.forEach(card => {

        if (
            category === "all" ||
            card.dataset.category === category
        ) {

            card.style.display = "block";

        } else {

            card.style.display = "none";

        }

    });

}


function searchFood() {

    const search =
        document
        .getElementById("search")
        .value
        .toLowerCase();


    const cards =
        document.querySelectorAll(".food-card");


    cards.forEach(card => {

        const name =
            card.dataset.name.toLowerCase();


        if (name.includes(search)) {

            card.style.display = "block";

        } else {

            card.style.display = "none";

        }

    });

}


updateCart();