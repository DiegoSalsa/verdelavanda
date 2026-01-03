# Implementation Plan - Design Revamp V2

## Goal
Remove the "PDF/Static" feel by introducing organic shapes, overlapping elements, and breaking the grid.

## Changes

### Styling
#### [MODIFY] [src/index.css](file:///c:/Users/diego/Desktop/verdelavanda/src/index.css)
- Add distinct "blob" gradient backgrounds.
- Add floating animations.

### Components
#### [MODIFY] [src/components/Hero.jsx](file:///c:/Users/diego/Desktop/verdelavanda/src/components/Hero.jsx)
- **Change**: Move away from valid centered text. Use a split layout with a large, overlapping image or organic shape.
- **Action**: Add a "floating" main product image that breaks the container.

#### [MODIFY] [src/components/ValueProposition.jsx](file:///c:/Users/diego/Desktop/verdelavanda/src/components/ValueProposition.jsx)
- **Change**: Remove the standard 3-column grid in a box.
- **Action**: Use a staggered layout (card 1 up, card 2 down) or a horizontal scroll / unique placement.

#### [MODIFY] [src/components/MenuCatalog.jsx](file:///c:/Users/diego/Desktop/verdelavanda/src/components/MenuCatalog.jsx)
- **Change**: Add a background texture (grain or subtle pattern).
- **Action**: Make the category filter more "pill-like" and floating.

#### [MODIFY] [src/components/ProductCard.jsx](file:///c:/Users/diego/Desktop/verdelavanda/src/components/ProductCard.jsx)
- **Change**: Make images "pop out" of the card (negative margin).
- **Action**: Increase border radius to `rounded-3xl`.

### New Assets
- Use CSS radial gradients to create "light leaks" or "spotlights" behind text.
