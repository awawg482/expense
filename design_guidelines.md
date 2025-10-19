# Design Guidelines: Simple Expense Tracker

## Design Approach
**Selected Approach:** Design System - inspired by Linear and Notion
**Justification:** This is a utility-focused productivity tool where clarity, efficiency, and data legibility are paramount. The interface should feel professional, clean, and distraction-free.

**Design Principles:**
- Clarity over decoration
- Fast, intuitive interactions
- Consistent visual hierarchy
- Data-focused layout

## Core Design Elements

### A. Color Palette

**Dark Mode (Primary):**
- Background: 222 15% 8% (deep charcoal)
- Surface: 222 13% 12% (card backgrounds)
- Border: 222 10% 20% (subtle divisions)
- Primary: 210 100% 60% (vibrant blue for actions)
- Success: 142 76% 45% (green for income/positive)
- Danger: 0 84% 60% (red for delete/negative)
- Text Primary: 210 20% 98%
- Text Secondary: 215 15% 65%
- Text Muted: 215 10% 45%

**Light Mode:**
- Background: 0 0% 100%
- Surface: 210 20% 98%
- Border: 214 15% 91%
- Primary: 210 100% 50%
- Success: 142 76% 40%
- Danger: 0 72% 51%
- Text Primary: 222 47% 11%
- Text Secondary: 215 16% 47%
- Text Muted: 215 10% 60%

### B. Typography

**Font Stack:**
- Primary: 'Inter' (via Google Fonts CDN)
- Monospace: 'JetBrains Mono' (for currency amounts)

**Hierarchy:**
- Page Title: text-2xl, font-semibold (24px)
- Section Headers: text-lg, font-medium (18px)
- Body Text: text-sm, font-normal (14px)
- Data/Numbers: text-base, font-medium, font-mono (16px, monospace)
- Labels: text-xs, font-medium, uppercase tracking-wide (12px)

### C. Layout System

**Spacing Units:** Consistent use of Tailwind units: 2, 4, 6, 8, 12, 16
- Component padding: p-6 or p-8
- Section gaps: gap-6 or gap-8
- Tight spacing: gap-2 or gap-4
- Form field spacing: space-y-4

**Container Structure:**
- Max width: max-w-4xl mx-auto
- Page padding: px-4 md:px-6 lg:px-8, py-8 md:py-12

### D. Component Library

**1. Main Layout**
- Single-page application with centered content container
- Header: Fixed top bar with app title and total expense summary
- Main area: Two-column layout (desktop) - Form on left (40%), Expense list on right (60%)
- Mobile: Stack vertically (form first, then list)

**2. Expense Input Form**
- Card style: rounded-lg border with surface background
- Form fields: Full-width inputs with labels above
- Input styling: Rounded borders (rounded-md), padding p-3, border on focus with primary color
- Category selector: Dropdown/select with icon indicators for each category
- Submit button: Full-width, primary color, rounded-lg, py-3, font-medium

**3. Expense List**
- Card container with rounded-lg border
- Table layout (desktop): Columns for Date | Description | Category | Amount | Actions
- Mobile: Card-based list items, stacked vertically
- Row styling: Hover state with subtle background change, border-b between items
- Category badges: Small pills with category-specific colors (muted backgrounds)
- Amount display: Right-aligned, monospace font, bold
- Delete button: Icon button (trash icon from Heroicons), danger color on hover

**4. Summary Display**
- Prominent card at top showing total expenses
- Large monospace number display
- Subtle background gradient or elevated card style
- Include period indicator (e.g., "Total This Month")

**5. Category Indicators**
- Food: Emerald/green tint
- Transport: Blue tint  
- Bills: Orange/amber tint
- Other: Gray/neutral tint
- Small icon from Heroicons for each category

**6. Empty States**
- Centered content when no expenses exist
- Subtle icon (from Heroicons)
- Encouraging message: "No expenses yet. Add your first expense to get started."
- Muted text color

### E. Interactions & Animations

**Minimal, purposeful animations:**
- Button hover: Subtle brightness increase (no transform)
- Form submission: Brief success flash on the total summary
- Delete action: Fade out row (300ms duration)
- Add expense: Smooth slide-in for new row (200ms)

**No Autoplay or Distraction:** Keep animations subtle and functional only.

## Icons
**Library:** Heroicons (via CDN)
**Usage:** 
- Category icons (utensils, truck, receipt, ellipsis-horizontal)
- Trash icon for delete
- Plus icon for add button
- All icons: w-5 h-5, consistent sizing

## Accessibility
- Maintain consistent dark mode throughout all inputs and form fields
- High contrast text against backgrounds (minimum WCAG AA)
- Focus states clearly visible with ring utilities
- Semantic HTML with proper labels for all inputs

## Overall Aesthetic
Clean, professional productivity tool with emphasis on readability and speed. No decorative elements or imagery. Interface should feel fast, responsive, and purpose-built for efficient expense tracking.