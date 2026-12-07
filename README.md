
### University Of Lancashire - Student Shop 
---

It is a front-end static e-commerce web application which was built using HTML5 , css3, and javascript. It was designed for University of Lancashire Student Shop. This site lets students look through vintage Jumpers and filter by the current state of the stock and lets the 
user view individual items details and manage a persistent and an updating shopping cart without external framework or libraries. 

---
## Features of the website

- **Multi page layout with responsive design features** 

Consistency in branding (color palate used that was provided to us in the brief), header, navigation, and footer across all pages and remained consistent, adapting cleanly across desktop, tablet which was taken to be *** <= 900px ***, and mobile which was taken to be *** <= 768px *** viewports.

- **Mobile navigation made more accessible and user-friendly** 

Desktop horizontal navigation collapses into a hamburger menu `nav.js` on mobile screens with ARIA state support.

- **Dynamic Product Catalog and Filtering based on stock status** 

Product cards are displayed in a card dynamically using data from a structured array in `manuscript.js` which features live stock-status filtering `All`, `In Stock`, `Good Stock`, `Last Few`, `Out of Stock`.

- **`out-of-stock` buttons are disabled** 

Out-of-stock products display clear visual feedback and disabled action buttons `disabled` attribute and `.buybtn:disabled` / `#add-to-cart-btn:disabled` styling across both the product listing and item detail views.

- **Cart and Item Selection constantly updating**

  - Uses `sessionStorage` to pass the selected jumper from `products.html` to `item.html` for viewing more information about the jumper and in a larger font.
  - Uses `localStorage` to persist shopping cart items across page reloads and navigation.

---
---

## Unresolved Error or Validation

- **W3C HTML & CSS Validation:** All four HTML files, `index.html`, `products.html`, `item.html`, `cart.html` and `css/style.css` were checked using the W3C Markup and CSS Validation Services.

- **Known Limitations:**
  - item quantity adjustment controls are not implemented in `cart.js`, they can be removed on individual basis.

---

## Repository & Version Control

- **GitHub Repository:** `https://github.com/nafisaeva56-commits/eva_nafisha`
- **Viewing the Repo:** Follow the link above to check the commit history, file changes, and project structure. 

---

## Wider Reading & Accessibility

- **Guidance Consulted:**
  - W3C Web Accessibility Initiative (WAI) Standards & Guidelines (`https://www.w3.org/WAI/standards-guidelines/`)
  - W3Schools HTML Accessibility Guide (`https://www.w3schools.com/html/html_accessibility.asp`)
  - Make a README (`https://www.makeareadme.com/`)
  
- **Implementation Highlights:**
  - Semantic HTML5 landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<figure>`, `<figcaption>`, `<footer>`) and descriptive image `alt` attributes.
  - ARIA attributes (`aria-label`, `aria-expanded`, `aria-controls`, `aria-live="polite"`) for assistive technology feedback.
  - Minimum `44px` touch target sizing on navigation controls and `rel="noopener noreferrer"` on external footer links.

## Project Structure

```text
eva-nafisha/                                # This is the root folder where all the html, css, js files are located
├── index.html                              # This is the welcome page
├── products.html                           # The jumpers are displayed in the cards with the price, description and image
├── item.html                               # Displays the item when `view button` is clicked products.html -> item.html (using session storage)
├── cart.html                               # It has the collections of all the items added to the cart (using local storage)
├── css/                                    # This is the folder containing css file
│   └── style.css                            # This is the css file and contains all the responsive styling used in the 5 webpages in it.
├── js/                                     # This is the javascript folder containing all the javascript files
│   ├── nav.js                              # This js file is used to make the webpages into hamburger menu when the size is less than 900px
│   ├── manuscript.js                       # This js file is used for product dataset, card rendering, filtering, and quick-add logic
│   ├── item.js                             # Item detail page displaying and stock-aware Add to Cart handling
│   └── cart.js                             # cart rendering, item removal, and total calculations
└── assets/                                 # folder containing image folder, logo and video folder
    ├── images/                             # Image folder
    │   ├── jumpers/                        # Jumper folder
    │   │   └── jumper1 to jumper9           # Product image (jumper1.jpg – jumper9.jpg)
    │   └── logo.png                        # Logo of Uclan university
    ├── video/                              # Folder containining the video displayed in homepage in mp4 and iframe link
    │   ├── iframe_llink.url/                # iframe link
    │   └── video.mp4/                      # video in mp4
    └── product-array.html                  # Data set containing information about jumpers' price, description, color
```
