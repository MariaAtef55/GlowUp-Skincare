
/* =========================================
   1. PRODUCTS DATA
========================================= */

const products = [

    {
        id: 1,
        name: 'Cloud Nine Cleanser',
        type: 'SKINCARE',
        desc: 'A gentle daily cleanse for soft, fresh skin.',
        price: 420,
        img: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=80',
        tag: 'BESTSELLER'
    },

    {
        id: 2,
        name: 'Dew Drop Serum',
        type: 'SKINCARE',
        desc: 'A lightweight serum for a dewy-looking glow.',
        price: 590,
        img: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=700&q=80',
        tag: 'GLOW PICK'
    },

    {
        id: 3,
        name: 'Petal Soft Moisturizer',
        type: 'SKINCARE',
        desc: 'Daily hydration with a silky, comfortable finish.',
        price: 510,
        img: 'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=700&q=80',
        tag: 'DAILY CARE'
    },

    {
        id: 4,
        name: 'Rosewater Face Mist',
        type: 'SKINCARE',
        desc: 'A refreshing mist for an instant pick-me-up.',
        price: 350,
        img: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=700&q=80',
        tag: 'FAN FAVORITE'
    },

    {
        id: 5,
        name: 'Velvet Lip Tint',
        type: 'MAKEUP',
        desc: 'A soft wash of color for an effortless look.',
        price: 290,
        img: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=700&q=80',
        tag: 'NEW'
    },

    {
        id: 6,
        name: 'Silk Body Lotion',
        type: 'BODY CARE',
        desc: 'A comforting daily lotion for touchably soft skin.',
        price: 460,
        img: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=80',
        tag: 'SELF-CARE'
    },

    {
        id: 7,
        name: 'Golden Hour SPF 50',
        type: 'SKINCARE',
        desc: 'Everyday sun care to complete your morning ritual.',
        price: 640,
        img: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=700&q=80',
        tag: 'ESSENTIAL'
    },

    {
        id: 8,
        name: 'Calm Night Cream',
        type: 'SKINCARE',
        desc: 'A rich-feeling night cream for your evening routine.',
        price: 570,
        img: 'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=700&q=80',
        tag: 'NIGHT RITUAL'
    }

];


/* =========================================
   2. GLOBAL VARIABLES
========================================= */

// Load shopping cart from localStorage

let cart = JSON.parse(
    localStorage.getItem('Glow Up Cart') || '[]'
);

// Load current user

let currentUser = JSON.parse(
    localStorage.getItem('Glow Up User') || 'null'
);


/* =========================================
   3. HELPER FUNCTIONS
========================================= */

// Format prices in Egyptian Pounds

const money = (amount) => {
    return 'EGP ' + Number(amount).toLocaleString('en-EG');
};


// Get HTML element by ID

const $ = (id) => {
    return document.getElementById(id);
};


/* =========================================
   4. SAVE CART
========================================= */

function saveCart() {

    // Save cart data

    localStorage.setItem(
        'Glow Up Cart',
        JSON.stringify(cart)
    );

    // Calculate total products quantity

    const totalItems = cart.reduce(
        (sum, item) => sum + item.qty,
        0
    );

    // Update cart counter

    $('cartCount').textContent = totalItems;

}


/* =========================================
   5. TOAST NOTIFICATION
========================================= */

function toast(message) {

    const notification = $('toast');

    notification.textContent = message;

    notification.classList.add('show');

    setTimeout(() => {

        notification.classList.remove('show');

    }, 2200);

}


/* =========================================
   6. DISPLAY PRODUCTS
========================================= */

