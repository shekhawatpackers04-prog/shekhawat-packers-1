// =========================================================================
// SHEKHAWAT PACKERS - CORE CLIENT SCRIPT (OLD THEME COMPATIBLE)
// =========================================================================

// Contact details constant
const SP_INFO = {
  name: "Himmat Singh",
  role: "Owner & Proprietor",
  company: "Shekhawat Packers",
  phone: "+919582392131",
  phoneFormatted: "+91 95823 92131",
  email: "shekhawatpackers04@gmail.com",
  address: "IX-6278 Jain Mandir Gali, Gandhi Nagar, Dharampura, East Delhi – 110031",
  whatsappUrl: "https://wa.me/919582392131",
  mapsLink: "https://www.google.com/maps/search/?api=1&query=Shekhawat+Packers+IX-6278+Jain+Mandir+Gali+Gandhi+Nagar+Delhi+110031",
  directionsLink: "https://www.google.com/maps/dir/?api=1&destination=Shekhawat+Packers+IX-6278+Jain+Mandir+Gali+Gandhi+Nagar+Delhi+110031"
};

// -------------------------------------------------------------------------
// 1. THEME INITIALIZATION (CLASSIC LIGHT MODE ONLY)
// -------------------------------------------------------------------------
(function initTheme() {
  try {
    localStorage.removeItem('sp-theme');
  } catch (e) {}
  document.documentElement.classList.remove('dark');
})();

function toggleTheme() {
  // Dark mode disabled
}

// -------------------------------------------------------------------------
// 2. VCARD DOWNLOAD & POPUP MODALS
// -------------------------------------------------------------------------
function showPopup() {
  const popup = document.getElementById('confirmPopup');
  if (popup) popup.classList.add('show');
}

function closePopup() {
  const popup = document.getElementById('confirmPopup');
  if (popup) popup.classList.remove('show');
}

function confirmDownload() {
  closePopup();
  downloadVCard();
  setTimeout(showSuccessPopup, 350);
}

function showSuccessPopup() {
  const popup = document.getElementById('successPopup');
  if (popup) {
    popup.classList.add('show');
    setTimeout(closeSuccessPopup, 3500);
  }
}

function closeSuccessPopup() {
  const popup = document.getElementById('successPopup');
  if (popup) popup.classList.remove('show');
}

