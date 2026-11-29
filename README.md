# The Coffee Circle  

**The Coffee Circle** is a 15-page responsive specialty café web application built with semantic HTML5, custom CSS3, and vanilla JavaScript. Customers can browse handcrafted espresso, latte, cappuccino, cold coffee, and signature drinks, customize sizes and add-ons, manage a persistent shopping cart, place orders, and earn or redeem loyalty points across every page.

## Live Links & Submission Artifacts

* **Live Website URL:**  https://tashfeen28.github.io/SE-B_Group3_The-Coffee-Circle/

* **User Feedback Google Form:**  https://forms.gle/u3XujCREetPevspFA

* **Prototype & Feedback Report:** [`docs/Prototype_and_Feedback_Report.pdf`](docs/Prototype_and_Feedback_Report.pdf)

* **AI Session Logs:** [`docs/ai-logs/`](docs/ai-logs/)

## Feature Table

| Feature | Category | Page | Member | 
| ----- | ----- | ----- | ----- | 
| Hero Banner, Café Highlights & Featured Drinks | Core UI & Homepage | `index.html` | Tashfeen (`26i-3070`) | 
| Latte Catalogue, Size/Add-on Customiser & Quick View Modal | Menu & Customisation | `pages/latte.html` | Tashfeen (`26i-3070`) | 
| Loyalty Points Dashboard, Progress Bar & Free Reward Redemption | Loyalty & Rewards | `pages/loyalty.html` | Tashfeen (`26i-3070`) | 
| Full Café Menu Overview, Category Navigation & Search/Filter | Menu & Discovery | `pages/menu.html` | Shayan (`26i-3068`) | 
| User Login, Account Registration & Persistent Session State | Authentication | `pages/auth.html` | Shayan (`26i-3068`) | 
| Espresso Collection, Shot Customisation & Cart Integration | Menu & Customisation | `pages/espresso.html` | Shayan (`26i-3068`) | 
| Signature House Specials Catalogue & Add-on Selection | Menu & Customisation | `pages/signature.html` | Furqan (`26i-3066`) | 
| Persistent Shopping Cart, Quantity Controls & Free Reward Handling | Cart & State Sync | `pages/cart.html` | Furqan (`26i-3066`) | 
| Cold Coffee Collection, Ice/Milk Customisation & Quick View | Menu & Customisation | `pages/cold-coffee.html` | Furqan (`26i-3066`) | 
| Cappuccino Collection, Foam/Size Options & Cart Integration | Menu & Customisation | `pages/cappuccino.html` | Aun (`26i-3272`) | 
| Order Checkout Form, Validation & Loyalty Points Calculation | Checkout & Orders | `pages/checkout.html` | Aun (`26i-3272`) | 
| Order Confirmation Receipt & Earned Points Summary | Checkout & Orders | `pages/confirmation.html` | Aun (`26i-3272`) | 
| Customer Profile Dashboard, Order History & Points Ledger | User Account | `pages/account.html` | Abbas (`26i-3069`) | 
| Café Story, Roastery Values & Contact/Location Information | Brand & Info | `pages/about.html` | Abbas (`26i-3069`) | 
| Dynamic Single-Drink Detail View, Ingredients & Customiser | Product Details | `pages/product-details.html` | Abbas (`26i-3069`) | 

## Team Contribution Table

| Name | Roll No | Pages Built | Features Built | 
| ----- | ----- | ----- | ----- | 
| **Tashfeen** | `26i-3070` | `index.html`, `pages/latte.html`, `pages/loyalty.html` | Homepage hero & featured showcase, Latte catalogue with size/add-on customisation & Quick View modal, Loyalty points system (`10 pts per PKR 100`), reward redemption & cart refund sync | 
| **Shayan** | `26i-3068` | `pages/menu.html`, `pages/auth.html`, `pages/espresso.html` | Full menu hub & category filtering, user registration/login authentication synced with `data/users.txt` & `localStorage`, Espresso collection & customiser | 
| **Furqan** | `26i-3066` | `pages/signature.html`, `pages/cart.html`, `pages/cold-coffee.html` | Signature drinks catalogue, interactive shopping cart with live subtotal, quantity updates & PKR 0 reward handling, Cold Coffee collection & customiser | 
| **Aun** | `26i-3272` | `pages/cappuccino.html`, `pages/checkout.html`, `pages/confirmation.html` | Cappuccino collection & customiser, checkout form validation & order processing, order confirmation summary & automatic points awarding | 
| **Abbas** | `26i-3069` | `pages/account.html`, `pages/about.html`, `pages/product-details.html` | User account overview with order & points history, About Us café story & contact page, dynamic query-parameter product details page | 

## How to Run & Demo Credentials

1. **Run Locally:** Clone the repository and open `index.html` directly in any modern browser (or launch via VS Code **Live Server**).

2. **Pre-Seeded Demo Accounts** *(loaded from `data/users.txt` and `localStorage`)*:

   * **Demo User (150 Starting Points):** `demo` / `demo123`

   * **Fresh Test User (0 Starting Points):** `tester` / `test1234`

3. **Loyalty Rules:** Customers earn **10 points for every PKR 100 spent** upon order confirmation and can redeem points on `pages/loyalty.html` for free drinks added to the cart at `PKR 0`.

## Folder Structure

```
├── index.html
├── README.md
├── pages/
│   ├── about.html
│   ├── account.html
│   ├── auth.html
│   ├── cappuccino.html
│   ├── cart.html
│   ├── checkout.html
│   ├── cold-coffee.html
│   ├── confirmation.html
│   ├── espresso.html
│   ├── latte.html
│   ├── loyalty.html
│   ├── menu.html
│   ├── product-details.html
│   └── signature.html
├── css/
├── js/
├── images/
├── data/
│   └── users.txt
└── docs/
    ├── Prototype_and_Feedback_Report.pdf
    ├── ai-logs/
    ├── prototype-photos/
    └── feedback-photos/

```