function renderProducts() {

    const productGrid = $('productGrid');

    productGrid.innerHTML = products.map(product => `

        <article class="product-card">

            <div class="product-image">

                <img
                    src="${product.img}"
                    alt="${product.name}"
                    loading="lazy"
                >

                <span class="tag">
                    ${product.tag}
                </span>

            </div>

            <div class="product-info">

                <div class="product-type">
                    ${product.type}
                </div>

                <h3>
                    ${product.name}
                </h3>

                <div class="product-desc">
                    ${product.desc}
                </div>

                <div class="product-bottom">

                    <span class="price">
                        ${money(product.price)}
                    </span>

                    <button
                        class="add-btn"
                        onclick="addToCart(${product.id})"
                    >
                        ＋ ADD
                    </button>

                </div>

            </div>

        </article>

    `).join('');

}


/* =========================================
   7. ADD PRODUCT TO CART
========================================= */

function addToCart(id) {

    // Search for the product in cart

    let item = cart.find(
        product => product.id === id
    );

    if (item) {

        // Increase quantity if product exists

        item.qty++;

    } else {

        // Add new product to cart

        cart.push({
            id: id,
            qty: 1
        });

    }

    saveCart();

    toast('Added to your bag ♡');

}


/* =========================================
   8. OPEN SHOPPING CART
========================================= */

function openCart() {

    $('cartOverlay').classList.add('show');

    renderCart();

}


/* =========================================
   9. DISPLAY CART CONTENT
========================================= */

function renderCart() {

    const cartContent = $('cartContent');

    // Check if cart is empty

    if (cart.length === 0) {

        cartContent.innerHTML = `
            <div class="empty">
                Your bag is waiting for something lovely. ♡
            </div>
        `;

        return;

    }


    // Calculate subtotal

    const subtotal = cart.reduce((sum, item) => {

        const product = products.find(
            p => p.id === item.id
        );

        return sum + product.price * item.qty;

    }, 0);


    // Calculate shipping

    const shipping = subtotal >= 1500 ? 0 : 60;


    // Display cart products

    cartContent.innerHTML = `

        <div class="cart-items">

            ${cart.map(item => {

                const product = products.find(
                    p => p.id === item.id
                );

                return `

                    <div class="cart-row">

                        <img
                            src="${product.img}"
                            alt="${product.name}"
                        >

                        <div>

                            <h4>
                                ${product.name}
                            </h4>

                            <small>
                                ${money(product.price)}
                            </small>

                            <div class="qty">

                                <button
                                    onclick="changeQty(${product.id}, -1)"
                                >
                                    −
                                </button>

                                ${item.qty}

                                <button
                                    onclick="changeQty(${product.id}, 1)"
                                >
                                    +
                                </button>

                            </div>

                        </div>

                        <button
                            class="remove"
                            onclick="removeItem(${product.id})"
                        >
                            Remove
                        </button>

                    </div>

                `;

            }).join('')}

        </div>


        <div class="total-line">

            <span>Subtotal</span>

            <strong>
                ${money(subtotal)}
            </strong>

        </div>


        <div class="total-line">

            <span>Shipping</span>

            <strong>
                ${shipping === 0 ? 'FREE' : money(shipping)}
            </strong>

        </div>


        <div class="total-line grand">

            <span>Total</span>

            <strong>
                ${money(subtotal + shipping)}
            </strong>

        </div>


        <button
            class="primary-btn form-submit"
            onclick="checkout()"
        >
            CONTINUE TO BILLING
        </button>

    `;

}


/* =========================================
   10. CHANGE PRODUCT QUANTITY
========================================= */

function changeQty(id, amount) {

    // Find product in cart

    const item = cart.find(
        product => product.id === id
    );

    if (!item) return;


    // Update quantity

    item.qty += amount;


    // Remove product if quantity reaches zero

    if (item.qty <= 0) {

        cart = cart.filter(
            product => product.id !== id
        );

    }


    saveCart();

    renderCart();

}


/* =========================================
   11. REMOVE PRODUCT FROM CART
========================================= */

function removeItem(id) {

    cart = cart.filter(
        product => product.id !== id
    );

    saveCart();

    renderCart();

}


/* =========================================
   12. LOGIN & REGISTRATION
========================================= */

function showAuth(mode = 'login') {

    $('authOverlay').classList.add('show');

    renderAuth(mode);

}


