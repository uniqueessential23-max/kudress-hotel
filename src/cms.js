const DEFAULT_DATA = {
  seoTitle: "Kudress Hotel - Experience luxury",
  seoDescription: "Book your stay at Kudress Hotel for the ultimate comfort.",
  heroTitle: "Welcome to Kudress Hotel",
  heroSubtitle: "Experience luxury, comfort, and the perfect getaway.",
  aboutText: "Located in the heart of the city, Kudress Hotel offers world-class amenities and unforgettable experiences.",
  contactEmail: "thonmaream@gmail.com",
};

export function getCMSData() {
  const data = localStorage.getItem('kudress_cms');
  if (data) {
    return JSON.parse(data);
  }
  // Initialize with default if empty
  saveCMSData(DEFAULT_DATA);
  return DEFAULT_DATA;
}

export function saveCMSData(data) {
  localStorage.setItem('kudress_cms', JSON.stringify(data));
}

export function applyCMSData() {
  const data = getCMSData();
  
  // Apply SEO
  const titleEl = document.getElementById('page-title');
  const descEl = document.getElementById('meta-description');
  if (titleEl) titleEl.textContent = data.seoTitle;
  if (descEl) descEl.content = data.seoDescription;

  // Apply to DOM elements with data-cms attributes
  const editableElements = document.querySelectorAll('[data-cms]');
  editableElements.forEach(el => {
    const key = el.getAttribute('data-cms');
    if (data[key]) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.value = data[key];
      } else {
        el.textContent = data[key];
      }
    }
  });
}
