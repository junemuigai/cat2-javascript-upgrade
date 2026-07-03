/* ============================================
   KOHONA BOUTIQUE - script.js
   ============================================ */

/* --------------------------------------------
   1. LOOP-RENDERED DYNAMIC CONTENT (Products)
   -------------------------------------------- */

// Array of objects — each MUST have a "name" property
const products = [
    {
        name: "Elegant Evening Dress",
        price: "KSh 6,500",
        description: "A flowing official dress perfect for formal events."
    },
    {
        name: "Classic Gold Bracelet",
        price: "KSh 1,800",
        description: "Timeless bracelet that adds a touch of luxury."
    },
    {
        name: "Luxury Stiletto Heels",
        price: "KSh 4,200",
        description: "Premium heels designed for comfort and class."
    },
    {
        name: "Fashion Ankle Boots",
        price: "KSh 5,000",
        description: "Stylish boots that work for both day and night."
    }
];

const productContainer = document.getElementById("productContainer");

function renderProducts() {
    // Clear container first so we don't duplicate cards on re-render
    productContainer.innerHTML = "";

    products.forEach((product) => {
        // Build each card with createElement instead of hardcoding HTML
        const card = document.createElement("div");
        card.classList.add("product-card");

        const title = document.createElement("h3");
        title.textContent = product.name;

        const price = document.createElement("p");
        price.classList.add("product-price");
        price.textContent = product.price;

        const desc = document.createElement("p");
        desc.classList.add("product-desc");
        desc.textContent = product.description;

        card.appendChild(title);
        card.appendChild(price);
        card.appendChild(desc);

        productContainer.appendChild(card);
    });
}

renderProducts();


/* --------------------------------------------
   2. DYNAMICALLY ADD & REMOVE ELEMENTS (Wishlist)
   -------------------------------------------- */

const wishInput = document.getElementById("wishInput");
const addWishBtn = document.getElementById("addWish");
const wishList = document.getElementById("wishList");

// Load any previously saved wishlist from localStorage (see section 4)
let wishItems = JSON.parse(localStorage.getItem("kohonaWishlist")) || [];

function saveWishlist() {
    localStorage.setItem("kohonaWishlist", JSON.stringify(wishItems));
}

function renderWishlist() {
    wishList.innerHTML = "";

    wishItems.forEach((itemText, index) => {
        const li = document.createElement("li");
        li.textContent = itemText;

        // Give every item its own remove button
        const removeBtn = document.createElement("button");
        removeBtn.textContent = "Remove";
        removeBtn.classList.add("remove-btn");

        removeBtn.addEventListener("click", () => {
            wishItems.splice(index, 1); // remove from array
            saveWishlist();
            renderWishlist();           // re-render after removal
        });

        li.appendChild(removeBtn);
        wishList.appendChild(li);
    });
}

addWishBtn.addEventListener("click", () => {
    const value = wishInput.value.trim();

    if (value === "") {
        return; // ignore empty input
    }

    wishItems.push(value);
    saveWishlist();
    renderWishlist();

    wishInput.value = ""; // clear input after adding
});

renderWishlist();


/* --------------------------------------------
   3. FORM HANDLING WITH VALIDATION FEEDBACK
   -------------------------------------------- */

const contactForm = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const subjectInput = document.getElementById("subject");
const messageBox = document.getElementById("messageBox");
const messageFeedback = document.getElementById("message");

contactForm.addEventListener("submit", (event) => {
    event.preventDefault(); // stop the page from reloading

    const nameVal = nameInput.value.trim();
    const emailVal = emailInput.value.trim();
    const subjectVal = subjectInput.value.trim();
    const messageVal = messageBox.value.trim();

    // Simple validation beyond just "required" attributes
    if (nameVal === "" || emailVal === "" || subjectVal === "" || messageVal === "") {
        messageFeedback.textContent = "⚠️ Please fill in all fields before sending.";
        messageFeedback.style.color = "red";
        return;
    }

    if (!emailVal.includes("@") || !emailVal.includes(".")) {
        messageFeedback.textContent = "⚠️ Please enter a valid email address.";
        messageFeedback.style.color = "red";
        return;
    }

    // Success feedback
    messageFeedback.textContent = `✅ Thank you, ${nameVal}! Your message has been received.`;
    messageFeedback.style.color = "green";

    contactForm.reset();
});


/* --------------------------------------------
   4. PERSISTENT STATE WITH localStorage
   -------------------------------------------- */
/*
   The wishlist above already persists across reloads because:
   - every time an item is added or removed, saveWishlist() runs
   - saveWishlist() writes the wishItems array to localStorage
   - on page load, we read it back with:
     JSON.parse(localStorage.getItem("kohonaWishlist")) || []
   Try adding an item, then refreshing the page — it stays.
*/


/* --------------------------------------------
   5. CLICK-TO-REVEAL ON BANNER
   -------------------------------------------- */

const banner = document.getElementById("banner");
const caption = document.getElementById("caption");

banner.addEventListener("click", () => {
    caption.classList.toggle("show-caption");
});