/* =========================================
   13. DISPLAY AUTHENTICATION FORM
========================================= */

function renderAuth(mode) {

    const register = mode === 'register';


    $('authContent').innerHTML = `

        <div class="eyebrow">
            WELCOME TO Glow Up
        </div>

        <h2>
            ${register ? 'Create your account' : 'Welcome back'}
        </h2>

        <p>
            ${register
                ? 'Join us and make room for a little more self-care.'
                : 'Sign in to continue your beauty journey.'
            }
        </p>


        <form id="authForm">

            ${register ? `

                <div class="form-field">

                    <label>FULL NAME</label>

                    <input
                        name="name"
                        required
                        placeholder="Your name"
                    >

                </div>

            ` : ''}


            <div class="form-field">

                <label>EMAIL ADDRESS</label>

                <input
                    type="email"
                    name="email"
                    required
                    placeholder="you@example.com"
                >

            </div>


            <div class="form-field">

                <label>PASSWORD</label>

                <input
                    type="password"
                    name="password"
                    required
                    minlength="6"
                    placeholder="At least 6 characters"
                >

            </div>


            <button
                class="primary-btn form-submit"
                type="submit"
            >

                ${register ? 'CREATE ACCOUNT' : 'SIGN IN'}

            </button>

        </form>


        <div class="switch-auth">

            ${register
                ? 'Already have an account?'
                : 'New to Glow Up?'
            }

            <button id="switchAuth">

                ${register ? 'Sign in' : 'Create account'}

            </button>

        </div>

    `;


    /* Handle Login and Registration */

    $('authForm').addEventListener('submit', function(event) {

        event.preventDefault();


        // Get form values

        const data = Object.fromEntries(
            new FormData(event.target)
        );


        // Load registered users

        const users = JSON.parse(
            localStorage.getItem('Glow Up Users') || '[]'
        );


        if (register) {

            // Check if email already exists

            const emailExists = users.some(
                user => user.email === data.email
            );

            if (emailExists) {

                toast('An account with this email already exists');

                return;

            }


            // Save new user

            users.push(data);

            localStorage.setItem(
                'Glow Up Users',
                JSON.stringify(users)
            );


            currentUser = {
                name: data.name,
                email: data.email
            };

        } else {

            // Check login information

            const foundUser = users.find(user =>

                user.email === data.email &&
                user.password === data.password

            );


            if (!foundUser) {

                toast('Email or password is incorrect');

                return;

            }


            currentUser = {
                name: foundUser.name,
                email: foundUser.email
            };

        }


        // Save current user

        localStorage.setItem(
            'Glow Up User',
            JSON.stringify(currentUser)
        );


        $('authOverlay').classList.remove('show');

        updateAccount();


        toast(
            register
                ? 'Account created successfully ♡'
                : 'Welcome back ♡'
        );

    });


    // Switch between Login and Registration

    $('switchAuth').addEventListener('click', function() {

        renderAuth(
            register ? 'login' : 'register'
        );

    });

}


/* =========================================
   14. UPDATE ACCOUNT NAME
========================================= */

function updateAccount() {

    $('accountLabel').textContent = currentUser
        ? currentUser.name.split(' ')[0]
        : 'Account';

}


/* =========================================
   15. CHECKOUT & BILLING
========================================= */

