// ==========================================
// ESTADO GLOBAL DE LA APLICACIÓN
// ==========================================
let currentUser = null;
let currentCart = [];
let selectedPaymentMethod = "Efectivo";
let isSeniorDiscountActive = false;
let invoiceCounter = 45892;

// Catálogo ampliado de 25 productos
let products = [
    // Baleadas y Antojitos (1-5)
    { id: 1, name: "Baleada Sencilla", category: "baleadas", price: 25.00, stock: 60, image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=300" },
    { id: 2, name: "Baleada con Huevo y Aguacate", category: "baleadas", price: 40.00, stock: 50, image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=300" },
    { id: 3, name: "Baleada Con Todo (Carne/Chorizo)", category: "baleadas", price: 60.00, stock: 45, image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=300" },
    { id: 4, name: "Gringa de Res", category: "baleadas", price: 75.00, stock: 30, image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=300" },
    { id: 5, name: "Pastelitos de Carne (3 uds)", category: "baleadas", price: 45.00, stock: 40, image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=300" },

    // Platos Fuertes (6-13)
    { id: 6, name: "Plato Típico Catracho", category: "platos", price: 140.00, stock: 35, image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=300" },
    { id: 7, name: "Tajadas con Carne Molida", category: "platos", price: 110.00, stock: 30, image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=300" },
    { id: 8, name: "Tajadas con Pollo Frito", category: "platos", price: 125.00, stock: 35, image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=300" },
    { id: 9, name: "Carne Asada a la Hondureña", category: "platos", price: 180.00, stock: 25, image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=300" },
    { id: 10, name: "Sopa de Caracol", category: "platos", price: 195.00, stock: 20, image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=300" },
    { id: 11, name: "Sopa de Mondongo", category: "platos", price: 160.00, stock: 20, image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=300" },
    { id: 12, name: "Pescado Frito Típico", category: "platos", price: 210.00, stock: 15, image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=300" },
    { id: 13, name: "Anafre Frijoles y Queso", category: "platos", price: 95.00, stock: 25, image: "https://images.unsplash.com/photo-1541544741938-0af808871cc0?w=300" },

    // Bebidas (14-20)
    { id: 14, name: "Horchata Lenca (Vaso)", category: "bebidas", price: 35.00, stock: 60, image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=300" },
    { id: 15, name: "Fresco de Maracuyá", category: "bebidas", price: 30.00, stock: 50, image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=300" },
    { id: 16, name: "Fresco de Tamarindo", category: "bebidas", price: 30.00, stock: 45, image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=300" },
    { id: 17, name: "Fresco de Ensalada", category: "bebidas", price: 35.00, stock: 40, image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=300" },
    { id: 18, name: "Refresco Embotellado 500ml", category: "bebidas", price: 28.00, stock: 80, image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=300" },
    { id: 19, name: "Café de Palo Tradicional", category: "bebidas", price: 25.00, stock: 70, image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=300" },
    { id: 20, name: "Agua Embotellada", category: "bebidas", price: 20.00, stock: 100, image: "https://images.unsplash.com/photo-1548839140-29a749e1bc4e?w=300" },

    // Postres (21-25)
    { id: 21, name: "Torrejas en Miel", category: "postres", price: 45.00, stock: 25, image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=300" },
    { id: 22, name: "Torrejas en Leche", category: "postres", price: 50.00, stock: 20, image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=300" },
    { id: 23, name: "Arroz con Leche", category: "postres", price: 40.00, stock: 30, image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=300" },
    { id: 24, name: "Plátano con Cream y Queso", category: "postres", price: 35.00, stock: 35, image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=300" },
    { id: 25, name: "Ayote en Miel", category: "postres", price: 45.00, stock: 18, image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=300" }
];

// Historial de ventas/facturas
let salesHistory = [];

// ==========================================
// INICIALIZACIÓN Y EVENTOS DOM
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    initAuthEvents();
    initNavigation();
    initPOSControls();
    initInventoryEvents();
    initInvoiceEvents();
    initCashClosureEvents();
});

// ==========================================
// 1. AUTENTICACIÓN Y SESIÓN
// ==========================================
function initAuthEvents() {
    const loginForm = document.getElementById("loginForm");
    const demoBtn = document.getElementById("demoBtn");
    const logoutBtn = document.getElementById("logoutBtn");

    if (demoBtn) {
        demoBtn.addEventListener("click", () => {
            document.getElementById("username").value = "alexis";
            document.getElementById("password").value = "123456";
        });
    }

    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const userVal = document.getElementById("username").value.trim();
        const passVal = document.getElementById("password").value.trim();

        if (userVal && passVal) {
            currentUser = { username: userVal, name: userVal === "alexis" ? "Alexis R." : userVal };
            document.getElementById("displayUser").textContent = currentUser.name;
            document.getElementById("loginSection").style.display = "none";
            document.getElementById("app").style.display = "block";
            renderProductCatalog();
            updateCartUI();
        }
    });

    logoutBtn.addEventListener("click", () => {
        if (confirm("¿Desea cerrar la sesión actual?")) {
            currentUser = null;
            document.getElementById("app").style.display = "none";
            document.getElementById("loginSection").style.display = "flex";
            document.getElementById("loginForm").reset();
        }
    });
}

// ==========================================
// 2. NAVEGACIÓN ENTRE VISTAS
// ==========================================
function initNavigation() {
    const navButtons = document.querySelectorAll(".nav-btn");
    const viewSections = document.querySelectorAll(".view-section");

    navButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const target = btn.getAttribute("data-target");

            navButtons.forEach(b => b.classList.remove("active"));
            viewSections.forEach(s => s.classList.remove("active"));

            btn.classList.add("active");
            document.getElementById(target).classList.add("active");

            if (target === "inventoryView") renderInventoryTable();
            if (target === "historyView") renderSalesHistoryTable();
            if (target === "cashClosureView") renderCashClosureMetrics();
        });
    });
}

// ==========================================
// 3. LÓGICA DEL PUNTO DE VENTA (POS)
// ==========================================
function initPOSControls() {
    document.getElementById("search").addEventListener("input", filterProducts);
    document.getElementById("categoryFilter").addEventListener("change", filterProducts);

    // Selección de método de pago en el POS
    const payBtns = document.querySelectorAll(".pay-btn");
    payBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            payBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            selectedPaymentMethod = btn.getAttribute("data-method");
        });
    });

    // Descuento tercera edad
    const seniorCheck = document.getElementById("seniorDiscountCheck");
    seniorCheck.addEventListener("change", (e) => {
        isSeniorDiscountActive = e.target.checked;
        document.getElementById("discountRow").style.display = isSeniorDiscountActive ? "flex" : "none";
        updateCartTotals();
    });

    // Vaciar carrito
    document.getElementById("clearCart").addEventListener("click", () => {
        if (currentCart.length > 0 && confirm("¿Desea vaciar la orden actual?")) {
            currentCart = [];
            updateCartUI();
        }
    });

    // Checkout
    document.getElementById("checkoutBtn").addEventListener("click", openCheckoutModal);
}

function filterProducts() {
    const searchTerm = document.getElementById("search").value.toLowerCase();
    const selectedCategory = document.getElementById("categoryFilter").value;

    const filtered = products.filter(p => {
        const matchesSearch = p.name.toLowerCase().includes(searchTerm) || p.id.toString() === searchTerm;
        const matchesCat = selectedCategory === "all" || p.category === selectedCategory;
        return matchesSearch && matchesCat;
    });

    renderProductCatalog(filtered);
}

function renderProductCatalog(list = products) {
    const grid = document.getElementById("productGrid");
    grid.innerHTML = "";

    if (list.length === 0) {
        grid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: #777; padding: 2rem;">No se encontraron platillos o productos.</p>`;
        return;
    }

    list.forEach(prod => {
        const isOutOfStock = prod.stock <= 0;
        const card = document.createElement("div");
        card.className = `product-card ${isOutOfStock ? "disabled" : ""}`;
        card.innerHTML = `
            <div class="prod-img" style="background-image: url('${prod.image}'); height: 110px; background-size: cover; background-position: center; border-radius: 6px;"></div>
            <div class="prod-info" style="margin-top: 8px;">
                <h4 style="margin: 0; font-size: 0.95rem;">${prod.name}</h4>
                <p style="margin: 4px 0; color: #10b981; font-weight: bold;">L. ${prod.price.toFixed(2)}</p>
                <small style="color: ${prod.stock <= 5 ? '#ef4444' : '#6b7280'};">Stock: ${prod.stock} unids.</small>
            </div>
            <button class="btn btn-primary btn-sm btn-block" style="margin-top: 8px;" ${isOutOfStock ? "disabled" : ""}>
                ${isOutOfStock ? "Agotado" : "+ Agregar"}
            </button>
        `;

        if (!isOutOfStock) {
            card.querySelector("button").addEventListener("click", () => addToCart(prod.id));
        }

        grid.appendChild(card);
    });
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product || product.stock <= 0) return;

    const cartItem = currentCart.find(item => item.id === productId);

    if (cartItem) {
        if (cartItem.qty < product.stock) {
            cartItem.qty++;
        } else {
            alert(`Stock máximo alcanzado para ${product.name}`);
            return;
        }
    } else {
        currentCart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            qty: 1
        });
    }

    updateCartUI();
}

function updateCartUI() {
    const cartList = document.getElementById("cartList");
    const orderNumSpan = document.getElementById("currentOrderNum");

    if (currentCart.length === 0) {
        cartList.innerHTML = `
            <div class="empty-cart-state" style="text-align: center; padding: 2rem; color: #888;">
                <span class="empty-icon" style="font-size: 2rem;">🍽️</span>
                <p>No hay productos en el pedido actual.</p>
                <small>Selecciona un platillo para comenzar.</small>
            </div>`;
        orderNumSpan.textContent = "Orden #---";
        updateCartTotals();
        return;
    }

    orderNumSpan.textContent = `Orden #${invoiceCounter + 1}`;
    cartList.innerHTML = "";

    currentCart.forEach((item, index) => {
        const row = document.createElement("div");
        row.className = "cart-item-row";
        row.style.cssText = "display: flex; justify-content: space-between; align-items: center; padding: 8px 0; border-bottom: 1px solid #eee;";
        row.innerHTML = `
            <div style="flex: 1;">
                <strong style="display: block; font-size: 0.9rem;">${item.name}</strong>
                <small style="color: #666;">L. ${item.price.toFixed(2)} c/u</small>
            </div>
            <div style="display: flex; align-items: center; gap: 6px;">
                <button class="btn-qty-minus" style="padding: 2px 8px;">-</button>
                <span>${item.qty}</span>
                <button class="btn-qty-plus" style="padding: 2px 8px;">+</button>
            </div>
            <div style="width: 70px; text-align: right; font-weight: bold; font-size: 0.9rem;">
                L. ${(item.price * item.qty).toFixed(2)}
            </div>
            <button class="btn-remove-item" style="background: none; border: none; color: #ef4444; cursor: pointer; margin-left: 6px;">✕</button>
        `;

        row.querySelector(".btn-qty-minus").addEventListener("click", () => changeQty(index, -1));
        row.querySelector(".btn-qty-plus").addEventListener("click", () => changeQty(index, 1));
        row.querySelector(".btn-remove-item").addEventListener("click", () => removeFromCart(index));

        cartList.appendChild(row);
    });

    updateCartTotals();
}

function changeQty(index, delta) {
    const item = currentCart[index];
    const product = products.find(p => p.id === item.id);

    if (delta > 0 && item.qty >= product.stock) {
        alert("No hay suficiente stock disponible.");
        return;
    }

    item.qty += delta;
    if (item.qty <= 0) {
        currentCart.splice(index, 1);
    }
    updateCartUI();
}

function removeFromCart(index) {
    currentCart.splice(index, 1);
    updateCartUI();
}

function calculateTotals() {
    let rawSubtotal = currentCart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    let seniorDiscount = isSeniorDiscountActive ? rawSubtotal * 0.25 : 0;
    let netSubtotal = rawSubtotal - seniorDiscount;
    let isv = netSubtotal * 0.15;
    let total = netSubtotal + isv;

    return { rawSubtotal, seniorDiscount, netSubtotal, isv, total };
}

function updateCartTotals() {
    const { rawSubtotal, seniorDiscount, isv, total } = calculateTotals();

    document.getElementById("subtotalVal").textContent = `L. ${rawSubtotal.toFixed(2)}`;
    document.getElementById("seniorDiscountVal").textContent = `- L. ${seniorDiscount.toFixed(2)}`;
    document.getElementById("isvVal").textContent = `L. ${isv.toFixed(2)}`;
    document.getElementById("totalAmt").textContent = `L. ${total.toFixed(2)}`;
}

// ==========================================
// 4. FACTURACIÓN Y PAGOS REALISTAS (EFECTIVO Y TARJETA)
// ==========================================
function initInvoiceEvents() {
    document.getElementById("cancelInvoiceBtn").addEventListener("click", () => {
        document.getElementById("invoiceModal").style.display = "none";
    });

    document.getElementById("confirmPrintInvoiceBtn").addEventListener("click", finalizeTransaction);

    // Evento de cálculo de cambio/vuelto en efectivo
    const cashInput = document.getElementById("cashReceivedInput");
    if (cashInput) {
        cashInput.addEventListener("input", calculateChange);
    }
}

function openCheckoutModal() {
    if (currentCart.length === 0) {
        alert("El carrito está vacío. Agregue productos antes de procesar.");
        return;
    }

    const { rawSubtotal, seniorDiscount, isv, total } = calculateTotals();
    const formattedInvoiceNum = `000-001-01-000${invoiceCounter + 1}`;
    const now = new Date();
    const formattedDate = `${now.toLocaleDateString()} ${now.toLocaleTimeString()}`;

    document.getElementById("invNumber").textContent = formattedInvoiceNum;
    document.getElementById("invDate").textContent = formattedDate;
    document.getElementById("clientNameInput").value = "";
    document.getElementById("clientRTNInput").value = "";
    document.getElementById("invPayMethod").textContent = selectedPaymentMethod;

    // Configurar campos según el método de pago
    const cashSection = document.getElementById("cashPaymentFields");
    const cardSection = document.getElementById("cardPaymentFields");

    if (selectedPaymentMethod === "Efectivo") {
        if (cashSection) cashSection.style.display = "block";
        if (cardSection) cardSection.style.display = "none";
        document.getElementById("cashReceivedInput").value = "";
        document.getElementById("cashChangeVal").textContent = "L. 0.00";
    } else {
        if (cashSection) cashSection.style.display = "none";
        if (cardSection) cardSection.style.display = "block";
        document.getElementById("cardNumberInput").value = "";
        document.getElementById("cardAuthInput").value = "";
    }

    // Tabla de ítems
    const invTbody = document.getElementById("invTableBody");
    invTbody.innerHTML = "";

    currentCart.forEach(item => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td style="text-align: center;">${item.qty}</td>
            <td>${item.name}</td>
            <td style="text-align: right;">L. ${item.price.toFixed(2)}</td>
            <td style="text-align: right;">L. ${(item.price * item.qty).toFixed(2)}</td>
        `;
        invTbody.appendChild(row);
    });

    document.getElementById("invSubtotal").textContent = `L. ${rawSubtotal.toFixed(2)}`;
    document.getElementById("invISV").textContent = `L. ${isv.toFixed(2)}`;

    const discRow = document.getElementById("invDiscountRow");
    if (isSeniorDiscountActive) {
        discRow.style.display = "flex";
        document.getElementById("invDiscount").textContent = `- L. ${seniorDiscount.toFixed(2)}`;
    } else {
        discRow.style.display = "none";
    }

    document.getElementById("invTotal").textContent = `L. ${total.toFixed(2)}`;
    document.getElementById("invoiceModal").style.display = "flex";
}

function calculateChange() {
    const { total } = calculateTotals();
    const cashReceived = parseFloat(document.getElementById("cashReceivedInput").value) || 0;
    const change = cashReceived - total;

    const changeEl = document.getElementById("cashChangeVal");
    if (change >= 0) {
        changeEl.textContent = `L. ${change.toFixed(2)}`;
        changeEl.style.color = "#10b981";
    } else {
        changeEl.textContent = `Faltan L. ${Math.abs(change).toFixed(2)}`;
        changeEl.style.color = "#ef4444";
    }
}

function finalizeTransaction() {
    const clientName = document.getElementById("clientNameInput").value.trim() || "Consumidor Final";
    const clientRTN = document.getElementById("clientRTNInput").value.trim() || "N/A";
    const { rawSubtotal, seniorDiscount, isv, total } = calculateTotals();

    let paymentDetails = { method: selectedPaymentMethod };

    // Validaciones de pago
    if (selectedPaymentMethod === "Efectivo") {
        const cashReceived = parseFloat(document.getElementById("cashReceivedInput").value) || 0;
        if (cashReceived < total) {
            alert(`Monto insuficiente. El cliente debe pagar al menos L. ${total.toFixed(2)}`);
            return;
        }
        paymentDetails.received = cashReceived;
        paymentDetails.change = cashReceived - total;
    } else if (selectedPaymentMethod === "Tarjeta") {
        const cardNum = document.getElementById("cardNumberInput").value.trim();
        const authNum = document.getElementById("cardAuthInput").value.trim();

        if (cardNum.length < 4 || !authNum) {
            alert("Por favor ingrese los últimos 4 dígitos de la tarjeta y el número de autorización.");
            return;
        }
        paymentDetails.cardMasked = `**** **** **** ${cardNum.slice(-4)}`;
        paymentDetails.authCode = authNum;
    }

    // Deducción de stock
    currentCart.forEach(cartItem => {
        const prod = products.find(p => p.id === cartItem.id);
        if (prod) {
            prod.stock -= cartItem.qty;
        }
    });

    invoiceCounter++;
    const invoiceNum = `000-001-01-000${invoiceCounter}`;

    // Registrar venta en historial
    salesHistory.unshift({
        number: invoiceNum,
        date: new Date().toLocaleString(),
        client: clientName,
        rtn: clientRTN,
        paymentMethod: selectedPaymentMethod,
        paymentDetails: paymentDetails,
        subtotal: rawSubtotal,
        discount: seniorDiscount,
        isv: isv,
        total: total,
        status: "Completada",
        items: [...currentCart]
    });

    // Limpiar estado
    currentCart = [];
    document.getElementById("seniorDiscountCheck").checked = false;
    isSeniorDiscountActive = false;
    document.getElementById("discountRow").style.display = "none";

    document.getElementById("invoiceModal").style.display = "none";
    
    let msg = `Factura ${invoiceNum} procesada con éxito.`;
    if (selectedPaymentMethod === "Efectivo") {
        msg += `\nVuelto a entregar: L. ${paymentDetails.change.toFixed(2)}`;
    }
    alert(msg);

    renderProductCatalog();
    updateCartUI();
}

// ==========================================
// 5. GESTIÓN DE INVENTARIO
// ==========================================
function initInventoryEvents() {
    const productModal = document.getElementById("productModal");
    const addNewBtn = document.getElementById("addNewProductBtn");
    const closeBtn = document.getElementById("closeProductModal");
    const cancelBtn = document.getElementById("btnCancelProdModal");
    const productForm = document.getElementById("productForm");

    if (addNewBtn) {
        addNewBtn.addEventListener("click", () => {
            document.getElementById("productModalTitle").textContent = "Agregar Nuevo Platillo al Inventario";
            productForm.reset();
            document.getElementById("prodEditId").value = "";
            productModal.style.display = "flex";
        });
    }

    const closeModal = () => productModal.style.display = "none";
    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (cancelBtn) cancelBtn.addEventListener("click", closeModal);

    if (productForm) {
        productForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const editId = document.getElementById("prodEditId").value;
            const name = document.getElementById("prodName").value.trim();
            const category = document.getElementById("prodCategory").value;
            const price = parseFloat(document.getElementById("prodPrice").value);
            const stock = parseInt(document.getElementById("prodStock").value, 10);
            const image = document.getElementById("prodImage").value.trim() || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=300";

            if (editId) {
                const prod = products.find(p => p.id === parseInt(editId, 10));
                if (prod) {
                    prod.name = name;
                    prod.category = category;
                    prod.price = price;
                    prod.stock = stock;
                    prod.image = image;
                }
            } else {
                const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
                products.push({ id: newId, name, category, price, stock, image });
            }

            closeModal();
            renderInventoryTable();
            renderProductCatalog();
        });
    }
}

function renderInventoryTable() {
    const tbody = document.getElementById("inventoryTableBody");
    tbody.innerHTML = "";

    products.forEach(prod => {
        const row = document.createElement("tr");

        let statusBadge = `<span style="background: #10b981; color: #fff; padding: 3px 8px; border-radius: 12px; font-size: 0.8rem;">Suficiente</span>`;
        if (prod.stock === 0) {
            statusBadge = `<span style="background: #ef4444; color: #fff; padding: 3px 8px; border-radius: 12px; font-size: 0.8rem;">Agotado</span>`;
        } else if (prod.stock <= 5) {
            statusBadge = `<span style="background: #f59e0b; color: #fff; padding: 3px 8px; border-radius: 12px; font-size: 0.8rem;">Crítico</span>`;
        }

        row.innerHTML = `
            <td>#${prod.id}</td>
            <td><strong>${prod.name}</strong></td>
            <td style="text-transform: capitalize;">${prod.category}</td>
            <td>L. ${prod.price.toFixed(2)}</td>
            <td>${prod.stock}</td>
            <td>${statusBadge}</td>
            <td>
                <button class="btn btn-outline btn-sm btn-edit-prod">Editar</button>
            </td>
        `;

        row.querySelector(".btn-edit-prod").addEventListener("click", () => editProduct(prod.id));
        tbody.appendChild(row);
    });
}

function editProduct(id) {
    const prod = products.find(p => p.id === id);
    if (!prod) return;

    document.getElementById("prodEditId").value = prod.id;
    document.getElementById("prodName").value = prod.name;
    document.getElementById("prodCategory").value = prod.category;
    document.getElementById("prodPrice").value = prod.price;
    document.getElementById("prodStock").value = prod.stock;
    document.getElementById("prodImage").value = prod.image;

    document.getElementById("productModalTitle").textContent = "Editar Platillo / Insumo";
    document.getElementById("productModal").style.display = "flex";
}

// ==========================================
// 6. HISTORIAL Y ANULACIONES
// ==========================================
function renderSalesHistoryTable() {
    const tbody = document.getElementById("historyTableBody");
    const countLabel = document.getElementById("totalInvoicesCount");
    tbody.innerHTML = "";
    countLabel.textContent = salesHistory.length;

    if (salesHistory.length === 0) {
        tbody.innerHTML = `<tr><td colspan="8" style="text-align: center; color: #888;">No hay ventas registradas aún.</td></tr>`;
        return;
    }

    salesHistory.forEach((inv, index) => {
        const isCancelled = inv.status === "Anulada";
        const row = document.createElement("tr");
        if (isCancelled) row.style.opacity = "0.6";

        let paymentDetailStr = inv.paymentMethod;
        if (inv.paymentMethod === "Efectivo" && inv.paymentDetails) {
            paymentDetailStr += ` (Rec: L.${inv.paymentDetails.received.toFixed(2)})`;
        } else if (inv.paymentMethod === "Tarjeta" && inv.paymentDetails) {
            paymentDetailStr += ` (${inv.paymentDetails.cardMasked})`;
        }

        row.innerHTML = `
            <td><strong>${inv.number}</strong></td>
            <td>${inv.date}</td>
            <td>${inv.client}</td>
            <td>${paymentDetailStr}</td>
            <td>L. ${inv.isv.toFixed(2)}</td>
            <td><strong>L. ${inv.total.toFixed(2)}</strong></td>
            <td>
                <span style="color: ${isCancelled ? '#ef4444' : '#10b981'}; font-weight: bold;">
                    ${inv.status}
                </span>
            </td>
            <td>
                ${!isCancelled ? `<button class="btn btn-danger btn-sm btn-cancel-inv">Anular</button>` : '---'}
            </td>
        `;

        if (!isCancelled) {
            row.querySelector(".btn-cancel-inv").addEventListener("click", () => cancelInvoice(index));
        }

        tbody.appendChild(row);
    });
}

function cancelInvoice(index) {
    const inv = salesHistory[index];
    if (confirm(`¿Está seguro de anular la factura ${inv.number}? El stock será reingresado automáticamente.`)) {
        inv.status = "Anulada";

        // Reingresar stock
        inv.items.forEach(item => {
            const prod = products.find(p => p.id === item.id);
            if (prod) prod.stock += item.qty;
        });

        renderSalesHistoryTable();
        renderProductCatalog();
    }
}

// ==========================================
// 7. ARQUEO Y CIERRE DE CAJA
// ==========================================
function initCashClosureEvents() {
    const closureBtn = document.getElementById("performClosureBtn");
    if (closureBtn) {
        closureBtn.addEventListener("click", () => {
            if (salesHistory.length === 0) {
                alert("No hay transacciones registradas para realizar el cierre.");
                return;
            }

            if (confirm("¿Desea generar el Cierre Definitivo de Jornada? Esta acción consolidará los totales.")) {
                alert("Cierre de caja completado con éxito. Se ha generado el informe de auditoría.");
            }
        });
    }
}

function renderCashClosureMetrics() {
    const activeSales = salesHistory.filter(inv => inv.status === "Completada");

    const totalGross = activeSales.reduce((sum, inv) => sum + inv.total, 0);
    const totalISV = activeSales.reduce((sum, inv) => sum + inv.isv, 0);
    const totalDiscounts = activeSales.reduce((sum, inv) => sum + inv.discount, 0);
    const invoicesCount = activeSales.length;

    const totalCash = activeSales
        .filter(inv => inv.paymentMethod === "Efectivo")
        .reduce((sum, inv) => sum + inv.total, 0);

    const totalCard = activeSales
        .filter(inv => inv.paymentMethod === "Tarjeta")
        .reduce((sum, inv) => sum + inv.total, 0);

    document.getElementById("closureTotalGross").textContent = `L. ${totalGross.toFixed(2)}`;
    document.getElementById("closureTotalISV").textContent = `L. ${totalISV.toFixed(2)}`;
    document.getElementById("closureTotalDiscounts").textContent = `L. ${totalDiscounts.toFixed(2)}`;
    document.getElementById("closureTotalInvoices").textContent = invoicesCount;

    document.getElementById("closureCash").textContent = `L. ${totalCash.toFixed(2)}`;
    document.getElementById("closureCard").textContent = `L. ${totalCard.toFixed(2)}`;
}