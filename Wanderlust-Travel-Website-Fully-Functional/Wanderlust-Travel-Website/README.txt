WANDERLUST — TRAVEL & TOURISM WEBSITE
=====================================

PAGES
- index.html          Home
- destinations.html   Searchable, filterable destination collection
- destination.html    Destination detail page (query-string driven)
- booking.html        Trip enquiry form
- about.html          About page
- contact.html        Contact form
- style.css           Shared responsive styling
- app.js              Shared page behavior and local demo storage
- server.js           Optional Node.js API for persistent local enquiries
- data/               JSON data store created by the server

QUICK START (STATIC)
1. Extract the ZIP.
2. Open index.html or use VS Code Live Server.
3. Browse destinations, search/filter, open details, and submit forms.
4. Without the API server, enquiries are stored in the current browser's localStorage only.

OPTIONAL LOCAL API SERVER
1. Install Node.js 18 or newer.
2. In this folder run: node server.js
3. Open http://localhost:3000
4. Booking enquiries and contact messages are saved in data/bookings.json and data/messages.json.

IMPORTANT PRODUCTION NOTES
- This is a front-end travel enquiry demo, not a live travel inventory or payment platform.
- Prices are illustrative, not live quotes. No flights, hotel inventory, payment gateway, email delivery, user accounts or admin dashboard are connected.
- For public deployment, use a managed database, secure admin authentication, spam protection, email provider, HTTPS and a payment provider if required. Do not store payment card details in this project.
- Online Unsplash images and Google Fonts require internet access.