function checkout() {

    // Check if cart is empty

    if (cart.length === 0) return;


    // Require user login

    if (!currentUser) {

        $('cartOverlay').classList.remove('show');

        showAuth('login');

        toast('Please sign in before checkout');

        return;

    }


    // Calculate order details

    const subtotal = cart.reduce((sum, item) => {

        const product = products.find(
            p => p.id === item.id
        );

        return sum + product.price * item.qty;

    }, 0);


    const shipping = subtotal >= 1500 ? 0 : 60;

    const total = subtotal + shipping;


    // Close cart and open receipt

    $('cartOverlay').classList.remove('show');

    $('receiptOverlay').classList.add('show');


    // Generate receipt

    $('receiptContent').innerHTML = `

        <div
            class="eyebrow"
            style="text-align:center"
        >
            Glow Up BEAUTY & SKINCARE
        </div>


        <h2 style="text-align:center">
            Your order summary
        </h2>


        <p style="text-align:center">
            Thank you, ${currentUser.name}!
            Here's your demo receipt.
        </p>


        <div class="receipt">

            <h3>Glow Up</h3>

            <p style="text-align:center">
                PURCHASE RECEIPT ·
                ${new Date().toLocaleDateString()}
            </p>


            ${cart.map(item => {

                const product = products.find(
                    p => p.id === item.id
                );

                return `

                    <div class="receipt-row">

                        <span>
                            ${product.name} × ${item.qty}
                        </span>

                        <strong>
                            ${money(product.price * item.qty)}
                        </strong>

                    </div>

                `;

            }).join('')}


            <div class="receipt-row">

                <span>Subtotal</span>

                <strong>
                    ${money(subtotal)}
                </strong>

            </div>


            <div class="receipt-row">

                <span>Shipping</span>

                <strong>
                    ${shipping === 0 ? 'FREE' : money(shipping)}
                </strong>

            </div>


            <div
                class="receipt-row"
                style="font-weight:700;font-size:15px"
            >

                <span>Total paid</span>

                <strong>
                    ${money(total)}
                </strong>

            </div>


            <p style="text-align:center;margin-top:18px">

                Thank you for choosing Glow Up ♡

                <br>

                We hope you love your new ritual.

            </p>

        </div>


        <div class="receipt-actions">

            <button
                class="secondary-btn"
                onclick="window.print()"
            >
                PRINT RECEIPT
            </button>


            <button
                class="primary-btn"
                onclick="finishOrder()"
            >
                DONE
            </button>

        </div>

    `;

}


/* =========================================
   16. FINISH ORDER
========================================= */

function finishOrder() {

    // Empty shopping cart

    cart = [];


    // Save changes

    saveCart();


    // Close receipt

    $('receiptOverlay').classList.remove('show');


    toast('Thank you for shopping with Glow Up ♡');

}


/* =========================================
   17. ACCOUNT BUTTON
========================================= */

$('accountBtn').addEventListener('click', function() {

    if (currentUser) {

        // Sign out confirmation

        if (confirm('Sign out of your account?')) {

            currentUser = null;

            localStorage.removeItem('Glow Up User');

            updateAccount();

            toast('You have signed out');

        }

    } else {

        showAuth();

    }

});


/* =========================================
   18. CART BUTTON
========================================= */

$('cartBtn').addEventListener('click', openCart);


/* =========================================
   19. MOBILE MENU
========================================= */

$('menuToggle').addEventListener('click', function() {

    $('navlinks').classList.toggle('open');

});


/* =========================================
   20. CLOSE MODALS
========================================= */

document.querySelectorAll('[data-close]').forEach(button => {

    button.addEventListener('click', function() {

        const overlayId = button.dataset.close;

        $(overlayId).classList.remove('show');

    });

});


// Close modal when clicking outside it

document.querySelectorAll('.overlay').forEach(overlay => {

    overlay.addEventListener('click', function(event) {

        if (event.target === overlay) {

            overlay.classList.remove('show');

        }

    });

});


/* =========================================
   21. NEWSLETTER
========================================= */

$('newsletterForm').addEventListener('submit', function(event) {

    event.preventDefault();

    toast('Thank you for subscribing! ♡');

    event.target.reset();

});


/* =========================================
   22. CLOSE MOBILE MENU AFTER NAVIGATION
========================================= */

$('navlinks').querySelectorAll('a').forEach(link => {

    link.addEventListener('click', function() {

        $('navlinks').classList.remove('open');

    });

});


/* =========================================
   23. INITIALIZE WEBSITE
========================================= */

// Display products

renderProducts();


// Update cart counter

saveCart();


// Display current user

updateAccount();
