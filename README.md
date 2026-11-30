# Invoice Manager — Invoice History Manager

**Course:** CSB215 Web Development Foundations  
**Project type:** Individual frontend project  
**Stack:** HTML5, CSS3, vanilla JavaScript, Local Storage, REST Countries API

## Problem and objective
Small businesses and freelancers need a simple way to create, store, find and track invoices. Invoice Manager manages invoice history in the browser without requiring a server.

## Features
- Dashboard statistics and recent invoices
- Create and edit invoices with multiple line items and tax calculation
- Automatic invoice IDs; due dates and automatic overdue status
- Search, filter and sort invoice history
- Mark invoices paid/pending and delete records
- Customers summary derived from invoices
- Invoice preview and browser Print / Save PDF
- Export invoice history as a CSV file
- Responsive layout, form validation and confirmation dialogs
- Country dropdown loaded from REST Countries API with fallback

## Folder structure
```
invoice-history-manager/
├── index.html
├── css/style.css
├── js/storage.js
├── js/api.js
├── js/app.js
└── README.md
```

## Run locally
1. Extract the ZIP and open the project folder in VS Code.
2. Install the VS Code Live Server extension, right-click `index.html` and choose **Open with Live Server**. Alternatively run `python3 -m http.server 5500` in the folder, then open `http://localhost:5500`.
3. Internet is needed only to load the country list; invoices work offline after page load.

## Test checklist
1. Open dashboard: verify five demo invoices and statistics.
2. Create an invoice with two items, tax, due date and customer email.
3. Refresh: verify saved invoice persists.
4. Search for the customer, filter Pending, sort by amount.
5. View invoice and use Print / Save PDF.
6. Edit a record; mark it Paid; verify dashboard changes.
7. Delete an invoice and verify it disappears.
8. Export CSV; download JSON backup; import it again.
9. Check mobile viewport using browser DevTools.
10. Turn off internet, refresh and verify API fallback message and existing invoices.

## GitHub
From the project directory:
```
git init
git add .
git commit -m "Build Invoice History Manager"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/invoice-history-manager.git
git push -u origin main
```
Create the empty repository on GitHub first. Replace YOUR_USERNAME with your account username.

## Deploy with GitHub Pages
1. Push code to a public GitHub repository.
2. Open repository **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Choose `main` and `/ (root)`; save.
5. Wait for the deployment and open the Pages URL shown in Settings.

## Important limitations
- Local Storage is browser/device-specific; there is no user login or cloud sync.
- Data can be lost if the user clears site storage. Use JSON backup.
- Dashboard totals sum invoice amounts as stored; demo invoices use INR. If invoices use multiple currencies, aggregate totals are not currency-converted. For a consistent dashboard, use INR throughout your demonstration.
- Country selection does not automatically change currency.
- This is an educational demo, not an accounting or tax-compliance system.

## Viva / presentation outline
1. **Problem:** Manual invoice history is difficult to search and track.
2. **Solution:** Browser-based invoice manager with CRUD, filtering and payment tracking.
3. **Technologies:** Semantic HTML, responsive CSS Grid/Flexbox, JS DOM/events, arrays/objects/class, Local Storage, Fetch API with async/await and try/catch.
4. **Data model:** An invoice object contains ID, customer, email, dates, items, tax, currency and status.
5. **Calculation:** Sum quantity × unit price; add tax percentage.
6. **CRUD:** Form creates invoices, history reads them, edit updates, delete removes.
7. **Persistence:** JSON.stringify/JSON.parse store and restore arrays in Local Storage.
8. **API:** Fetches countries; try/catch gracefully handles offline/API errors.
9. **Demo:** Create → save → refresh → search → edit → mark paid → print → export.
10. **Future scope:** Authentication, server database, cloud synchronization and automatic payment reminders.

### Common viva questions
- **What is DOM?** Browser representation of the page that JS can read and update.
- **Why Local Storage?** Keeps small amounts of data across page reloads without backend setup.
- **What is CRUD?** Create, Read, Update, Delete.
- **Why async/await?** Makes asynchronous network requests easier to read.
- **Why try/catch?** Handles API or parsing failures without breaking the interface.
- **What is responsive design?** Layout adjusts to screen size using flexible layouts and media queries.
- **What is event handling?** Running JS when users click, type, submit or change inputs.
- **What is JSON?** A text format for representing structured data.
- **Why no database?** This course focuses on frontend fundamentals; a backend is future scope.

## Submission
Submit the project ZIP/source files, README, screenshots, GitHub repository URL and live deployment URL to NIMBUS/byteXL as requested by your instructor.
