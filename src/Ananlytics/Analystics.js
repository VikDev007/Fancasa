// src/Analytics.js

// Initialize GA (optional)
export const initGA = () => {
  if (window.gtag) {
    console.log("GA initialized");
  }
};

// Track page views
export const logPageView = (pagePath) => {
  if (window.gtag) {
    window.gtag("event", "page_view", {
      page_path: pagePath,
    });
    console.log("Page view tracked:", pagePath);
  }
};

// ✅ Universal event tracker
export const trackEvent = (eventName, eventData = {}) => {
  if (window.gtag) {
    window.gtag("event", eventName, {
      event: eventName, // include event name in payload
      ...eventData,
    });
    console.log("GA Event Tracked:", eventName, eventData);
  }
};
