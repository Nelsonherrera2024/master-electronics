// Variables Globales
let cart = JSON.parse(localStorage.getItem('cart')) || []; // Carrito persistente
const cartModal = document.createElement('div');
const CART_KEY = 'masterElectronicsCart';

// DOM Ready
document.addEventListener('DOMContentLoaded', () => {
    initCart();
    setupEventListeners();
});

// Inicializar Carrito
function initCart() {
    updateCartCount();
    renderCartModal();
}

// Configurar Event Listeners
function setupEventListeners() {
    // Botones "Añadir al carrito"
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', (e) => {
            const productElement = e.target.closest('.product');
            addToCart(productElement.dataset.id);
        });
    });

    // Icono del carrito
    document.getElementById('cart')?.addEventListener('click', (e) => {
        e.preventDefault();
        showCart();
    });

    // Cerrar modal al hacer clic fuera
    document.addEventListener('click', (e) => {
        if (e.target === cartModal) closeCart();
    });
}

// Renderizar Modal del Carrito
function renderCartModal() {
    cartModal.className = 'cart-modal';
    cartModal.style.display = 'none';
    document.body.appendChild(cartModal);
}

// Actualizar Contador
function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    document.querySelectorAll('#cart-count').forEach(el => {
        el.textContent = count;
    });
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

// Mostrar Carrito
function showCart() {
    cartModal.innerHTML = `
        <div class="cart-content">
            <div class="cart-header">
                <h2><i class="cart-icon">🛒</i> Tu Carrito</h2>
                <button id="close-cart" class="close-btn">✕</button>
            </div>
            <div class="cart-items">
                ${cart.length > 0 
                    ? cart.map(item => `
                        <div class="cart-item" data-id="${item.id}">
                            <div class="item-info">
                                <h4>${item.name}</h4>
                                <p>$${item.price.toFixed(2)} × ${item.quantity}</p>
                            </div>
                            <div class="item-actions">
                                <button class="quantity-btn minus" onclick="updateQuantity(${item.id}, -1)">−</button>
                                <span>${item.quantity}</span>
                                <button class="quantity-btn plus" onclick="updateQuantity(${item.id}, 1)">+</button>
                                <button class="remove-btn" onclick="removeFromCart(${item.id})">🗑️</button>
                            </div>
                        </div>
                    `).join('')
                    : '<p class="empty-cart">Tu carrito está vacío</p>'
                }
            </div>
            <div class="cart-footer">
                <div class="cart-total">
                    <span>Total:</span>
                    <span>$${calculateTotal().toFixed(2)}</span>
                </div>
                <div class="cart-buttons">
                    <button class="btn secondary" onclick="closeCart()">Seguir Comprando</button>
                    <button class="btn primary" ${cart.length === 0 ? 'disabled' : ''} onclick="checkout()">
                        Finalizar Compra
                    </button>
                </div>
            </div>
        </div>
    `;
    
    cartModal.style.display = 'flex';
    document.getElementById('close-cart').addEventListener('click', closeCart);
}

// Cálculo del Total
function calculateTotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Añadir al Carrito
function addToCart(productId) {
    const product = getProductData(productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCartCount();
    showToast(`${
product.name} añadido al carrito`);
}

// Función para mostrar notificaciones (toast)
function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// Obtener datos del producto
function getProductData(productId) {
    const productElement = document.querySelector(`.product[data-id="${productId}"]`);
    if (!productElement) return null;

    return {
        id: productId,
        name: productElement.dataset.name,
        price: parseFloat(productElement.dataset.price)
    };
}

// Actualizar cantidad de un producto en el carrito
function updateQuantity(productId, delta) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        updateCartCount();
        showCart();
    }
}

// Eliminar producto del carrito
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    showCart();
}

// Finalizar compra (enviar por WhatsApp)
function checkout() {
    if (cart.length === 0) return;

    const message = `¡Hola! Quiero comprar los siguientes productos:\n${cart
        .map(item => `- ${item.name} (Cantidad: ${item.quantity}, Precio: $${item.price.toFixed(2)})`)
        .join('\n')}\nTotal: $${calculateTotal().toFixed(2)}`;

    const phoneNumber = '573160180662'; // Reemplaza con tu número de WhatsApp
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, '_blank');

    // Reiniciar carrito
    cart = [];
    updateCartCount();
    closeCart();
    showToast('Compra finalizada. ¡Gracias por tu pedido!');
}

// Cerrar el carrito
function closeCart() {
    cartModal.style.display = 'none';
}

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contactForm');
    const confirmationMessage = document.getElementById('confirmationMessage');
    const closeButton = document.getElementById('closeMessage');

    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Evita el envío real (simulamos el proceso)

        // Simulación de envío exitoso
        setTimeout(() => {
            // Muestra el mensaje de confirmación
            confirmationMessage.style.display = 'block';
            
            // Opcional: Desplazarse suavemente al mensaje
            confirmationMessage.scrollIntoView({ behavior: 'smooth' });
            
            // Opcional: Reiniciar el formulario
            form.reset();
        }, 1000);
    });

    // Cerrar el mensaje de confirmación
    closeButton.addEventListener('click', () => {
        confirmationMessage.style.display = 'none';
    });
});