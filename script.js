document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
  const navFilterLinks = Array.from(document.querySelectorAll(".nav a[data-filter]"));
  const productGrid = document.getElementById("productGrid");
  const productCards = Array.from(document.querySelectorAll(".product-card"));
  const searchInput = document.getElementById("searchInput");
  const emptyState = document.getElementById("emptyState");

  const storefrontView = document.getElementById("storefrontView");
  const authPage = document.getElementById("authPage");
  const adminDashboardPage = document.getElementById("adminDashboardPage");
  const checkoutPage = document.getElementById("checkoutPage");
  const thankYouPage = document.getElementById("thankYouPage");

  const brandHomeLink = document.getElementById("brandHomeLink");
  const footerHomeLink = document.getElementById("footerHomeLink");
  const backHomeFromThanksBtn = document.getElementById("backHomeFromThanksBtn");
  const backFromCheckoutBtn = document.getElementById("backFromCheckoutBtn");

  // صفحة اللوج إن والداش بورد
  const openLoginPageBtn = document.getElementById("openLoginPageBtn");
  const backFromAuthBtn = document.getElementById("backFromAuthBtn");
  const loginTabBtn = document.getElementById("loginTabBtn");
  const signupTabBtn = document.getElementById("signupTabBtn");
  const loginForm = document.getElementById("loginForm");
  const signupForm = document.getElementById("signupForm");
  const loginIdentifier = document.getElementById("loginIdentifier");
  const loginPassword = document.getElementById("loginPassword");
  const loginErrorMsg = document.getElementById("loginErrorMsg");
  const loginSuccessMsg = document.getElementById("loginSuccessMsg");
  const signupFullName = document.getElementById("signupFullName");
  const signupPhone = document.getElementById("signupPhone");
  const signupPassword = document.getElementById("signupPassword");
  const signupErrorMsg = document.getElementById("signupErrorMsg");
  const signupSuccessMsg = document.getElementById("signupSuccessMsg");

  const dashGoStoreBtn = document.getElementById("dashGoStoreBtn");
  const dashLogoutBtn = document.getElementById("dashLogoutBtn");
  const statOrdersCount = document.getElementById("statOrdersCount");
  const statItemsCount = document.getElementById("statItemsCount");
  const statRevenueTotal = document.getElementById("statRevenueTotal");
  const statMethodsBreakdown = document.getElementById("statMethodsBreakdown");
  const clearOrdersLogBtn = document.getElementById("clearOrdersLogBtn");
  const dashEmptyState = document.getElementById("dashEmptyState");
  const ordersTableScroll = document.getElementById("ordersTableScroll");
  const ordersTableBody = document.getElementById("ordersTableBody");
  const orderFilterChips = Array.from(document.querySelectorAll(".dash-chip[data-order-filter]"));

  // السلة
  const openCartBtn = document.getElementById("openCartBtn");
  const closeCartBtn = document.getElementById("closeCartBtn");
  const cartBackdrop = document.getElementById("cartBackdrop");
  const cartDrawer = document.getElementById("cartDrawer");
  const cartItemsEl = document.getElementById("cartItems");
  const cartCountEl = document.getElementById("cartCount");
  const cartTotalQtyEl = document.getElementById("cartTotalQty");
  const cartTotalPriceEl = document.getElementById("cartTotalPrice");
  const clearCartBtn = document.getElementById("clearCartBtn");
  const goCashCheckoutBtn = document.getElementById("goCashCheckoutBtn");
  const goOnlineCheckoutBtn = document.getElementById("goOnlineCheckoutBtn");
  const cartFeedbackEl = document.getElementById("cartFeedback");

  const checkoutQtyText = document.getElementById("checkoutQtyText");
  const checkoutTotalText = document.getElementById("checkoutTotalText");
  const switchCashBtn = document.getElementById("switchCashBtn");
  const switchOnlineBtn = document.getElementById("switchOnlineBtn");
  const cashColumn = document.getElementById("cashColumn");
  const instapayColumn = document.getElementById("instapayColumn");

  // فورم الكاش
  const cashCheckoutForm = document.getElementById("cashCheckoutForm");
  const cashFirstName = document.getElementById("cashFirstName");
  const cashLastName = document.getElementById("cashLastName");
  const cashPhone = document.getElementById("cashPhone");
  const cashAltPhone = document.getElementById("cashAltPhone");
  const cashEmail = document.getElementById("cashEmail");
  const cashCity = document.getElementById("cashCity");
  const cashStreet = document.getElementById("cashStreet");
  const cashAddressDetails = document.getElementById("cashAddressDetails");
  const cashErrorMsg = document.getElementById("cashErrorMsg");
  const confirmCashOrderBtn = document.getElementById("confirmCashOrderBtn");

  // فورم إنستا باي
  const instapayCheckoutForm = document.getElementById("instapayCheckoutForm");
  const instapayFirstName = document.getElementById("instapayFirstName");
  const instapayLastName = document.getElementById("instapayLastName");
  const instapayPhone = document.getElementById("instapayPhone");
  const instapayAltPhone = document.getElementById("instapayAltPhone");
  const instapayEmail = document.getElementById("instapayEmail");
  const instapayCity = document.getElementById("instapayCity");
  const instapayStreet = document.getElementById("instapayStreet");
  const instapayAddressDetails = document.getElementById("instapayAddressDetails");
  const copyInstapayBtn = document.getElementById("copyInstapayBtn");
  const instapayAmount = document.getElementById("instapayAmount");
  const instapayScreenshot = document.getElementById("instapayScreenshot");
  const instapayErrorMsg = document.getElementById("instapayErrorMsg");
  const confirmInstapayOrderBtn = document.getElementById("confirmInstapayOrderBtn");

  const thankYouSummary = document.getElementById("thankYouSummary");

  const CART_KEY = "eagle_factory_cart_v6";
  const ORDERS_KEY = "eagle_factory_orders_log_v2";
  const USERS_KEY = "eagle_factory_users_v2";
  const INSTAPAY_NUMBER = "01228566755";
  const OWNER_EMAIL = "philopateer740@gmail.com";

  // بيانات دخول الداش بورد
  const ADMIN_USERNAME = "philo123";
  const ADMIN_PASSWORD = "philo123";

  let activeCategory = "women";
  let activeOrderFilter = "all";
  let cart = loadJSON(CART_KEY, []);
  let ordersLog = loadJSON(ORDERS_KEY, []);
  let usersList = loadJSON(USERS_KEY, []);

  const CATEGORY_SYNONYMS = {
    women: ["حريمي", "بناتي", "نسائي", "جينز حريمي", "وايد ليج", "بالون"],
    men: ["رجالي", "شبابي", "رجالى"],
    sweatpants: ["سويت بانتس", "سويت بانس", "سويت بانت", "شروال", "تريننج", "بانتس"],
    kids: ["أطفال", "اطفال", "طفل", "بيبي", "كريسماس", "christmas", "merry"]
  };

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed ?? fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // تجاهل أخطاء التخزين المحلي
    }
  }

  function hideAllPages() {
    if (storefrontView) storefrontView.hidden = true;
    if (authPage) authPage.hidden = true;
    if (adminDashboardPage) adminDashboardPage.hidden = true;
    if (checkoutPage) checkoutPage.hidden = true;
    if (thankYouPage) thankYouPage.hidden = true;
  }

  function showStorePage(targetId = null) {
    hideAllPages();
    if (storefrontView) storefrontView.hidden = false;

    if (targetId) {
      const el = document.getElementById(targetId);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function openAuthPage(mode = "login") {
    closeCart();
    hideAllPages();
    if (authPage) authPage.hidden = false;
    switchAuthTab(mode);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openAdminDashboard() {
    hideAllPages();
    if (adminDashboardPage) adminDashboardPage.hidden = false;
    renderAdminDashboard();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // التبديل الحصري لطرق الدفع: يظهر الطريقة المختارة فقط ويخفي التانية تماماً
  function setCheckoutMethod(method) {
    const isCash = method === "cash";
    if (cashColumn) cashColumn.hidden = !isCash;
    if (instapayColumn) instapayColumn.hidden = isCash;

    if (switchCashBtn) switchCashBtn.classList.toggle("active", isCash);
    if (switchOnlineBtn) switchOnlineBtn.classList.toggle("active", !isCash);

    if (cashErrorMsg) cashErrorMsg.hidden = true;
    if (instapayErrorMsg) instapayErrorMsg.hidden = true;
  }

  function openCheckoutPage(focusMethod = "cash") {
    hideAllPages();
    if (checkoutPage) checkoutPage.hidden = false;

    if (checkoutQtyText) checkoutQtyText.textContent = `${getTotalQty()} قطعة`;
    if (checkoutTotalText) checkoutTotalText.textContent = `${getTotalPrice()} ج.م`;

    if (instapayAmount && getTotalPrice() > 0 && !instapayAmount.value) {
      instapayAmount.value = String(getTotalPrice());
    }

    setCheckoutMethod(focusMethod);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (switchCashBtn) {
    switchCashBtn.addEventListener("click", () => setCheckoutMethod("cash"));
  }

  if (switchOnlineBtn) {
    switchOnlineBtn.addEventListener("click", () => setCheckoutMethod("instapay"));
  }

  if (backFromCheckoutBtn) {
    backFromCheckoutBtn.addEventListener("click", () => showStorePage("products"));
  }

  function openThankYouPage(messageText) {
    hideAllPages();
    if (thankYouPage) thankYouPage.hidden = false;
    if (thankYouSummary && messageText) {
      thankYouSummary.textContent = messageText;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (openLoginPageBtn) {
    openLoginPageBtn.addEventListener("click", () => openAuthPage("login"));
  }

  // فتح صفحة الدخول عند الطلب: عبر هاش #login أو #auth أو اختصار Alt+L
  function handleHashRoute() {
    const h = window.location.hash.toLowerCase();
    if (h === "#login" || h === "#auth") {
      openAuthPage("login");
    } else if (h === "#signup") {
      openAuthPage("signup");
    }
  }

  window.addEventListener("hashchange", handleHashRoute);
  document.addEventListener("keydown", (e) => {
    if (e.altKey && (e.key === "l" || e.key === "L")) {
      e.preventDefault();
      openAuthPage("login");
    }
  });

  function switchAuthTab(mode) {
    const isLogin = mode === "login";
    if (loginTabBtn) {
      loginTabBtn.classList.toggle("active", isLogin);
      loginTabBtn.setAttribute("aria-selected", String(isLogin));
    }
    if (signupTabBtn) {
      signupTabBtn.classList.toggle("active", !isLogin);
      signupTabBtn.setAttribute("aria-selected", String(!isLogin));
    }
    if (loginForm) loginForm.hidden = !isLogin;
    if (signupForm) signupForm.hidden = isLogin;
    if (loginErrorMsg) loginErrorMsg.hidden = true;
    if (loginSuccessMsg) loginSuccessMsg.hidden = true;
    if (signupErrorMsg) signupErrorMsg.hidden = true;
    if (signupSuccessMsg) signupSuccessMsg.hidden = true;
  }

  if (loginTabBtn) loginTabBtn.addEventListener("click", () => switchAuthTab("login"));
  if (signupTabBtn) signupTabBtn.addEventListener("click", () => switchAuthTab("signup"));

  if (backFromAuthBtn) {
    backFromAuthBtn.addEventListener("click", () => {
      if (window.location.hash === "#login" || window.location.hash === "#auth" || window.location.hash === "#signup") {
        history.replaceState(null, "", "#home");
      }
      showStorePage("home");
    });
  }

  function normalizeArabic(str) {
    return (str || "")
      .toLowerCase()
      .replace(/[أإآ]/g, "ا")
      .replace(/ى/g, "ي")
      .replace(/ة/g, "ه")
      .replace(/\s+/g, " ")
      .trim();
  }

  // تسجيل الدخول (يدخل الأدمن باليوزر نيم: philo123 والباسورد: philo123)
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (loginErrorMsg) loginErrorMsg.hidden = true;
      if (loginSuccessMsg) loginSuccessMsg.hidden = true;

      const idVal = loginIdentifier ? loginIdentifier.value.trim() : "";
      const passVal = loginPassword ? loginPassword.value.trim() : "";

      if (idVal.toLowerCase() === ADMIN_USERNAME && passVal === ADMIN_PASSWORD) {
        loginForm.reset();
        openAdminDashboard();
        return;
      }

      const foundUser = usersList.find(
        (u) =>
          (normalizeArabic(u.phone) === normalizeArabic(idVal) ||
            normalizeArabic(u.fullName) === normalizeArabic(idVal)) &&
          u.password === passVal
      );

      if (foundUser) {
        if (loginSuccessMsg) {
          loginSuccessMsg.textContent = `أهلًا بك يا ${foundUser.fullName}! تم تسجيل دخولك بنجاح.`;
          loginSuccessMsg.hidden = false;
        }
        loginForm.reset();
        setTimeout(() => showStorePage("products"), 600);
        return;
      }

      if (loginErrorMsg) {
        loginErrorMsg.textContent = "اليوزر نيم أو الباسورد غير صحيح. لو لسه جديد تقدر تعمل إنشاء حساب جديد.";
        loginErrorMsg.hidden = false;
      }
    });
  }

  // إنشاء حساب جديد
  if (signupForm) {
    signupForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (signupErrorMsg) signupErrorMsg.hidden = true;
      if (signupSuccessMsg) signupSuccessMsg.hidden = true;

      const fullName = signupFullName ? signupFullName.value.trim() : "";
      const phone = signupPhone ? signupPhone.value.trim() : "";
      const password = signupPassword ? signupPassword.value.trim() : "";

      if (!fullName || !phone || !password) return;

      usersList.push({
        fullName,
        phone,
        password,
        createdAt: new Date().toLocaleString("ar-EG")
      });
      saveJSON(USERS_KEY, usersList);

      if (signupSuccessMsg) {
        signupSuccessMsg.textContent = `تم إنشاء حسابك بنجاح يا ${fullName}!`;
        signupSuccessMsg.hidden = false;
      }
      signupForm.reset();
      setTimeout(() => showStorePage("products"), 700);
    });
  }

  // الداش بورد
  function renderAdminDashboard() {
    const totalOrders = ordersLog.length;
    const totalItems = ordersLog.reduce((sum, ord) => sum + Number(ord.itemsCount || 0), 0);
    const totalRevenue = ordersLog.reduce((sum, ord) => sum + Number(ord.amount || 0), 0);
    const instapayCount = ordersLog.filter((ord) => ord.methodType === "instapay").length;
    const cashCount = ordersLog.filter((ord) => ord.methodType === "cash").length;

    if (statOrdersCount) statOrdersCount.textContent = String(totalOrders);
    if (statItemsCount) statItemsCount.textContent = `${totalItems} قطعة`;
    if (statRevenueTotal) statRevenueTotal.textContent = `${totalRevenue} ج.م`;
    if (statMethodsBreakdown) {
      statMethodsBreakdown.textContent = `${instapayCount} إنستا باي • ${cashCount} كاش`;
    }

    const filteredOrders =
      activeOrderFilter === "all"
        ? ordersLog
        : ordersLog.filter((ord) => ord.methodType === activeOrderFilter);

    if (!ordersTableBody) return;
    ordersTableBody.innerHTML = "";

    if (filteredOrders.length === 0) {
      if (dashEmptyState) dashEmptyState.hidden = false;
      if (ordersTableScroll) ordersTableScroll.hidden = true;
      return;
    }

    if (dashEmptyState) dashEmptyState.hidden = true;
    if (ordersTableScroll) ordersTableScroll.hidden = false;

    filteredOrders.forEach((ord) => {
      const tr = document.createElement("tr");
      const currentStatus = ord.status || "قيد المراجعة";
      tr.innerHTML = `
        <td><strong>${ord.customerName}</strong></td>
        <td dir="ltr">${ord.phone}</td>
        <td>${ord.address}</td>
        <td>${ord.paymentMethod}</td>
        <td>${ord.itemsText}</td>
        <td><strong>${ord.amount} ج.م</strong></td>
        <td>
          <select class="status-select" data-order-id="${ord.id}" aria-label="حالة الطلب">
            <option value="قيد المراجعة" ${currentStatus === "قيد المراجعة" ? "selected" : ""}>قيد المراجعة</option>
            <option value="تم التأكيد" ${currentStatus === "تم التأكيد" ? "selected" : ""}>تم التأكيد</option>
            <option value="تم التسليم" ${currentStatus === "تم التسليم" ? "selected" : ""}>تم التسليم</option>
          </select>
        </td>
        <td>
          <button class="delete-order-btn" type="button" data-delete-id="${ord.id}">حذف</button>
        </td>
      `;
      ordersTableBody.appendChild(tr);
    });
  }

  function recordOrderInDashboard(orderObj) {
    ordersLog.unshift({
      id: `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      status: "قيد المراجعة",
      ...orderObj
    });
    saveJSON(ORDERS_KEY, ordersLog);
    renderAdminDashboard();
  }

  orderFilterChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      activeOrderFilter = chip.dataset.orderFilter || "all";
      orderFilterChips.forEach((c) => c.classList.toggle("active", c === chip));
      renderAdminDashboard();
    });
  });

  if (ordersTableBody) {
    ordersTableBody.addEventListener("change", (e) => {
      const sel = e.target.closest(".status-select");
      if (!sel) return;
      const id = sel.dataset.orderId;
      const target = ordersLog.find((o) => o.id === id);
      if (target) {
        target.status = sel.value;
        saveJSON(ORDERS_KEY, ordersLog);
      }
    });

    ordersTableBody.addEventListener("click", (e) => {
      const delBtn = e.target.closest(".delete-order-btn");
      if (!delBtn) return;
      const id = delBtn.dataset.deleteId;
      ordersLog = ordersLog.filter((o) => o.id !== id);
      saveJSON(ORDERS_KEY, ordersLog);
      renderAdminDashboard();
    });
  }

  if (dashGoStoreBtn) {
    dashGoStoreBtn.addEventListener("click", () => showStorePage("home"));
  }

  if (dashLogoutBtn) {
    dashLogoutBtn.addEventListener("click", () => showStorePage("home"));
  }

  if (clearOrdersLogBtn) {
    clearOrdersLogBtn.addEventListener("click", () => {
      ordersLog = [];
      saveJSON(ORDERS_KEY, []);
      renderAdminDashboard();
    });
  }

  // الضغط على لوجو النسر المصري من أي صفحة يرجع للمتجر الرئيسي
  [brandHomeLink, footerHomeLink].forEach((link) => {
    if (!link) return;
    link.addEventListener("click", (e) => {
      if (!storefrontView || storefrontView.hidden) {
        e.preventDefault();
        showStorePage("home");
      }
    });
  });

  if (backHomeFromThanksBtn) {
    backHomeFromThanksBtn.addEventListener("click", () => showStorePage("home"));
  }

  // قائمة الموبايل
  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", (e) => {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");

        const filterCat = link.dataset.filter;
        const navTarget = link.dataset.nav;
        if (storefrontView && storefrontView.hidden) {
          e.preventDefault();
          showStorePage(navTarget || "products");
          if (filterCat) setActiveCategory(filterCat);
        }
      });
    });
  }

  function updateCategoryCounts() {
    const counts = { women: 0, men: 0, sweatpants: 0, kids: 0 };
    productCards.forEach((card) => {
      const cat = card.dataset.category;
      if (cat && Object.prototype.hasOwnProperty.call(counts, cat)) {
        counts[cat] += 1;
      }
    });

    document.querySelectorAll(".filter-count[data-count-for]").forEach((el) => {
      const cat = el.dataset.countFor;
      el.textContent = `${counts[cat] || 0} قطعة`;
    });
  }

  function getMatchedCategoriesFromQuery(rawQuery) {
    const q = normalizeArabic(rawQuery);
    if (!q) return [];

    const matched = new Set();
    Object.entries(CATEGORY_SYNONYMS).forEach(([category, words]) => {
      words.forEach((w) => {
        const nw = normalizeArabic(w);
        if (q.includes(nw) || nw.includes(q)) {
          matched.add(category);
        }
      });
    });

    return Array.from(matched);
  }

  function applyFilters() {
    const rawQuery = searchInput ? searchInput.value : "";
    const query = normalizeArabic(rawQuery);
    const matchedCategories = query ? getMatchedCategoriesFromQuery(query) : [];
    let visibleCount = 0;

    productCards.forEach((card) => {
      const cardCategory = card.dataset.category || "";
      const cardName = normalizeArabic(
        `${card.dataset.name || ""} ${card.dataset.color || ""} ${cardCategory} ${card.textContent || ""}`
      );

      let shouldShow = false;
      if (!query) {
        shouldShow = cardCategory === activeCategory;
      } else {
        shouldShow = cardName.includes(query) || matchedCategories.includes(cardCategory);
      }

      card.hidden = !shouldShow;
      if (shouldShow) visibleCount++;
    });

    if (emptyState) {
      emptyState.hidden = visibleCount > 0;
    }
  }

  function setActiveCategory(category) {
    activeCategory = category;
    filterButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.filter === category);
    });
    if (searchInput) searchInput.value = "";
    applyFilters();
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => setActiveCategory(btn.dataset.filter));
  });

  navFilterLinks.forEach((link) => {
    link.addEventListener("click", () => setActiveCategory(link.dataset.filter));
  });

  if (searchInput) {
    searchInput.addEventListener("input", applyFilters);
  }

  // السلة
  function openCart() {
    if (!cartDrawer || !cartBackdrop) return;
    cartDrawer.classList.add("open");
    cartDrawer.setAttribute("aria-hidden", "false");
    cartBackdrop.hidden = false;
  }

  function closeCart() {
    if (!cartDrawer || !cartBackdrop) return;
    cartDrawer.classList.remove("open");
    cartDrawer.setAttribute("aria-hidden", "true");
    cartBackdrop.hidden = true;
  }

  if (openCartBtn) openCartBtn.addEventListener("click", openCart);
  if (closeCartBtn) closeCartBtn.addEventListener("click", closeCart);
  if (cartBackdrop) cartBackdrop.addEventListener("click", closeCart);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeCart();
  });

  function getTotalPrice() {
    return cart.reduce((sum, item) => sum + Number(item.price || 0) * Number(item.qty || 1), 0);
  }

  function getTotalQty() {
    return cart.reduce((sum, item) => sum + Number(item.qty || 1), 0);
  }

  function showCartMessage(text) {
    if (!cartFeedbackEl) return;
    cartFeedbackEl.textContent = text;
    cartFeedbackEl.hidden = false;
  }

  function hideCartMessage() {
    if (!cartFeedbackEl) return;
    cartFeedbackEl.textContent = "";
    cartFeedbackEl.hidden = true;
  }

  function addToCart(item) {
    const existing = cart.find((entry) => entry.id === item.id);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ ...item, qty: 1 });
    }
    hideCartMessage();
    saveJSON(CART_KEY, cart);
    renderCart();
  }

  function updateQty(id, delta) {
    const target = cart.find((entry) => entry.id === id);
    if (!target) return;
    target.qty += delta;
    if (target.qty <= 0) {
      cart = cart.filter((entry) => entry.id !== id);
    }
    hideCartMessage();
    saveJSON(CART_KEY, cart);
    renderCart();
  }

  function removeItem(id) {
    cart = cart.filter((entry) => entry.id !== id);
    hideCartMessage();
    saveJSON(CART_KEY, cart);
    renderCart();
  }

  function renderCart() {
    if (!cartItemsEl) return;

    const totalQty = getTotalQty();
    const totalPrice = getTotalPrice();

    if (cartCountEl) cartCountEl.textContent = String(totalQty);
    if (cartTotalQtyEl) cartTotalQtyEl.textContent = `${totalQty} قطعة`;
    if (cartTotalPriceEl) cartTotalPriceEl.textContent = `${totalPrice} ج.م`;
    if (checkoutQtyText) checkoutQtyText.textContent = `${totalQty} قطعة`;
    if (checkoutTotalText) checkoutTotalText.textContent = `${totalPrice} ج.م`;

    cartItemsEl.innerHTML = "";

    if (cart.length === 0) {
      const emptyP = document.createElement("p");
      emptyP.className = "cart-empty";
      emptyP.textContent = "السلة فاضية حاليًا. اختار أي قطعة تعجبك وضيفها.";
      cartItemsEl.appendChild(emptyP);
      return;
    }

    cart.forEach((item) => {
      const row = document.createElement("div");
      row.className = "cart-item";
      row.innerHTML = `
        <img src="${item.image}" alt="${item.name}">
        <div>
          <p class="cart-item-title">${item.name}</p>
          <p class="cart-item-meta">${item.color} • ${item.price} ج.م للقطعة</p>
          <span class="cart-item-price">${item.price * item.qty} ج.م</span>
        </div>
        <div class="cart-qty-controls">
          <button class="qty-btn" type="button" data-action="inc" data-id="${item.id}" aria-label="زيادة الكمية">+</button>
          <span>${item.qty}</span>
          <button class="qty-btn" type="button" data-action="dec" data-id="${item.id}" aria-label="تقليل الكمية">-</button>
          <button class="cart-remove-btn" type="button" data-action="remove" data-id="${item.id}" aria-label="حذف المنتج">✕</button>
        </div>
      `;
      cartItemsEl.appendChild(row);
    });
  }

  if (productGrid) {
    productGrid.addEventListener("click", (e) => {
      const addBtn = e.target.closest(".add-to-cart-btn");
      if (!addBtn) return;

      const card = addBtn.closest(".product-card");
      if (!card) return;

      const imgEl = card.querySelector("img");
      const titleEl = card.querySelector("h3");
      const name = titleEl ? titleEl.textContent.trim() : card.dataset.name || "منتج";
      const color = card.dataset.color || "";
      const price = Number(card.dataset.price || 0);
      const image = imgEl ? imgEl.getAttribute("src") : "./eagle-logo.jpg";
      const id = `${image}__${color}__${name}`;

      addToCart({ id, name, color, price, image });

      addBtn.textContent = "تمت الإضافة ✓";
      addBtn.classList.add("added");
      setTimeout(() => {
        addBtn.textContent = "أضف للسلة +";
        addBtn.classList.remove("added");
      }, 900);
    });
  }

  if (cartItemsEl) {
    cartItemsEl.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-action]");
      if (!btn) return;
      const id = btn.dataset.id;
      const action = btn.dataset.action;

      if (action === "inc") updateQty(id, 1);
      else if (action === "dec") updateQty(id, -1);
      else if (action === "remove") removeItem(id);
    });
  }

  if (clearCartBtn) {
    clearCartBtn.addEventListener("click", () => {
      cart = [];
      hideCartMessage();
      saveJSON(CART_KEY, cart);
      renderCart();
    });
  }

  if (goCashCheckoutBtn) {
    goCashCheckoutBtn.addEventListener("click", () => {
      if (cart.length === 0) {
        showCartMessage("السلة فاضية! ضيف منتج الأول قبل إتمام الطلب.");
        return;
      }
      closeCart();
      openCheckoutPage("cash");
    });
  }

  if (goOnlineCheckoutBtn) {
    goOnlineCheckoutBtn.addEventListener("click", () => {
      if (cart.length === 0) {
        showCartMessage("السلة فاضية! ضيف منتج الأول قبل الدفع الأونلاين.");
        return;
      }
      closeCart();
      openCheckoutPage("instapay");
    });
  }

  if (copyInstapayBtn) {
    copyInstapayBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(INSTAPAY_NUMBER);
      } catch {
        // بديل في حال منع النسخ التلقائي
      }
      copyInstapayBtn.textContent = "تم النسخ ✓";
      setTimeout(() => {
        copyInstapayBtn.textContent = "نسخ الرقم";
      }, 1200);
    });
  }

  function getItemsSummaryText() {
    return cart.length
      ? cart
          .map((item) => `${item.name} (${item.color}) × ${item.qty} = ${item.price * item.qty} ج.م`)
          .join(" | ")
      : "طلب مباشر";
  }

  async function sendOrderEmail(formData) {
    const res = await fetch(`https://formsubmit.co/ajax/${OWNER_EMAIL}`, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: formData
    });
    return res.ok;
  }

  // تأكيد الطلب - كاش عند الاستلام
  if (cashCheckoutForm) {
    cashCheckoutForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (cashErrorMsg) {
        cashErrorMsg.hidden = true;
        cashErrorMsg.textContent = "";
      }

      if (cart.length === 0) {
        if (cashErrorMsg) {
          cashErrorMsg.textContent = "السلة فاضية، ارجع وأضف منتجات أولًا.";
          cashErrorMsg.hidden = false;
        }
        return;
      }

      const firstName = cashFirstName ? cashFirstName.value.trim() : "";
      const lastName = cashLastName ? cashLastName.value.trim() : "";
      const fullName = `${firstName} ${lastName}`.trim();
      const phone = cashPhone ? cashPhone.value.trim() : "";
      const altPhone = cashAltPhone && cashAltPhone.value.trim() ? cashAltPhone.value.trim() : "غير متوفر";
      const email = cashEmail && cashEmail.value.trim() ? cashEmail.value.trim() : "غير متوفر (اختياري)";
      const city = cashCity ? cashCity.value.trim() : "";
      const street = cashStreet ? cashStreet.value.trim() : "";
      const addressDetails = cashAddressDetails ? cashAddressDetails.value.trim() : "";
      const totalPrice = getTotalPrice();
      const itemsQty = getTotalQty();
      const itemsText = getItemsSummaryText();
      const fullAddress = `${city} - ${street} - ${addressDetails}`;

      const formData = new FormData();
      formData.append("_subject", `طلب جديد (كاش عند الاستلام) - ${fullName} - ${totalPrice} جنيه`);
      formData.append("_template", "table");
      formData.append("طريقة الدفع", "الدفع عند الاستلام (كاش)");
      formData.append("الاسم الكامل", fullName);
      formData.append("رقم التليفون", phone);
      formData.append("رقم التليفون البديل", altPhone);
      formData.append("الإيميل", email);
      formData.append("العنوان بالتفصيل", fullAddress);
      formData.append("المنتجات", itemsText);
      formData.append("الإجمالي المطلوب", `${totalPrice} جنيه`);

      if (confirmCashOrderBtn) {
        confirmCashOrderBtn.disabled = true;
        confirmCashOrderBtn.textContent = "جاري تأكيد الطلب...";
      }

      try {
        await sendOrderEmail(formData);
      } catch {
        // المتابعة لصفحة الشكر
      } finally {
        if (confirmCashOrderBtn) {
          confirmCashOrderBtn.disabled = false;
          confirmCashOrderBtn.textContent = "تأكيد الطلب (دفع كاش)";
        }
      }

      recordOrderInDashboard({
        methodType: "cash",
        customerName: fullName,
        phone,
        address: fullAddress,
        paymentMethod: "كاش عند الاستلام",
        itemsText,
        itemsCount: itemsQty,
        amount: totalPrice
      });

      cart = [];
      saveJSON(CART_KEY, cart);
      renderCart();

      openThankYouPage(
        `شكرًا يا ${fullName} إنك بتشتري مننا من النسر المصري! ميرسي ليك مرة ثانية، تم تسجيل طلبك (دفع كاش عند الاستلام بإجمالي ${totalPrice} ج.م) وإرسال بياناتك إلى ${OWNER_EMAIL}.`
      );
    });
  }

  // تأكيد الطلب - دفع أونلاين عبر إنستا باي
  if (instapayCheckoutForm) {
    instapayCheckoutForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (instapayErrorMsg) {
        instapayErrorMsg.hidden = true;
        instapayErrorMsg.textContent = "";
      }

      if (cart.length === 0) {
        if (instapayErrorMsg) {
          instapayErrorMsg.textContent = "السلة فاضية، ارجع وأضف منتجات أولًا.";
          instapayErrorMsg.hidden = false;
        }
        return;
      }

      const firstName = instapayFirstName ? instapayFirstName.value.trim() : "";
      const lastName = instapayLastName ? instapayLastName.value.trim() : "";
      const fullName = `${firstName} ${lastName}`.trim();
      const phone = instapayPhone ? instapayPhone.value.trim() : "";
      const altPhone =
        instapayAltPhone && instapayAltPhone.value.trim() ? instapayAltPhone.value.trim() : "غير متوفر";
      const email =
        instapayEmail && instapayEmail.value.trim() ? instapayEmail.value.trim() : "غير متوفر (اختياري)";
      const city = instapayCity ? instapayCity.value.trim() : "";
      const street = instapayStreet ? instapayStreet.value.trim() : "";
      const addressDetails = instapayAddressDetails ? instapayAddressDetails.value.trim() : "";
      const amount = instapayAmount ? instapayAmount.value.trim() : "";
      const file =
        instapayScreenshot && instapayScreenshot.files ? instapayScreenshot.files[0] : null;

      if (!file) return;

      const itemsQty = getTotalQty();
      const itemsText = getItemsSummaryText();
      const fullAddress = `${city} - ${street} - ${addressDetails}`;

      const formData = new FormData();
      formData.append("_subject", `طلب جديد (إنستا باي) - ${fullName} - حول ${amount} جنيه`);
      formData.append("_template", "table");
      formData.append("طريقة الدفع", "دفع أونلاين (إنستا باي)");
      formData.append("الاسم الكامل", fullName);
      formData.append("رقم التليفون", phone);
      formData.append("رقم التليفون البديل", altPhone);
      formData.append("الإيميل", email);
      formData.append("العنوان بالتفصيل", fullAddress);
      formData.append("رقم إنستا باي المحول عليه", INSTAPAY_NUMBER);
      formData.append("المبلغ المحول", `${amount} جنيه`);
      formData.append("المنتجات", itemsText);
      formData.append("إجمالي السلة", `${getTotalPrice()} جنيه`);
      formData.append("سكرين شوت التحويل", file, file.name);

      if (confirmInstapayOrderBtn) {
        confirmInstapayOrderBtn.disabled = true;
        confirmInstapayOrderBtn.textContent = "جاري إرسال الطلب والسكرين شوت...";
      }

      try {
        await sendOrderEmail(formData);
      } catch {
        // المتابعة لصفحة الشكر
      } finally {
        if (confirmInstapayOrderBtn) {
          confirmInstapayOrderBtn.disabled = false;
          confirmInstapayOrderBtn.textContent = "تأكيد الطلب (دفع أونلاين)";
        }
      }

      recordOrderInDashboard({
        methodType: "instapay",
        customerName: fullName,
        phone,
        address: fullAddress,
        paymentMethod: `إنستا باي (${INSTAPAY_NUMBER})`,
        itemsText,
        itemsCount: itemsQty,
        amount: Number(amount || getTotalPrice())
      });

      cart = [];
      saveJSON(CART_KEY, cart);
      renderCart();

      openThankYouPage(
        `شكرًا يا ${fullName} إنك بتشتري مننا من النسر المصري! ميرسي ليك مرة ثانية، تم استلام تأكيد تحويلك بقيمة ${amount} جنيه على إنستا باي (${INSTAPAY_NUMBER}) وإرسال بياناتك والسكرين شوت إلى ${OWNER_EMAIL}.`
      );
    });
  }

  updateCategoryCounts();
  applyFilters();
  renderCart();
  renderAdminDashboard();
  handleHashRoute();
});