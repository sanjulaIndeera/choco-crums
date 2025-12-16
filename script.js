let cart = [];
const DELIVERY_FEE = 5.00;

function toggleCart() {
    document.getElementById('cart-drawer').classList.toggle('active');
}

// --- NEW Mobile Menu Toggle Function ---
function toggleMobileMenu() {
    const navMenu = document.getElementById('nav-links-menu');
    navMenu.classList.toggle('active');
}

// Update navigation functions to also close the mobile menu
function showHome() {
    document.getElementById('home-content').style.display = 'block';
    document.getElementById('full-menu-page').style.display = 'none';
    document.getElementById('checkout-page').style.display = 'none';

    // Close the menu after clicking a link
    const navMenu = document.getElementById('nav-links-menu');
    if (navMenu.classList.contains('active')) {
        toggleMobileMenu();
    }
}

function showMenu() {
    document.getElementById('home-content').style.display = 'none';
    document.getElementById('full-menu-page').style.display = 'block';
    document.getElementById('checkout-page').style.display = 'none';

    // Close the menu after clicking a link
    const navMenu = document.getElementById('nav-links-menu');
    if (navMenu.classList.contains('active')) {
        toggleMobileMenu();
    }
}

// (Keep the rest of your existing JS functions like toggleCart, showCheckout, etc.)

// --- NAVIGATION LOGIC ---
function showHome() {
    document.getElementById('home-content').style.display = 'block';
    document.getElementById('full-menu-page').style.display = 'none';
    document.getElementById('checkout-page').style.display = 'none';
}

function showMenu() {
    document.getElementById('home-content').style.display = 'none';
    document.getElementById('full-menu-page').style.display = 'block';
    document.getElementById('checkout-page').style.display = 'none';
}

function showCheckout() {
    if (cart.length === 0) {
        alert("Please add items to your cart before checking out!");
        return;
    }
    document.getElementById('home-content').style.display = 'none';
    document.getElementById('full-menu-page').style.display = 'none';
    document.getElementById('checkout-page').style.display = 'block';

    updateCheckoutSummary(); // Populate the summary section
    toggleCart(); // Close the cart drawer
}

function showCart() {
    document.getElementById('checkout-page').style.display = 'none';
    toggleCart();
}

// --- CART LOGIC ---
function addToCart(name, price) {
    cart.push({ name, price });
    updateCartUI();
    document.getElementById('cart-drawer').classList.add('active');
}

function updateCartUI() {
    const list = document.getElementById('cart-items-list');
    const count = document.getElementById('cart-count');
    const totalDisplay = document.getElementById('cart-total-price');

    list.innerHTML = '';
    let subtotal = 0;

    if (cart.length === 0) {
        list.innerHTML = '<p style="text-align: center; color: #777; margin-top: 20px;">Your cart is empty!</p>';
    }

    cart.forEach((item, index) => {
        subtotal += item.price;
        list.innerHTML += `
                    <div class="cart-item">
                        <span>${item.name}</span>
                        <span>$${item.price.toFixed(2)}</span>
                    </div>
                `;
    });

    const finalTotal = subtotal + DELIVERY_FEE;
    count.innerText = cart.length;
    totalDisplay.innerText = `$${subtotal.toFixed(2)} (+ $${DELIVERY_FEE.toFixed(2)} Del.)`;

    // Reassign the checkout button action
    document.querySelector('#cart-drawer .btn').onclick = showCheckout;
}


// Function to generate a unique ID, simulating a server process
function generateOrderId() {
    return 'CC' + Math.floor(Math.random() * 9000 + 1000);
}

function placeOrder() {
    // Retrieve all fields from the form
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value; // Assuming you have an email field
    const phone = document.getElementById('phone').value; // <-- NEW FIELD
    const address = document.getElementById('address').value; // <-- NEW FIELD

    if (!name || !address || !phone || cart.length === 0) {
        return alert("Please fill in all details and ensure your cart is not empty.");
    }

    // 1. Gather Order Data
    const newOrder = {
        id: generateOrderId(),
        customer: name,
        customerEmail: email, // Save Email
        customerPhone: phone, // <-- SAVING PHONE
        deliveryAddress: address, // <-- SAVING ADDRESS
        total: (cart.reduce((sum, item) => sum + item.price, 0) + DELIVERY_FEE),
        date: new Date().toISOString().slice(0, 10),
        status: 'New',
        details: cart.map(item => item.name).join(', ')
    };

    // 2. Retrieve existing orders from local storage or initialize an empty array
    let allOrders = JSON.parse(localStorage.getItem('chocoCrumsOrders')) || [];

    // 3. Add the new order
    allOrders.push(newOrder);

    // 4. Save the updated list back to local storage
    localStorage.setItem('chocoCrumsOrders', JSON.stringify(allOrders));

    // 5. Success Message and Cleanup
    alert(`Order ${newOrder.id} Confirmed! 'He' has been notified and is preparing for delivery.`);

    cart = [];
    updateCartUI();
    showHome();
}


// Event Listener for the Place Order button
document.getElementById('place-order-btn').addEventListener('click', placeOrder);

// Initial call to set up the cart
updateCartUI();

// Show home page by default
showHome();

// --- AUTO SCROLLING LOGIC FOR HORIZONTAL TRACK ---
document.addEventListener('DOMContentLoaded', function () {
    const track = document.getElementById('auto-scroll-track');
    if (!track) return;

    let scrollPosition = 0;
    const scrollSpeed = 0.5; // Adjust this value (0.5 to 2) for slower/faster scroll

    // Calculate the width of one single card element, including its right margin/gap (2rem = 32px)
    // Card width (300px) + Gap (32px) = 332px
    const cardUnitWidth = 332;

    // Total unique items is 3 (Choco Slice, Crumble Cookie, Sourdough)
    const uniqueItemsCount = 3;

    // The reset point is exactly when the first set of unique cards has passed
    const loopPoint = uniqueItemsCount * cardUnitWidth;

    function autoScroll() {
        scrollPosition += scrollSpeed;

        if (scrollPosition >= loopPoint) {
            // CRITICAL STEP: Reset position instantly when the first set is off-screen
            scrollPosition = 0;

            // Temporarily disable transition for the instant snap back to 0
            track.style.transition = 'none';
            track.style.transform = `translateX(-${scrollPosition}px)`;

            // Re-enable the smooth transition for the next scroll frame
            setTimeout(() => {
                track.style.transition = 'transform 0.05s linear';
            }, 50); // A small delay ensures the transition property is reset after the snap

        } else {
            // Apply the smooth movement
            track.style.transform = `translateX(-${scrollPosition}px)`;
        }
    }

    // Start the continuous scrolling loop
    let scrollInterval = setInterval(autoScroll, 50);

    // Optional: Pause scrolling on hover for readability
    track.addEventListener('mouseover', () => clearInterval(scrollInterval));
    track.addEventListener('mouseout', () => scrollInterval = setInterval(autoScroll, 50));
});
