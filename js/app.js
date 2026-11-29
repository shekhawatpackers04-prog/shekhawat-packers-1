// =========================================================================
// SHEKHAWAT PACKERS - CORE APPLICATION SCRIPT
// =========================================================================

// Contact details constant
const SP_CONTACT = {
  name: 'Himmat Singh',
  role: 'Owner & Proprietor',
  company: 'Shekhawat Packers',
  phone: '+919582392131',
  phoneFormatted: '+91 95823 92131',
  email: 'shekhawatpackers04@gmail.com',
  address: 'IX-6278 Jain Mandir Gali, Gandhi Nagar, Dharampura, East Delhi – 110031',
  mapsLink: 'https://maps.google.com/?q=28.6628064,77.2661724',
  directionsLink: 'https://www.google.com/maps/dir/?api=1&destination=28.6628064,77.2661724'
};

// -------------------------------------------------------------------------
// 1. THEME TOGGLE (DARK / LIGHT MODE)
function initTheme() {
  try {
    localStorage.removeItem('sp-theme');
  } catch (e) {}
  document.documentElement.classList.remove('dark');
}

function toggleTheme() {
  // Dark mode disabled
}

function updateThemeIcons() {}

// -------------------------------------------------------------------------
// 2. MOBILE MENU DRAWER
// -------------------------------------------------------------------------
function toggleMobileMenu() {
  const drawer = document.getElementById('mobileMenuDrawer');
  const backdrop = document.getElementById('mobileMenuBackdrop');
  if (!drawer) return;

  const isOpen = !drawer.classList.contains('-translate-x-full');
  if (isOpen) {
    drawer.classList.add('-translate-x-full');
    if (backdrop) backdrop.classList.remove('opacity-100', 'pointer-events-auto');
    if (backdrop) backdrop.classList.add('opacity-0', 'pointer-events-none');
    document.body.style.overflow = '';
  } else {
    drawer.classList.remove('-translate-x-full');
    if (backdrop) backdrop.classList.remove('opacity-0', 'pointer-events-none');
    if (backdrop) backdrop.classList.add('opacity-100', 'pointer-events-auto');
    document.body.style.overflow = 'hidden';
  }
}

function closeMobileMenu() {
  const drawer = document.getElementById('mobileMenuDrawer');
  const backdrop = document.getElementById('mobileMenuBackdrop');
  if (drawer) drawer.classList.add('-translate-x-full');
  if (backdrop) {
    backdrop.classList.remove('opacity-100', 'pointer-events-auto');
    backdrop.classList.add('opacity-0', 'pointer-events-none');
  }
  document.body.style.overflow = '';
}

