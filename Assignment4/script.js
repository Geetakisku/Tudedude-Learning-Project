// Data structure for services
const services = [
    { id: 1, name: "Wash & Fold", price: 150 },
    { id: 2, name: "Dry Cleaning (Suit)", price: 450 },
    { id: 3, name: "Ironing Only", price: 100 },
    { id: 4, name: "Premium Wash & Iron", price: 250 },
];

let cart = []; // The current cart items
const totalAmountEl = document.getElementById('total-amount');
const cartItemsEl = document.getElementById('cart-items');
const serviceListEl = document.querySelector('.service-list');
const bookScrollBtn = document.getElementById('book-scroll-btn');
const bookingForm = document.getElementById('booking-form');
const confirmationMsg = document.getElementById('confirmation-message');
const cartSummaryInput = document.getElementById('cart-summary');

// --- Core Functions ---

// 1. Render Service List
function renderServices() {
    const listHtml = services.map(service => `
        <div class="service-item" data-id="${service.id}" data-name="${service.name}" data-price="${service.price}">
            <div class="service-info">
                <div class="service-name">${service.name}</div>
            </div>
            <div class="service-price">₹${service.price}</div>
            <button class="remove-btn" onclick="removeItem(${service.id})" style="display:none;">Remove Now</button>
            <button class="add-btn" onclick="addItem(${service.id})">Add Items</button>
        </div>
    `).join('');
    // Ensure the "Add items to the cart" info remains at the bottom
    serviceListEl.innerHTML = listHtml + '<p class="add-info">Add items to the cart to proceed with your booking!</p>'; 
}

// 2. Add Item to Cart
function addItem(serviceId) {
    const service = services.find(s => s.id === serviceId);
    if (service) {
        const existingItem = cart.find(item => item.id === serviceId);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ ...service, quantity: 1 });
        }
    }
    updateCartDisplay();
}

// 3. Remove Item from Cart (Handles quantity decrement and full removal)
function removeItem(serviceId) {
    const existingItemIndex = cart.findIndex(item => item.id === serviceId);
    
    if (existingItemIndex > -1) {
        if (cart[existingItemIndex].quantity > 1) {
            cart[existingItemIndex].quantity -= 1; // Decrement quantity
        } else {
            cart.splice(existingItemIndex, 1); // Remove item entirely
        }
    }
    updateCartDisplay();
}

// 4. Update Cart UI and Total Amount
function updateCartDisplay() {
    let total = 0;
    let summaryText = "";
    
    if (cart.length === 0) {
        cartItemsEl.innerHTML = "<p>No added items yet.</p>";
        summaryText = "No items selected.";
    } else {
        const cartHtml = cart.map(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            summaryText += `${item.name} (x${item.quantity}) - ₹${itemTotal}\n`;

            // Display in cart
            return `
                <div class="cart-item">
                    <span class="cart-item-name">${item.name} (x${item.quantity})</span>
                    <span class="cart-item-price">₹${itemTotal}</span>
                </div>
            `;
        }).join('');
        cartItemsEl.innerHTML = cartHtml;
    }

    totalAmountEl.textContent = `₹${total}`;
    
    // Update the hidden field for Email.js
    cartSummaryInput.value = `Total Amount: ₹${total}\n\nItems:\n${summaryText}`;

    // Update 'Remove Now' button visibility on service list
    services.forEach(service => {
        const itemEl = serviceListEl.querySelector(`.service-item[data-id="${service.id}"]`);
        const removeBtn = itemEl.querySelector('.remove-btn');
        const cartItem = cart.find(i => i.id === service.id);

        if (cartItem && cartItem.quantity > 0) {
            removeBtn.style.display = 'inline-block';
        } else {
            removeBtn.style.display = 'none';
        }
    });
}

// --- Event Listeners ---

// 1. Hero Button Scroll
bookScrollBtn.addEventListener('click', () => {
    document.getElementById('booking-section').scrollIntoView({ behavior: 'smooth' });
});

// 2. Booking Form Submission (Email.js)
bookingForm.addEventListener('submit', function(event) {
    event.preventDefault();

    if (cart.length === 0) {
        alert("Please add at least one service to the cart before booking.");
        return;
    }

    // Prepare template parameters (Email.js handles form data automatically)
    const templateParams = {
        user_name: document.getElementById('full-name').value,
        user_email: document.getElementById('email').value,
        user_phone: document.getElementById('phone').value,
        cart_summary: cartSummaryInput.value // Already updated in updateCartDisplay
    };

    // Replace with your actual Email.js Service ID and Template ID
    const serviceID = "YOUR_SERVICE_ID"; 
    const templateID = "YOUR_TEMPLATE_ID";

    // Show loading/disable button while sending
    const bookBtn = document.getElementById('book-now-btn');
    bookBtn.disabled = true;
    bookBtn.textContent = 'Booking...';

    emailjs.send(serviceID, templateID, templateParams)
        .then(() => {
            // Success
            confirmationMsg.classList.remove('hidden');
            bookBtn.textContent = 'Booked!';
            bookBtn.disabled = true; // Keep disabled after successful booking
            
            // Optionally clear the form and cart
            bookingForm.reset();
            cart = [];
            updateCartDisplay();
            
            // Hide confirmation message after a few seconds
            setTimeout(() => {
                confirmationMsg.classList.add('hidden');
                bookBtn.textContent = 'Book Now';
                bookBtn.disabled = false;
            }, 5000);

        }, (err) => {
            // Error
            alert('Booking failed. Please try again or check Email.js setup. Error: ' + JSON.stringify(err));
            bookBtn.textContent = 'Book Now';
            bookBtn.disabled = false;
        });
});

// 3. Newsletter Submission
document.getElementById('newsletter-form').addEventListener('submit', function(event) {
    event.preventDefault();
    document.getElementById('newsletter-msg').classList.remove('hidden');
    
    // Clear form and hide message after a delay
    event.target.reset();
    setTimeout(() => {
        document.getElementById('newsletter-msg').classList.add('hidden');
    }, 3000);
});

// --- Initial Setup ---
document.addEventListener('DOMContentLoaded', () => {
    renderServices();
    updateCartDisplay(); // Initialize cart display
});