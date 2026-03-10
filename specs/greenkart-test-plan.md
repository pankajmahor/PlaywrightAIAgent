# GreenKart - Selenium Practice App Test Plan

## Application Overview

GreenKart is an e-commerce web application for selling vegetables and fruits online. The application allows users to browse products, adjust quantities, search for items, add products to a shopping cart, apply promo codes, and complete the checkout process by selecting a country and accepting terms and conditions. The app includes multiple navigation links and maintains cart state across user interactions.

## Test Scenarios

### 1. Product Catalog and Browsing

**Seed:** `tests/seed.spec.ts`

#### 1.1. Verify all products are displayed on homepage

**File:** `tests/productCatalog/verifyProductDisplay.spec.ts`

**Steps:**
  1. Navigate to http://rahulshettyacademy.com/seleniumPractise
    - expect: The homepage loads successfully
    - expect: All product cards are visible with images, names, and prices
    - expect: Products include vegetables (Brocolli, Cauliflower, Cucumber, Beetroot, Carrot, Tomato, Beans, Brinjal, Capsicum, Mushroom, Potato, Pumpkin, Corn, Onion, etc.)
    - expect: Each product shows price in rupees (₹)
    - expect: Header shows GREENKART branding

#### 1.2. Verify product details are visible

**File:** `tests/productCatalog/verifyProductDetails.spec.ts`

**Steps:**
  1. Scroll through the product listing
    - expect: Each product has a product image
    - expect: Each product has a heading with product name and quantity (e.g., 'Brocolli - 1 Kg')
    - expect: Each product displays its price clearly
    - expect: Each product has quantity control buttons (+ and -)
    - expect: Each product has an 'ADD TO CART' button

#### 1.3. Verify initial cart state

**File:** `tests/productCatalog/verifyInitialCartState.spec.ts`

**Steps:**
  1. Observe the cart information in the header
    - expect: Items count shows 0
    - expect: Price total shows 0
    - expect: Cart button is visible in the header

### 2. Search Functionality

**Seed:** `tests/seed.spec.ts`

#### 2.1. Search for a specific product

**File:** `tests/search/searchSingleProduct.spec.ts`

**Steps:**
  1. Click on the search box with placeholder 'Search for Vegetables and Fruits'
    - expect: Search box is focused and active
  2. Type 'Tomato' in the search box
    - expect: Search filters the product list in real-time
    - expect: Only 'Tomato - 1 Kg' product is displayed
    - expect: Other products are hidden
  3. Verify product details for Tomato
    - expect: Tomato product shows price ₹ 16
    - expect: Tomato has quantity controls
    - expect: Tomato has ADD TO CART button

#### 2.2. Search with partial product name

**File:** `tests/search/searchPartialName.spec.ts`

**Steps:**
  1. Click on the search box
    - expect: Search box is focused
  2. Type 'Broc' (partial match for Brocolli)
    - expect: Search filters and displays 'Brocolli - 1 Kg' product
    - expect: Only matching products are shown

#### 2.3. Clear search to show all products

**File:** `tests/search/clearSearch.spec.ts`

**Steps:**
  1. Search for 'Tomato'
    - expect: Only Tomato is displayed
  2. Clear the search box by deleting all text
    - expect: All products are displayed again
    - expect: Search filter is removed

#### 2.4. Search with no results

**File:** `tests/search/searchNoResults.spec.ts`

**Steps:**
  1. Type a non-existent product name like 'XYZProduct' in search box
    - expect: No products are displayed
    - expect: The search still works but returns empty results

### 3. Add to Cart and Quantity Management

**Seed:** `tests/seed.spec.ts`

#### 3.1. Add single item to cart with default quantity

**File:** `tests/addToCart/addSingleItem.spec.ts`

**Steps:**
  1. Scroll to find Brocolli product
    - expect: Brocolli product card is visible
  2. Click ADD TO CART button for Brocolli
    - expect: Product is added to cart
    - expect: Items count in header increases from 0 to 1
    - expect: Price total in header updates to ₹ 120

#### 3.2. Increase product quantity using plus button

