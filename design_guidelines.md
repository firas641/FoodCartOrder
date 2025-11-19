# Restaurant Website Design Guidelines

## Design Approach
**Reference-Based**: Drawing inspiration from successful food delivery platforms (UberEats, DoorDash) and modern restaurant websites (Sweetgreen, Chipotle). Focus on appetizing visuals, easy navigation, and frictionless ordering experience.

## Core Design Principles
1. **Visual-First**: Large, high-quality food photography drives appetite appeal
2. **Effortless Ordering**: Minimal clicks from menu to checkout
3. **Clear Hierarchy**: Categories → Items → Cart → Checkout flow is intuitive
4. **Mobile-Optimized**: Touch-friendly targets, thumb-zone placement for key actions

## Typography
- **Primary Font**: Plus Jakarta Sans (Google Fonts) - modern, friendly, highly legible
- **Headings**: 
  - H1: text-4xl md:text-5xl font-bold (Restaurant name, hero)
  - H2: text-3xl md:text-4xl font-bold (Section titles)
  - H3: text-xl md:text-2xl font-semibold (Category names, item names)
- **Body**: text-base md:text-lg (Descriptions, details)
- **Small**: text-sm (Prices, meta info)

## Layout System
**Spacing**: Use Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24
- Section padding: py-12 md:py-20
- Component gaps: gap-6 md:gap-8
- Card padding: p-4 md:p-6
- Container: max-w-7xl mx-auto px-4 md:px-6

## Page Structure

### Homepage/Menu Page
1. **Hero Section** (h-[70vh] md:h-[80vh])
   - Full-width appetizing food hero image
   - Restaurant name/logo overlay (top-left or centered)
   - Primary CTA button with backdrop-blur-md background
   - Tagline/description

2. **Category Navigation** (sticky top-0)
   - Horizontal scrollable pills/tabs for food categories
   - Active category highlight
   - Smooth scroll to category sections

3. **Menu Grid** (grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
   - Each item card includes:
     - Square/portrait food image (aspect-ratio-square or 3:4)
     - Item name (font-semibold text-lg)
     - Description (text-sm line-clamp-2)
     - Price (prominent, font-bold)
     - Add to Cart button (w-full or icon button)
   - Category headers between sections
   - Cards with subtle hover lift effect

4. **Floating Cart Button** (fixed bottom-4 right-4 md:bottom-8 md:right-8)
   - Shows item count badge
   - Total price preview
   - Expands to mini cart on click (md+ screens) or navigates to cart page (mobile)

### Shopping Cart Page/Modal
- Item list with:
  - Thumbnail image
  - Name and selected options
  - Quantity controls (-, number, +)
  - Item subtotal
  - Remove button
- Order summary sidebar/section:
  - Subtotal
  - Delivery fee
  - Total (large, bold)
  - Checkout button (w-full, prominent)

### Checkout Page
- Single column form (max-w-2xl)
- Sections: Contact Info, Delivery Address, Payment Method, Special Instructions
- Order summary sticky sidebar (hidden on mobile, shown at bottom)
- Place Order button (large, full-width on mobile)
- Order confirmation modal/page after submission

## Component Library

### Navigation Bar
- Logo/restaurant name (left)
- Cart icon with badge (right)
- Optional: Location selector, menu categories (desktop)

### Menu Item Card
- Image container with aspect ratio lock
- Content section with padding
- Structured information hierarchy
- Clear CTA button

### Cart Item Row
- Horizontal layout (image | details | controls | price)
- Responsive: stack on mobile if needed
- Clear quantity adjustment controls

### Category Pills
- Rounded full pills with padding
- Active state with solid background
- Hover states for inactive pills

### Buttons
Primary (Add to Cart, Checkout):
- Rounded corners (rounded-lg)
- Solid background
- Medium padding (px-6 py-3)
- Built-in hover/active states

Secondary (View Menu, etc.):
- Outlined or ghost variant

## Images

**Hero Image**: Yes - Large, professional food photography featuring signature dishes or restaurant atmosphere. Should evoke appetite and quality. Dimensions: 1920x1080 minimum.

**Menu Item Images**: Square or portrait format (500x500px or 600x800px). High-quality, well-lit food photography with neutral or slightly warm backgrounds. Each menu item should have its own image.

**Category Icons/Images** (Optional): Small decorative icons or images for each food category in navigation.

## Accessibility
- All interactive elements min-height of h-11 (44px touch target)
- Form inputs with clear labels and error states
- Sufficient contrast for all text
- Focus indicators on all interactive elements
- Screen reader labels for icon-only buttons

## Mobile Considerations
- Bottom navigation for cart access
- Full-width cards on mobile, grid on desktop
- Simplified checkout flow
- Touch-friendly spacing between interactive elements
- Sticky category navigation with horizontal scroll

This design creates an appetizing, modern restaurant ordering experience that prioritizes visual appeal and conversion while maintaining usability across devices.