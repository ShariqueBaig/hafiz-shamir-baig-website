Hafiz Shamir Baig — Website Assets Guide
========================================

1. Adding Hafiz Shamir Baig's Portrait Photo Later
-------------------------------------------------
- Save his photo in this folder as:
    assets/images/hafiz-shamir.jpg
  (Recommended: a well-lit vertical/portrait photo, at least 800x1000 px).

- Open `index.html`, search for `PHOTO SLOT`, and replace the `<div class="portrait-placeholder">...</div>` block inside `#about` with:
    <img src="assets/images/hafiz-shamir.jpg" alt="Hafiz Shamir Baig" class="about-portrait-img">

2. Updating WhatsApp & Email Contact Details
--------------------------------------------
- Open `i18n.js` and edit the `SITE_CONFIG` object at the very top of the file:
  - `whatsappNumber`: digits only with country code (e.g., "923001234567")
  - `whatsappDisplay`: formatted number shown on screen (e.g., "+92 300 1234567")
  - `email`: your real contact email address