**File:** `tests/addToCart/increaseQuantity.spec.ts`

**Steps:**
  1. Click the + button above the spinbutton for Brocolli
    - expect: Quantity in spinbutton increases from 1 to 2
    - expect: A log message 'quantity added...' appears in console

#### 3.3. Decrease product quantity using minus button

**File:** `tests/addToCart/decreaseQuantity.spec.ts`

**Steps:**
  1. Set quantity to 3 by clicking + button twice
    - expect: Quantity spinbutton shows 3
  2. Click the - button to decrease quantity
    - expect: Quantity decreases to 2
    - expect: Spinbutton shows 2

#### 3.4. Add multiple different items to cart

**File:** `tests/addToCart/addMultipleItems.spec.ts`

**Steps:**
  1. Navigate to homepage and observe initial state (Items: 0, Price: 0)
    - expect: Cart is empty
  2. Add Brocolli (₹ 120) to cart with quantity 1
    - expect: Items count: 1, Price: 120
  3. Add Cauliflower (₹ 60) to cart with quantity 1
    - expect: Items count: 2, Price: 180
  4. Add Tomato (₹ 16) to cart with quantity 2
    - expect: Items count: 4, Price: 212

#### 3.5. Add same item multiple times

**File:** `tests/addToCart/addSameItemMultipleTimes.spec.ts`

**Steps:**
  1. Start with empty cart
    - expect: Items: 0, Price: 0
  2. Click ADD TO CART for Brocolli
    - expect: Items: 1, Price: 120
  3. Increase quantity of Brocolli to 3 using + button
    - expect: Spinbutton shows 3
    - expect: Items count remains as it tracks cart state
  4. Click ADD TO CART again for Brocolli with quantity 3
    - expect: Product is added to cart with updated quantity
    - expect: Cart is updated accordingly

### 4. Shopping Cart Page

**Seed:** `tests/seed.spec.ts`

#### 4.1. View cart items

**File:** `tests/cart/viewCartItems.spec.ts`

**Steps:**
  1. Add Brocolli (₹ 120) and Tomato (₹ 16) to cart
    - expect: Items count shows 2, Price shows 136
  2. Click on Cart button in header
    - expect: Cart page loads
    - expect: Cart items are displayed in a list
    - expect: Each item shows: product image, name, quantity, price, and total price
    - expect: All added items are visible in the cart

#### 4.2. Remove item from cart

**File:** `tests/cart/removeItemFromCart.spec.ts`

**Steps:**
  1. Add multiple items to cart and view cart page
    - expect: Cart shows multiple items
  2. Click the × button next to an item
    - expect: Item is removed from cart immediately
    - expect: Cart updates without page refresh
    - expect: Remaining items are still displayed

#### 4.3. Remove all items from cart one by one

**File:** `tests/cart/removeAllItems.spec.ts`

**Steps:**
  1. Add items to cart and navigate to cart page
    - expect: Cart shows items
  2. Remove all items by clicking × button for each item
    - expect: After removing last item, cart becomes empty
    - expect: Empty cart state is shown appropriately

#### 4.4. View order summary section

**File:** `tests/cart/viewOrderSummary.spec.ts`

**Steps:**
  1. Add Brocolli (₹ 120) to cart and view cart page
    - expect: Order summary section is visible
    - expect: Shows 'No. of Items: 1'
    - expect: Shows 'Total Amount: 120'
    - expect: Shows 'Discount: 0%'
    - expect: Shows 'Total After Discount: 120'

### 5. Promo Code and Checkout

**Seed:** `tests/seed.spec.ts`

#### 5.1. Apply valid promo code

**File:** `tests/checkout/applyValidPromoCode.spec.ts`

**Steps:**
  1. Add item(s) to cart and proceed to cart page
    - expect: Cart page displays items
    - expect: Order summary shows Discount: 0%
  2. Enter promo code 'rahulshettyacademy' in the promo code field
    - expect: Promo code field is populated with the code
  3. Click Apply button
    - expect: Message 'Code applied ..!' appears
    - expect: Discount changes from 0% to 10%
    - expect: Total After Discount is recalculated (90% of original amount)
    - expect: For ₹ 120: Total After Discount becomes ₹ 108

