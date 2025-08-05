const lightbox = document.getElementById("lightbox");
const mainImage = document.getElementById("mainImage");
const lightboxImage = document.getElementById("lightboxMainImage");
const closeBtn = document.getElementById("closeBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const lightboxThumbs = document.querySelectorAll(".lightbox-thumbnails img");
const thumbnails = document.querySelectorAll(".thumb");

const imagePaths = [
  "images/image-product-1.jpg",
  "images/image-product-2.jpg",
  "images/image-product-3.jpg",
  "images/image-product-4.jpg",
];

let currentIndex = 0;

// Open lightbox with current image
mainImage.addEventListener("click", () => {
  lightbox.style.display = "flex";
  currentIndex = getCurrentMainImageIndex();
  updateLightbox();
});

// Close lightbox
closeBtn.addEventListener("click", () => {
  lightbox.style.display = "none";
});

// Navigate images
nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % imagePaths.length;
  updateLightbox();
});

prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + imagePaths.length) % imagePaths.length;
  updateLightbox();
});

// Click on thumbnails inside lightbox
lightboxThumbs.forEach((thumb, index) => {
  thumb.addEventListener("click", () => {
    currentIndex = index;
    updateLightbox();
  });
});

// Update main image in lightbox and active thumbnail
function updateLightbox() {
  lightboxImage.src = imagePaths[currentIndex];
  lightboxThumbs.forEach((img, i) => {
    img.classList.toggle("active", i === currentIndex);
  });
}
// Change main image when thumbnails are clicked
thumbnails.forEach((thumb, index) => {
  thumb.addEventListener("click", () => {
    mainImage.src = imagePaths[index];
    thumbnails.forEach((img, i) => {
      img.classList.toggle("active", i === index);
    });
  });
});
// Get the current image index based on main image
function getCurrentMainImageIndex() {
  return imagePaths.findIndex((src) => mainImage.src.includes(src));
}

// Hamburger Menu Toggle
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

// Quantity Selector
const plusBtn = document.getElementById("plus");
const minusBtn = document.getElementById("minus");
const amountDisplay = document.getElementById("amount");
let amount = 0;

plusBtn.addEventListener("click", () => {
  if (amount < 5) {
    amount++;
    amountDisplay.textContent = amount;
  }
});

minusBtn.addEventListener("click", () => {
  if (amount > 0) {
    amount--;
    amountDisplay.textContent = amount;
  }
});

// Cart Functionality
const addToCart = document.getElementById("addToCart");
const cartContent = document.getElementById("cartContent");
const cartDropdown = document.getElementById("cartDropdown");
const cartIcon = document.getElementById("cartIcon");

cartIcon.addEventListener("click", () => {
  cartDropdown.style.display =
    cartDropdown.style.display === "block" ? "none" : "block";
});

addToCart.addEventListener("click", () => {
  if (amount === 0) return;

  const total = (amount * 125).toFixed(2);
  cartContent.innerHTML = `
    <div class="cart-item">
      <img src="images/image-product-1-thumbnail.jpg" alt="product" width="50" />
      <div>
        <p>Fall Limited Edition Sneakers</p>
        <p>$125.00 x ${amount} <strong>$${total}</strong></p>
      </div>
      <img src="images/icon-delete.svg" alt="delete" id="deleteItem" style="cursor:pointer;" />
    </div>
    <button class="checkout">Checkout</button>
  `;

  document.getElementById("deleteItem").addEventListener("click", () => {
    cartContent.innerHTML = "<p>Your cart is empty.</p>";
    amount = 0;
    amountDisplay.textContent = amount;
  });
});