// -------------------------------------------------------------------------
// 3. VCARD DOWNLOAD (HIMMAT SINGH)
// -------------------------------------------------------------------------
function downloadVCard() {
  const vcardData = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    "FN:Himmat Singh",
    "N:Singh;Himmat;;;",
    "ORG:Shekhawat Packers",
    "TITLE:Owner & Proprietor",
    "TEL;TYPE=CELL,VOICE;VALUE=uri:tel:+919582392131",
    "TEL;TYPE=WHATSAPP;VALUE=uri:tel:+919582392131",
    "EMAIL;TYPE=WORK:shekhawatpackers04@gmail.com",
    "ADR;TYPE=WORK:;;IX-6278 Jain Mandir Gali, Gandhi Nagar;Dharampura;East Delhi;110031;India",
    "NOTE:Wholesale Packaging Materials - Corrugated Boxes, BOPP Tapes, Stretch Film, Jute Bags, Poly Bags",
    "URL:https://shekhawat-packers.netlify.app/",
    "END:VCARD"
  ].join("\r\n");

  const blob = new Blob([vcardData], { type: "text/vcard;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "Himmat_Singh_Shekhawat_Packers.vcf";
  document.body.appendChild(link);
  link.click();
  
  setTimeout(() => {
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast("Contact card downloaded!");
  }, 250);
}

function openContactModal() {
  const modal = document.getElementById('contactCardModal');
  if (modal) modal.classList.add('active');
}

function closeContactModal() {
  const modal = document.getElementById('contactCardModal');
  if (modal) modal.classList.remove('active');
}

// -------------------------------------------------------------------------
// 4. TOAST NOTIFICATIONS
// -------------------------------------------------------------------------
function showToast(message, type = 'info') {
  let container = document.getElementById('toastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toastContainer';
    container.className = 'fixed bottom-6 left-6 z-[9999] flex flex-col gap-2 max-w-xs pointer-events-none';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  const bgClass = type === 'success' ? 'bg-emerald-600' : 'bg-slate-900 dark:bg-slate-800 border border-slate-700';
  toast.className = `${bgClass} text-white text-sm font-medium py-2.5 px-4 rounded-xl shadow-2xl flex items-center gap-2 transform translate-y-4 opacity-0 transition-all duration-300 pointer-events-auto`;
  toast.innerHTML = `<i class="fa-solid fa-circle-check text-orange-400"></i> <span>${message}</span>`;
  container.appendChild(toast);

  requestAnimationFrame(() => {
    toast.classList.remove('translate-y-4', 'opacity-0');
  });

  setTimeout(() => {
    toast.classList.add('translate-y-4', 'opacity-0');
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// Copy to clipboard helper
function copyToClipboard(text, label = 'Copied to clipboard!') {
  navigator.clipboard.writeText(text).then(() => {
    showToast(label, 'success');
  }).catch(() => {
    showToast(`Value: ${text}`);
  });
}

// -------------------------------------------------------------------------
// 5. WHATSAPP INQUIRY BUILDERS
// -------------------------------------------------------------------------
function sendWhatsAppInquiry(productName, customMsg = '') {
  let text = `Hello Himmat ji, I am contacting Shekhawat Packers regarding *${productName || 'Wholesale Packaging Materials'}*.\n\n`;
  if (customMsg) {
    text += `${customMsg}\n\n`;
  } else {
    text += `Please share wholesale price slabs, MOQ, and Delhi NCR delivery timeline.\n`;
  }
  text += `Thank you!`;
  const url = `https://wa.me/919582392131?text=${encodeURIComponent(text)}`;
  window.open(url, '_blank');
}

// -------------------------------------------------------------------------
// 6. PRODUCT SPECS MODAL
// -------------------------------------------------------------------------
function openProductModal(productId) {
  if (typeof PRODUCTS_DATA === 'undefined') return;
  const product = PRODUCTS_DATA.find(p => p.id === productId);
  if (!product) return;

  const modal = document.getElementById('productSpecsModal');
  const title = document.getElementById('modalProductTitle');
  const badge = document.getElementById('modalProductBadge');
  const imgWrap = document.getElementById('modalProductImg');
  const desc = document.getElementById('modalProductDesc');
  const specsTable = document.getElementById('modalProductSpecs');
  const appsList = document.getElementById('modalProductApps');
  const priceTier = document.getElementById('modalProductPriceTier');
  const waBtn = document.getElementById('modalProductWhatsAppBtn');

  if (title) title.textContent = product.name;
  if (badge) badge.textContent = product.badge;
  if (imgWrap) imgWrap.innerHTML = product.imageSvg;
  if (desc) desc.textContent = product.description;
  if (priceTier) priceTier.textContent = product.priceTier;

  if (specsTable) {
    specsTable.innerHTML = product.specs.map(spec => `
      <tr class="border-b border-slate-200 dark:border-slate-800 text-sm">
        <td class="py-2.5 px-3 font-semibold text-slate-700 dark:text-slate-300 w-1/3 bg-slate-50 dark:bg-slate-800/50">${spec.label}</td>
        <td class="py-2.5 px-3 text-slate-600 dark:text-slate-400">${spec.value}</td>
      </tr>
    `).join('');
  }

  if (appsList) {
    appsList.innerHTML = product.applications.map(app => `
      <li class="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
        <i class="fa-solid fa-check text-emerald-500 text-xs"></i>
        <span>${app}</span>
      </li>
    `).join('');
  }

  if (waBtn) {
    waBtn.onclick = () => sendWhatsAppInquiry(product.name);
  }

  if (modal) modal.classList.add('active');
}

function closeProductModal() {
  const modal = document.getElementById('productSpecsModal');
  if (modal) modal.classList.remove('active');
}

// -------------------------------------------------------------------------
// 7. WHOLESALE BOX & PACKAGING CALCULATOR
// -------------------------------------------------------------------------
function calculateBoxEstimate() {
  const lengthInput = document.getElementById('calcLength');
  const widthInput = document.getElementById('calcWidth');
  const heightInput = document.getElementById('calcHeight');
  const plySelect = document.getElementById('calcPly');
  const qtyInput = document.getElementById('calcQty');
  const customPrint = document.getElementById('calcCustomPrint');

  if (!lengthInput || !widthInput || !heightInput) return;

  const length = parseFloat(lengthInput.value) || 12;
  const width = parseFloat(widthInput.value) || 10;
  const height = parseFloat(heightInput.value) || 8;
  const ply = plySelect ? parseInt(plySelect.value) : 3;
  const qty = qtyInput ? parseInt(qtyInput.value) : 500;
  const isPrint = customPrint ? customPrint.checked : false;

  // Update displayed values
  const qtyDisplay = document.getElementById('calcQtyVal');
  if (qtyDisplay) qtyDisplay.textContent = qty.toLocaleString();

  // Volume in Cubic Inches and Liters
  const volumeCuIn = length * width * height;
  const volumeLiters = (volumeCuIn * 0.0163871).toFixed(1);

  // Estimated weight load capacity based on ply
  let maxLoadKg = 5;
  let plyLabel = '3-Ply Single Wall';
  if (ply === 5) {
    maxLoadKg = 25;
    plyLabel = '5-Ply Double Wall';
  } else if (ply === 7) {
    maxLoadKg = 60;
    plyLabel = '7-Ply Heavy Duty';
  }

  // Approx indicative unit estimate range
  let basePrice = (length + width) * (width + height) * 0.0035 * (ply / 3);
  if (isPrint) basePrice += 1.5;
  let discountFactor = 1.0;
  if (qty >= 5000) discountFactor = 0.82;
  else if (qty >= 2000) discountFactor = 0.88;
  else if (qty >= 1000) discountFactor = 0.93;

  const unitEst = Math.max(8, basePrice * discountFactor);
  const totalEst = Math.round(unitEst * qty);

  // Update UI Elements
  const volEl = document.getElementById('calcResVolume');
  const loadEl = document.getElementById('calcResLoad');
  const unitPriceEl = document.getElementById('calcResUnit');
  const totalEl = document.getElementById('calcResTotal');

  if (volEl) volEl.textContent = `${volumeCuIn.toFixed(0)} cu. in (~${volumeLiters} L)`;
  if (loadEl) loadEl.textContent = `Up to ${maxLoadKg} kg`;
  if (unitPriceEl) unitPriceEl.textContent = `₹${unitEst.toFixed(1)} - ₹${(unitEst * 1.15).toFixed(1)}`;
  if (totalEl) totalEl.textContent = `₹${totalEst.toLocaleString()}`;

  // Store for quick WhatsApp quote
  window.lastCalculatedQuote = {
    dimensions: `${length}" x ${width}" x ${height}"`,
    ply: plyLabel,
    qty: qty,
    isPrint: isPrint ? 'Yes (Custom Logo/Print)' : 'Standard Plain Kraft',
    volume: `${volumeCuIn.toFixed(0)} cu. in (~${volumeLiters} L)`,
    unitRange: `₹${unitEst.toFixed(1)} - ₹${(unitEst * 1.15).toFixed(1)}`
  };
}

function sendCalculatedWhatsAppQuote() {
  const q = window.lastCalculatedQuote || {
    dimensions: '12" x 10" x 8"',
    ply: '5-Ply Double Wall',
    qty: 500,
    isPrint: 'Standard Plain Kraft'
  };

  const message = `Hello Himmat ji, I calculated a custom box requirement on your website:\n` +
    `📦 *Box Dimensions:* ${q.dimensions}\n` +
    `📑 *Ply Specification:* ${q.ply}\n` +
    `🔢 *Order Quantity:* ${q.qty} pieces\n` +
    `🎨 *Branding:* ${q.isPrint}\n` +
    `📍 *Delivery Location:* Delhi NCR\n\n` +
    `Please confirm the best final wholesale quotation and lead time.`;

  window.open(`https://wa.me/919582392131?text=${encodeURIComponent(message)}`, '_blank');
}

// -------------------------------------------------------------------------
// 8. RFQ (REQUEST FOR QUOTATION) MODAL
// -------------------------------------------------------------------------
function openRFQModal(prefillProduct = '') {
  const modal = document.getElementById('rfqModal');
  const select = document.getElementById('rfqProductSelect');
  if (select && prefillProduct) {
    select.value = prefillProduct;
  }
  if (modal) modal.classList.add('active');
}

function closeRFQModal() {
  const modal = document.getElementById('rfqModal');
  if (modal) modal.classList.remove('active');
}

function handleRFQSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const name = form.querySelector('[name="name"]')?.value || 'Valued Customer';
  const phone = form.querySelector('[name="phone"]')?.value || '';
  const product = form.querySelector('[name="product"]')?.value || 'Packaging Materials';
  const quantity = form.querySelector('[name="quantity"]')?.value || 'Bulk';
  const remarks = form.querySelector('[name="remarks"]')?.value || 'None';

  const message = `*NEW RFQ INQUIRY - SHEKHAWAT PACKERS*\n` +
    `👤 *Client Name:* ${name}\n` +
    `📞 *Contact Number:* ${phone}\n` +
    `📦 *Product:* ${product}\n` +
    `🔢 *Required Quantity:* ${quantity}\n` +
    `📝 *Specifications / Notes:* ${remarks}\n\n` +
    `Please send official wholesale rate quotation with GST billing details.`;

  closeRFQModal();
  showToast("Opening WhatsApp to send your RFQ...", "success");
  
  setTimeout(() => {
    window.open(`https://wa.me/919582392131?text=${encodeURIComponent(message)}`, '_blank');
  }, 400);

  form.reset();
}

// -------------------------------------------------------------------------
// 9. BLOG ARTICLE MODAL READER
// -------------------------------------------------------------------------
function openBlogModal(postId) {
  if (typeof BLOG_POSTS_DATA === 'undefined') return;
  const post = BLOG_POSTS_DATA.find(p => p.id === postId);
  if (!post) return;

  const modal = document.getElementById('blogPostModal');
  const title = document.getElementById('blogModalTitle');
  const meta = document.getElementById('blogModalMeta');
  const content = document.getElementById('blogModalContent');
  const badge = document.getElementById('blogModalBadge');

  if (title) title.textContent = post.title;
  if (badge) badge.textContent = post.category;
  if (meta) {
    meta.innerHTML = `
      <span><i class="fa-solid fa-calendar text-orange-500 mr-1"></i> ${post.date}</span>
      <span><i class="fa-solid fa-clock text-orange-500 mr-1"></i> ${post.readTime}</span>
      <span><i class="fa-solid fa-user text-orange-500 mr-1"></i> ${post.author}</span>
    `;
  }
  if (content) content.innerHTML = post.content;

  if (modal) modal.classList.add('active');
}

function closeBlogModal() {
  const modal = document.getElementById('blogPostModal');
  if (modal) modal.classList.remove('active');
}

// -------------------------------------------------------------------------
// 10. FAQ ACCORDION TOGGLE
// -------------------------------------------------------------------------
function toggleFAQ(element) {
  const answer = element.nextElementSibling;
  const icon = element.querySelector('.faq-icon');
  const isOpen = !answer.classList.contains('hidden');

  // Close all FAQs first
  document.querySelectorAll('.faq-answer').forEach(el => el.classList.add('hidden'));
  document.querySelectorAll('.faq-icon').forEach(el => el.classList.remove('rotate-180'));

  if (!isOpen) {
    answer.classList.remove('hidden');
    if (icon) icon.classList.add('rotate-180');
  }
}

// -------------------------------------------------------------------------
// 11. FLOATING WHATSAPP ASSISTANT
// -------------------------------------------------------------------------
function toggleWhatsAppAssistant() {
  const panel = document.getElementById('waAssistantPanel');
  if (!panel) return;
  panel.classList.toggle('hidden');
}

// -------------------------------------------------------------------------
// 12. INITIALIZATION ON DOM READY
// -------------------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  
  // Close modals when clicking backdrop
  document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) {
        backdrop.classList.remove('active');
      }
    });
  });

  // ESC key closes any open modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-backdrop').forEach(modal => modal.classList.remove('active'));
      closeMobileMenu();
    }
  });

  // Initialize Box Calculator if present
  const calcInputs = document.querySelectorAll('#calcLength, #calcWidth, #calcHeight, #calcPly, #calcQty, #calcCustomPrint');
  if (calcInputs.length > 0) {
    calcInputs.forEach(input => {
      input.addEventListener('input', calculateBoxEstimate);
    });
    calculateBoxEstimate();
  }
});