#### 5.2. Apply invalid promo code

**File:** `tests/checkout/applyInvalidPromoCode.spec.ts`

**Steps:**
  1. Add items to cart and navigate to cart page
    - expect: Cart page is displayed
  2. Enter invalid promo code 'INVALID123' in promo field
    - expect: Promo code field accepts the input
  3. Click Apply button
    - expect: Error message is shown or discount remains 0%
    - expect: No discount is applied

#### 5.3. Apply promo code twice

**File:** `tests/checkout/applyPromoCodeTwice.spec.ts`

**Steps:**
  1. Add items and apply valid promo code 'rahulshettyacademy'
    - expect: First application succeeds with 10% discount
  2. Apply another promo code (e.g., 'newcode' or same code again)
    - expect: Either prevents re-application or applies new code
    - expect: System handles multiple code applications appropriately

#### 5.4. Proceed to checkout

**File:** `tests/checkout/proceedToCheckout.spec.ts`

**Steps:**
  1. Add item(s) to cart
    - expect: Cart has items
  2. Click PROCEED TO CHECKOUT button
    - expect: Checkout page loads
    - expect: URL changes to cart/checkout page
    - expect: Product table is displayed with columns: #, Product Name, Quantity, Price, Total
    - expect: All added items are listed in the table

### 6. Order Completion

**Seed:** `tests/seed.spec.ts`

#### 6.1. Complete order without promo code

**File:** `tests/orderCompletion/completeOrderWithoutPromo.spec.ts`

**Steps:**
  1. Add Brocolli (₹ 120) to cart and proceed to checkout
    - expect: Checkout page displays the item with price 120
  2. Click Place Order button without applying promo code
    - expect: Page navigates to country selection page
    - expect: URL shows #/country

#### 6.2. Complete order with promo code

**File:** `tests/orderCompletion/completeOrderWithPromo.spec.ts`

**Steps:**
  1. Add item(s) to cart and proceed to checkout
    - expect: Checkout page is displayed
  2. Apply valid promo code 'rahulshettyacademy'
    - expect: Discount is applied (10%)
  3. Click Place Order button
    - expect: Page navigates to country selection page
    - expect: URL changes to #/country

#### 6.3. Select country and complete order

**File:** `tests/orderCompletion/selectCountryAndComplete.spec.ts`

**Steps:**
  1. Add item to cart and go through checkout with promo code
    - expect: Country selection page loads
  2. Click on country dropdown
    - expect: Dropdown opens showing list of countries
    - expect: Countries are listed alphabetically
    - expect: Default option 'Select' is shown initially
  3. Select 'India' from the dropdown
    - expect: India is selected in the dropdown
  4. Verify Terms & Conditions checkbox is visible and unchecked
    - expect: Checkbox is present and unchecked
    - expect: Text reads 'Agree to the Terms & Conditions'
    - expect: Link to 'Terms & Conditions' is visible
  5. Check the 'Agree to the Terms & Conditions' checkbox
    - expect: Checkbox becomes checked
  6. Click Proceed button
    - expect: Order is completed
    - expect: Page redirects to homepage
    - expect: Cart is cleared (Items: 0, Price: 0)

#### 6.4. Attempt to complete order without country selection

**File:** `tests/orderCompletion/orderWithoutCountry.spec.ts`

**Steps:**
  1. Reach country selection page
    - expect: Country dropdown shows 'Select' as default
  2. Check Terms & Conditions checkbox without selecting country
    - expect: Checkbox is checked
  3. Click Proceed button
    - expect: Error message is shown or user is prevented from proceeding
    - expect: Page remains on country selection page

#### 6.5. Attempt to complete order without accepting terms

**File:** `tests/orderCompletion/orderWithoutTermsAcceptance.spec.ts`