function downloadVCard() {
  const vcard = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    "FN:Himmat Singh",
    "N:Singh;Himmat;;;",
    "ORG:Shekhawat Packers",
    "TITLE:Owner & Proprietor",
    "TEL;TYPE=CELL,VOICE;VALUE=uri:tel:+919582392131",
    "TEL;TYPE=WHATSAPP;VALUE=uri:tel:+919582392131",
    "EMAIL;TYPE=WORK:shekhawatpackers04@gmail.com",
    "URL:https://shekhawat-packers.netlify.app/",
    "ADR;TYPE=WORK:;;IX-6278 Jain Mandir Gali, Gandhi Nagar;Dharampura;East Delhi;110031;India",
    "NOTE:Wholesale Packaging Materials & Corrugated Boxes Supplier in Gandhi Nagar Delhi",
    "END:VCARD"
  ].join("\r\n");

  const blob = new Blob([vcard], { type: "text/vcard;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "Himmat_Singh_ShekhawatPackers.vcf";
  document.body.appendChild(link);
  link.click();

  setTimeout(() => {
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, 250);
}

// -------------------------------------------------------------------------
// 3. PACKAGING BOX ESTIMATOR LOGIC
// -------------------------------------------------------------------------
function calculateBoxEstimate() {
  const lengthInput = document.getElementById('calcLength');
  const widthInput = document.getElementById('calcWidth');
  const heightInput = document.getElementById('calcHeight');
  const plyInput = document.getElementById('calcPly');
  const qtyInput = document.getElementById('calcQty');
  const estOutput = document.getElementById('calcEstimatedPrice');

  if (!lengthInput || !widthInput || !heightInput || !plyInput || !estOutput) return;

  const L = parseFloat(lengthInput.value) || 12;
  const W = parseFloat(widthInput.value) || 10;
  const H = parseFloat(heightInput.value) || 8;
  const ply = parseInt(plyInput.value) || 3;
  const qty = parseInt(qtyInput?.value) || 100;

  // Approximate sheet area in square inches:
  // Sheet Length = 2 * (L + W) + 2" joint flap
  // Sheet Width = W + H + 1" slot flap
  const sheetLength = 2 * (L + W) + 2;
  const sheetWidth = W + H + 1;
  const totalSqInches = sheetLength * sheetWidth;
  const sqFeet = totalSqInches / 144;

  // Approximate cost per sq ft depending on ply (Delhi Gandhi Nagar wholesale benchmark):
  // 3-Ply: ~₹2.6 - ₹3.2 per sq ft
  // 5-Ply: ~₹4.8 - ₹5.8 per sq ft
  // 7-Ply: ~₹7.2 - ₹8.6 per sq ft
  let ratePerSqFt = 2.9;
  if (ply === 5) ratePerSqFt = 5.2;
  if (ply === 7) ratePerSqFt = 7.8;

  let estimatedUnitCost = Math.round(sqFeet * ratePerSqFt);
  // Sanity check bounds
  if (estimatedUnitCost < 5) estimatedUnitCost = 5;

  // Bulk discount tier
  if (qty >= 1000) {
    estimatedUnitCost = Math.round(estimatedUnitCost * 0.90);
  } else if (qty >= 500) {
    estimatedUnitCost = Math.round(estimatedUnitCost * 0.95);
  }

  estOutput.textContent = `₹${estimatedUnitCost} - ₹${estimatedUnitCost + 4} / pc`;
}

function orderBoxEstimate() {
  const L = document.getElementById('calcLength')?.value || '12';
  const W = document.getElementById('calcWidth')?.value || '10';
  const H = document.getElementById('calcHeight')?.value || '8';
  const ply = document.getElementById('calcPly')?.value || '3';
  const qty = document.getElementById('calcQty')?.value || '200';
  const est = document.getElementById('calcEstimatedPrice')?.textContent || 'Approx Rate';

  const message = `Hello Himmat Singh ji, I want a wholesale rate quotation for Corrugated Boxes:%0A- Size: ${L}" (L) x ${W}" (W) x ${H}" (H)%0A- Ply: ${ply}-Ply%0A- Quantity: ${qty} pcs%0A- Estimated Rate Shown: ${est}%0A%0APlease let me know your best wholesale price & delivery timeline for Gandhi Nagar / Delhi NCR.`;

  window.open(`${SP_INFO.whatsappUrl}?text=${message}`, '_blank');
}

// -------------------------------------------------------------------------
// 4. QUICK WHATSAPP INQUIRY CHIPS
// -------------------------------------------------------------------------
function quickWhatsApp(topic) {
  let message = "Hello Himmat Singh ji, I am contacting Shekhawat Packers from your website.";
  
  switch (topic) {
    case 'box-pricelist':
      message = "Hello Himmat Singh ji, please send me your wholesale price list for Corrugated Cartons (3-Ply & 5-Ply) for bulk orders.";
      break;
    case 'custom-tape':
      message = "Hello Himmat Singh ji, I need a quotation for Custom Printed BOPP Tapes with our company logo & branding. What is your MOQ and rate?";
      break;
    case 'stretch-film':
      message = "Hello Himmat Singh ji, please quote wholesale prices for LLDPE Stretch Film rolls (manual/machine grade) and box packaging.";
      break;
    case 'delivery-check':
      message = "Hello Himmat Singh ji, I want to check delivery availability and dispatch timeline for packaging supplies to our address in Delhi NCR.";
      break;
    case 'gst-invoice':
      message = "Hello Himmat Singh ji, we require packaging materials for our registered business with GST billing. Could you please share quotation?";
      break;
    default:
      message = `Hello Himmat Singh ji, I would like to inquire about ${topic} at Shekhawat Packers wholesale rates.`;
  }

  window.open(`${SP_INFO.whatsappUrl}?text=${encodeURIComponent(message)}`, '_blank');
}

// -------------------------------------------------------------------------
// 5. PRODUCT FILTERING BY CATEGORY
// -------------------------------------------------------------------------
function filterProducts(category) {
  const tabs = document.querySelectorAll('.filter-tab');
  tabs.forEach(tab => {
    if (tab.getAttribute('data-cat') === category) {
      tab.classList.add('active');
    } else {
      tab.classList.remove('active');
    }
  });

  const cards = document.querySelectorAll('.featured-card');
  cards.forEach(card => {
    const cardCat = card.getAttribute('data-category');
    if (category === 'all' || cardCat === category) {
      card.style.display = 'flex';
    } else {
      card.style.display = 'none';
    }
  });
}

// -------------------------------------------------------------------------
// 6. WHOLESALE FAQ ACCORDION
// -------------------------------------------------------------------------
function toggleFaq(btn) {
  const item = btn.closest('.faq-item');
  if (!item) return;

  const isOpen = item.classList.contains('open');

  // Close other open FAQ items for clean accordion UX
  document.querySelectorAll('.faq-item').forEach(el => {
    el.classList.remove('open');
  });

  if (!isOpen) {
    item.classList.add('open');
  }
}

// -------------------------------------------------------------------------
// 7. TOAST NOTIFICATIONS & COPY TEXT
// -------------------------------------------------------------------------
function showToast(message) {
  let toast = document.getElementById('spToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'spToast';
    toast.className = 'sp-toast';
    document.body.appendChild(toast);
  }

  toast.innerHTML = `<i class="fa-solid fa-circle-check"></i> <span>${message}</span>`;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 2600);
}

function copyText(text, label) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      showToast(`${label} copied!`);
    }).catch(() => {
      fallbackCopyText(text, label);
    });
  } else {
    fallbackCopyText(text, label);
  }
}

function fallbackCopyText(text, label) {
  const textArea = document.createElement("textarea");
  textArea.value = text;
  textArea.style.position = "fixed";
  textArea.style.opacity = "0";
  document.body.appendChild(textArea);
  textArea.select();
  try {
    document.execCommand('copy');
    showToast(`${label} copied!`);
  } catch (err) {
    showToast(`Could not copy ${label}`);
  }
  document.body.removeChild(textArea);
}

// -------------------------------------------------------------------------
// 8. ACTIVE NAV TAB ON PAGE LOAD
// -------------------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
  const currentPath = window.location.pathname.toLowerCase();
  const navTabs = document.querySelectorAll('.nav-tab');

  navTabs.forEach(tab => {
    tab.classList.remove('active');
    const href = (tab.getAttribute('href') || '').toLowerCase();
    
    if ((href === '/' || href === 'index.html' || href === '/index.html') && 
        (currentPath === '/' || currentPath.endsWith('index.html') || currentPath === '')) {
      tab.classList.add('active');
    } else if (href && href !== '/' && currentPath.includes(href.replace('.html', '').replace('/', ''))) {
      tab.classList.add('active');
    }
  });

  // Initialize Box Estimator calculation if inputs exist
  if (document.getElementById('calcLength')) {
    calculateBoxEstimate();
  }
});