**Steps:**
  1. Select a country from dropdown
    - expect: Country is selected
  2. Leave Terms & Conditions checkbox unchecked
    - expect: Checkbox remains unchecked
  3. Click Proceed button
    - expect: Error message is shown or user is prevented from proceeding
    - expect: Page remains on country selection page

### 7. Navigation and External Links

**Seed:** `tests/seed.spec.ts`

#### 7.1. Verify header navigation elements

**File:** `tests/navigation/verifyHeaderElements.spec.ts`

**Steps:**
  1. Observe the banner/header section
    - expect: GREENKART branding is displayed
    - expect: Search box is present with placeholder 'Search for Vegetables and Fruits'
    - expect: Top Deals link is visible
    - expect: Flight Booking link is visible
    - expect: Cart button is visible with cart icon
    - expect: Items and Price summary is displayed

#### 7.2. Click on Top Deals link

**File:** `tests/navigation/clickTopDealsLink.spec.ts`

**Steps:**
  1. Click on 'Top Deals' link
    - expect: Link opens (may open in new tab or navigate to offers page)
    - expect: Navigation occurs to offers/deals section

#### 7.3. Click on Flight Booking link

**File:** `tests/navigation/clickFlightBookingLink.spec.ts`

**Steps:**
  1. Click on 'Flight Booking' link
    - expect: Link navigates to external URL 'https://rahulshettyacademy.com/dropdownsPractise/'
    - expect: External page loads

#### 7.4. Click on TechSmartHire recruitment link

**File:** `tests/navigation/clickRecruitmentLink.spec.ts`

**Steps:**
  1. Click on 'Get Shortlisted by Recruiters - Take QA Skill Assessments on TechSmartHire' link
    - expect: Link navigates to external URL 'https://techsmarthire.com/'
    - expect: External recruitment page loads

#### 7.5. Footer verification

**File:** `tests/navigation/verifyFooter.spec.ts`

**Steps:**
  1. Scroll to bottom of page
    - expect: Footer section is visible
    - expect: Copyright text '© 2019 GreenKart - buy veg and fruits online' is displayed

### 8. Error Handling and Edge Cases

**Seed:** `tests/seed.spec.ts`

#### 8.1. Handle zero quantity scenario

**File:** `tests/edgeCases/zeroQuantity.spec.ts`

**Steps:**
  1. Set product quantity to 1
    - expect: Spinbutton shows 1
  2. Click minus button to attempt reducing quantity below 1
    - expect: Quantity does not go below 1 (prevented by system)
    - expect: Or if it goes to 0, system handles appropriately

#### 8.2. Handle large quantity additions

**File:** `tests/edgeCases/largeQuantity.spec.ts`

**Steps:**
  1. Add product and increase quantity by clicking + button multiple times (10+)
    - expect: Quantity increases with each click
    - expect: System accepts large quantities
    - expect: Spinbutton reflects correct quantity

#### 8.3. Add items after clearing cart

**File:** `tests/edgeCases/addAfterClear.spec.ts`

**Steps:**
  1. Add item to cart, remove it from cart page
    - expect: Cart becomes empty
  2. Return to homepage and add items again
    - expect: Items are added successfully
    - expect: Cart updates correctly

#### 8.4. Search with special characters

**File:** `tests/edgeCases/searchSpecialCharacters.spec.ts`

**Steps:**
  1. Type special characters or numbers in search box (e.g., '@#$', '123')
    - expect: Search box accepts input
    - expect: No results are displayed or system handles appropriately

#### 8.5. Case insensitivity in search

**File:** `tests/edgeCases/searchCaseInsensitivity.spec.ts`

**Steps:**
  1. Search for 'tomato' in lowercase
    - expect: Tomato product is found
  2. Search for 'TOMATO' in uppercase
    - expect: Tomato product is found
    - expect: Search is case-insensitive
  3. Search for 'ToMaTo' in mixed case
    - expect: Tomato product is found

#### 8.6. Empty search box behavior

**File:** `tests/edgeCases/emptySearchBox.spec.ts`

**Steps:**
  1. Click search box without typing anything
    - expect: Search box is focused
  2. Click search button or press Enter
    - expect: All products are displayed or no change occurs
