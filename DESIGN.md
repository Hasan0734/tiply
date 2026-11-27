# Tiply Design System

## Project Context

Tiply is a premium Creator Tip Jar SaaS platform that allows creators to receive one-time tips and recurring monthly support, create public profiles, track earnings and supporters, and manage tipping activity. Supporters can discover creators, send tips, subscribe to monthly support, and manage recurring support.

## Technology Stack

- **Framework**: Next.js App Router (v16)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui (new-york style)
- **Icons**: Lucide React
- **Radix UI**: Primitives for accessible components

## Design Direction

Create a premium, modern, dark-first SaaS design.

### Visual Characteristics

- **Deep navy / charcoal backgrounds**
- **Purple and violet primary accents**
- **Subtle green success indicators**
- **Soft borders and restrained shadows**
- **Clean typography**
- **Generous spacing**
- **Consistent rounded corners**
- **Minimal gradients**
- **Strong visual hierarchy**

### Avoid

- Generic AI-generated dashboard aesthetics
- Excessive gradients
- Excessive glassmorphism
- Unnecessary animations
- Oversized headings inside dashboards
- Inconsistent spacing and radii

## 1. Brand Identity

- **Primary color**: Purple/violet spectrum for actions and highlights
- **Secondary accent**: Teal/cyan for secondary actions
- **Success color**: Soft green for positive states
- **Error color**: Rose/red for destructive actions
- **Background**: Deep navy (dark) / off-white (light)
- **Foreground**: Off-white (dark) / dark gray (light)
- **Card**: Translucent navy / clean white
- **Muted**: Subtle gray for secondary information

## 2. Design Principles

- **Premium feel**: Every element should feel intentional and high-quality
- **Dark-first**: Default dark mode with elegant light mode
- **Accessibility-first**: All components meet WCAG AA standards
- **Consistent**: Visual language carries across all routes and pages
- **Performance-first**: Minimal JS, CSS-first styling, no unnecessary animations
- ** creator-centric**: Interface designed for creators and supporters to focus on tipping

## 3. Color System

### Color Palette (Tailwind CSS v4 CSS Variables)

| Token | Light Mode | Dark Mode | Description |
|-------|-----------|-----------|-------------|
| `--background` | `oklch(1 0 0)` | `oklch(0.145 0 0)` | Page background |
| `--foreground` | `oklch(0.145 0 0)` | `oklch(0.985 0 0)` | Primary text color |
| `--card` | `oklch(1 0 0)` | `oklch(0.205 0 0)` | Card/panel background |
| `--card-foreground` | `oklch(0.145 0 0)` | `oklch(0.985 0 0)` | Card text color |
| `--popover` | `oklch(1 0 0)` | `oklch(0.205 0 0)` | Popover background |
| `--popover-foreground` | `oklch(0.145 0 0)` | `oklch(0.985 0 0)` | Popover text color |
| `--primary` | `oklch(0.205 0 0)` | `oklch(0.922 0 0)` | Primary action color |
| `--primary-foreground` | `oklch(0.985 0 0)` | `oklch(0.205 0 0)` | Primary text on primary |
| `--secondary` | `oklch(0.97 0 0)` | `oklch(0.269 0 0)` | Secondary action color |
| `--secondary-foreground` | `oklch(0.205 0 0)` | `oklch(0.985 0 0)` | Secondary text on secondary |
| `--muted` | `oklch(0.97 0 0)` | `oklch(0.269 0 0)` | Muted background |
| `--muted-foreground` | `oklch(0.556 0 0)` | `oklch(0.708 0 0)` | Muted text |
| `--accent` | `oklch(0.97 0 0)` | `oklch(0.269 0 0)` | Accent color |
| `--accent-foreground` | `oklch(0.205 0 0)` | `oklch(0.985 0 0)` | Accent text |
| `--destructive` | `oklch(0.577 0.245 27.325)` | `oklch(0.704 0.191 22.216)` | Error/destructive |
| `--border` | `oklch(0.922 0 0)` | `oklch(1 0 0 / 10%)` | Border color |
| `--input` | `oklch(0.922 0 0)` | `oklch(1 0 0 / 15%)` | Input background |
| `--ring` | `oklch(0.708 0 0)` | `oklch(0.556 0 0)` | Focus ring |
| `--chart-1` | `oklch(0.87 0 0)` | `oklch(0.87 0 0)` | Chart series 1 |
| `--chart-2` | `oklch(0.556 0 0)` | `oklch(0.556 0 0)` | Chart series 2 |
| `--chart-3` | `oklch(0.439 0 0)` | `oklch(0.439 0 0)` | Chart series 3 |
| `--chart-4` | `oklch(0.371 0 0)` | `oklch(0.371 0 0)` | Chart series 4 |
| `--chart-5` | `oklch(0.269 0 0)` | `oklch(0.269 0 0)` | Chart series 5 |
| `--radius` | `0.625rem` | `0.625rem` | Global radius variable |
| `--sidebar` | `oklch(0.985 0 0)` | `oklch(0.205 0 0)` | Sidebar background |
| `--sidebar-foreground` | `oklch(0.145 0 0)` | `oklch(0.985 0 0)` | Sidebar text |
| `--sidebar-primary` | `oklch(0.205 0 0)` | `oklch(0.488 0.243 264.376)` | Sidebar primary |
| `--sidebar-primary-foreground` | `oklch(0.985 0 0)` | `oklch(0.985 0 0)` | Sidebar primary text |
| `--sidebar-accent` | `oklch(0.97 0 0)` | `oklch(0.269 0 0)` | Sidebar accent |
| `--sidebar-accent-foreground` | `oklch(0.205 0 0)` | `oklch(0.985 0 0)` | Sidebar accent text |
| `--sidebar-border` | `oklch(0.922 0 0)` | `oklch(1 0 0 / 10%)` | Sidebar border |
| `--sidebar-ring` | `oklch(0.708 0 0)` | `oklch(0.556 0 0)` | Sidebar ring |

### Color Naming Convention

- **`primary`**: Primary actions, primary buttons, primary links
- **`secondary`**: Secondary actions, secondary buttons
- **`muted`**: Disabled states, secondary text, placeholders
- **`accent`**: Highlights, decorative elements
- **`destructive`**: Delete, remove, caution actions
- **`success`**: Green-500 equivalent for success states *(mapped to green palette)*
- **`warning`**: Amber/Yellow for warnings *(if needed)*
- **`error`**: Rose/Red for errors *(mapped to destructive)*

## 4. Typography

### Font Scales

| Scale | CSS Class | Fluid Range |
|-------|-----------|-------------|
| `text-xs` | `text-xs` | — |
| `text-sm` | `text-sm` | — |
| `text-base` | `text-base` | — |
| `text-lg` | `text-lg` | — |
| `text-xl` | `text-xl` | — |
| `text-2xl` | `text-2xl` | — |
| `text-3xl` | `text-3xl` | — |
| `text-4xl` | `text-4xl` | — |
| `text-5xl` | `text-5xl` | — |
| `text-6xl` | `text-6xl` | — |

### Font Families

- **Primary**: Inter (or Geist Sans) — sans-serif for UI text
- **Mono**: Geist Mono (or Inter Mono) — for code and monospace needs
- **Headings**: Inherit from primary font, with weight adjustments

### Typography Weights

| Weight | Value |
|--------|-------|
| thin | 100 |
| extralight | 200 |
| light | 300 |
| normal | 400 |
| medium | 500 |
| semibold | 600 |
| bold | 700 |
| extrabold | 800 |
| black | 900 |

### Line Heights

| Scale | Value |
|-------|-------|
| `leading-none` | 1 |
| `tight` | 1.25 |
| `normal` | 1.5 |
| `relaxed` | 1.625 |
| `loose` | 2 |

## 5. Spacing Scale

| Scale | CSS Class | Value (rem) |
|-------|-----------|-------------|
| `py-0` | `py-0` | 0 |
| `py-1` | `py-1` | 0.25 |
| `py-2` | `py-2` | 0.5 |
| `py-3` | `py-3` | 0.75 |
| `py-4` | `py-4` | 1 |
| `py-5` | `py-5` | 1.25 |
| `py-6` | `py-6` | 1.5 |
| `py-8` | `py-8` | 2 |
| `py-10` | `py-10` | 2.5 |
| `py-12` | `py-12` | 3 |
| `py-16` | `py-16` | 4 |
| `px-1` | `px-1` | 0.25 |
| `px-2` | `px-2` | 0.5 |
| `px-3` | `px-3` | 0.75 |
| `px-4` | `px-4` | 1 |
| `px-6` | `px-6` | 1.5 |
| `px-8` | `px-8` | 2 |

### Spacing Principle

- Use generous spacing (4px base grid, scaled by 0.25 increments)
- Vertical spacing is more generous than horizontal
- Components have consistent internal padding
- Section spacing: 6rem between major sections on desktop

## 6. Layout & Grid

### Container

- Max width: `2xl` (42rem / 672px) for content
- Horizontal padding: `px-6` or `px-8` depending on context
- Centered with `mx-auto`

### Column Grid

- **1xl**: 1 column (mobile)
- **2xl**: 2 columns (tablet)
- **3xl**: 3 columns (desktop)
- **4xl**: 4 columns (large desktop)

### Gap Values

- `gap-2` (0.5rem) between inline items
- `gap-4` (1rem) between card columns
- `gap-6` (1.5rem) between sections

## 7. Responsive Breakpoints

| Breakpoint | Min Width | CSS |
|------------|-----------|-----|
| `sm` | `640px` | `@media (min-width: 640px)` |
| `md` | `768px` | `@media (min-width: 768px)` |
| `lg` | `1024px` | `@media (min-width: 1024px)` |
| `xl` | `1280px` | `@media (min-width: 1280px)` |
| `2xl` | `1536px` | `@media (min-width: 1536px)` |

### Responsive Patterns

- **Mobile-first**: All components stack vertically on mobile
- **Tablet**: 2-column layouts emerge at `md` (`768px`)
- **Desktop**: Full layouts at `lg` (`1024px`)
- **Wide**: Enhanced layouts at `xl` (`1280px`)

## 8. Border & Radius

| Token | Value |
|-------|-------|
| `--radius` | `0.625rem` (10px) |
| `rounded-sm` | `calc(var(--radius) * 0.6)` |
| `rounded-md` | `calc(var(--radius) * 0.8)` |
| `rounded-lg` | `var(--radius)` |
| `rounded-xl` | `calc(var(--radius) * 1.4)` |
| `rounded-2xl` | `calc(var(--radius) * 1.8)` |
| `rounded-3xl` | `calc(var(--radius) * 2.2)` |
| `rounded-4xl` | `calc(var(--radius) * 2.6)` |

### Border Radius Convention

- **`rounded`**: Standard radius (0.625rem) — buttons, cards, avatars
- **`rounded-sm`**: Small radius — inputs, compact elements
- **`rounded-lg`**: Large radius — modals, dialogs
- **`rounded-full`**: Circular — avatars with square images

## 9. Shadows & Elevation

| Token | Light | Dark | Description |
|-------|-------|------|-------------|
| `shadow-sm` | `0 1px 2px 0 rgb(0 0 0 / 0.05)` | `0 1px 2px 0 rgb(0 0 0 / 0.1)` | Small shadow |
| `shadow` | `0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)` | `0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)` | Standard shadow |
| `shadow-md` | `0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)` | `0 4px 6px -1px rgb(0 0 0 / 0.15), 0 2px 4px -2px rgb(0 0 0 / 0.15)` | Medium shadow |
| `shadow-lg` | `0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -2px rgb(0 0 0 / 0.05)` | `0 20px 25px -5px rgb(0 0 0 / 0.15), 0 10px 10px -5px rgb(0 0 0 / 0.1)` | Large shadow |
| `shadow-inner` | `inset 0 2px 4px 0 rgb(0 0 0 / 0.05)` | `inset 0 2px 4px 0 rgb(0 0 0 / 0.1)` | Inner shadow |

### Shadow Convention

- **`shadow-sm`**: Hover states, compact elements
- **`shadow`**: Cards, elevated components
- **`shadow-md`**: Modals, drawers, important cards
- **`shadow-lg`**: Page overlays, major elevated sections

## 10. Iconography

- **Library**: Lucide React
- **Style**: Outline for general use, solid for actions
- **Size**: Inherit from parent, typically `h-4 w-4`, `h-5 w-5`, `h-6 w-6`
- **Color**: Current color (inherit), or `text-muted-foreground` for disabled

### Icon Naming Convention

- `user`, `users`, `message-square`, `send`, `star`, `heart`, `check`, `x-circle`, `check-circle`, `calendar`, `clock`, `clock`, `caret-up`, `caret-down`, `plus`, `minus`, `chevron-down`, `chevron-up`, `chevron-left`, `chevron-right`
- `external-link`, `link`, `file-text`, `folder`, `image`, `upload`, `download`, `mail`, `phone`, `mail`
- `twitter`, `discord`, `github`, `linkedin`, `twitter`, `youtube`

## 11. Buttons

### Button Variants

| Variant | CSS Classes (Tailwind) | Description |
|---------|----------------------|-------------|
| `default` | `bg-primary text-primary-foreground hover:bg-primary/80` | Primary call-to-action |
| `outline` | `border-border bg-background hover:bg-muted hover:text-foreground` | Outline button |
| `secondary` | `bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)]` | Secondary action |
| `ghost` | `hover:bg-muted hover:text-foreground dark:hover:bg-muted/50` | Minimal button |
| `destructive` | `bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40` | Dangerous action |
| `link` | `text-primary underline-offset-4 hover:underline` | Link-style button |

### Button Sizes

| Size | CSS Classes | Description |
|------|-------------|-------------|
| `default` | `h-8 gap-1.5 px-3` | Default button size |
| `xs` | `h-6 gap-1 px-2.5 text-xs` | Extra small |
| `sm` | `h-7 gap-1 px-3` | Small |
| `lg` | `h-9 gap-1.5 px-4` | Large |
| `icon` | `size-8` | Icon-only button |
| `icon-xs` | `size-6 [&_svg:not([class*='size-'])]:size-3` | Icon-only small |
| `icon-sm` | `size-7` | Icon-only small |
| `icon-lg` | `size-9` | Icon-only large |

### Button States

- **Loading**: Spinner replaces children, `pointer-events-none`, `opacity-50`
- **Disabled**: `pointer-events-none`, `opacity-50`, `cursor-not-allowed`
- **Focus**: `focus-visible:ring-3 focus-visible:ring-ring/30`
- **Hover**: Background opacity increase (20%)
- **Active**: Subtle translate-y-px or scale change

### Button Accessibility

- `aria-invalid` states for form integration
- `focus-visible` outlines for keyboard navigation
- `disabled` cursor and pointer-events
- Proper contrast ratios (minimum 4.5:1 for text, 3:1 for UI components)

## 12. Inputs & Forms

### Input Variants

| Type | Description |
|------|-------------|
| `text` | Standard text input |
| `email` | Email input with validation |
| `password` | Password input with toggle |
| `search` | Search-focused input |

### Input Structure

```
<div className="relative">
  <label className="...">Label text</label>
  <input 
    type="email" 
    className="w-full rounded-lg border border-border px-3 py-2 bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-ring/30 transition-colors"
    placeholder="Placeholder text"
    aria-describedby="email-help-text"
  />
  <p id="email-help-text" className="text-sm text-muted-foreground mt-1">
    Helper text or error message
  </p>
</div>
```

### Form Field Component

```tsx
interface FormFieldProps {
  label: string
  type?: "text" | "email" | "password" | "search" | "number"
  placeholder?: string
  description?: string
  error?: string
  className?: string
}

function FormField({ label, type = "text", placeholder, description, error, className }: FormFieldProps) {
  return (
    <div className="space-y-1.5 {className}">
      <label className="block text-sm font-medium text-foreground">{label}</label>
      <input
        type={type}
        className="... w-full rounded-lg border border-border bg-background p-2 text-foreground placeholder-muted-foreground outline-none focus-ring-2 focus:ring-ring focus:ring-ring/30"
        placeholder={placeholder}
      />
      {description && (
        <p className="text-sm text-muted-foreground">{description}</p>
      )}
      {error && (
        <p className="text-sm text-destructive">{error}</p>
      )}
    </div>
  )
}
```

### Input Sizes

- **Default**: `h-10` padding `px-3 py-2` with `text-sm`
- **Small**: `h-8` padding `px-2` with `text-xs`
- **Large**: `h-12` padding `px-4` with `text-base`

### Label Styles

- **Default**: `block text-sm font-medium text-foreground`
- **Floating**: Label animates up on focus (Radix pattern)
- **Inline**: `inline-block px-2 text-sm ...`

## 13. Cards

### Card Variants

| Variant | Description |
|---------|-------------|
| `default` | Standard card with background and border |
| `interactive` | Card with hover state, cursor pointer, subtle lift |
| `statistic` | Card for statistics with large number display |

### Card Structure (Default)

```tsx
<div className="rounded-lg border border-border bg-card p-6 transition-colors hover:bg-card/50 hover:shadow-sm">
  <p className="text-sm text-muted-foreground">Content</p>
</div>
```

### Card - Interactive

```tsx
<div 
  className="rounded-lg border border-border bg-card p-6 transition-colors cursor-pointer hover:bg-card/50 hover:shadow-sm"
  onMouseDown={handleMouseDown}
>
  <p className="text-sm text-muted-foreground">Content</p>
</div>
```

### Card - Statistic

```tsx
<div className="rounded-lg border border-border bg-card p-6 flex items-start gap-4">
  <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center">
    <LucideIcon className="text-primary" name="TrendingUp" />
  </div>
  <div>
    <p className="text-2xl font-bold text-foreground">$1,234</p>
    <p className="text-sm text-muted-foreground">This month</p>
  </div>
</div>
```

## 14. Badges

### Badge Variants

| Variant | Background | Text | Description |
|---------|-----------|------|-------------|
| `success` | Green tint | Green text | Success state |
| `pending` | Amber tint | Amber text | Pending state |
| `failed` | Rose tint | Rose text | Failed state |
| `neutral` | Gray tint | Gray text | Neutral/default |
| `featured` | Purple tint | Purple text | Featured/highlighted |

### Badge Structure

```tsx
<span 
  className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium"
  style={{ backgroundColor: '...', color: '...' }}
>
  Pending
</span>
```

### Badge Colors (Tailwind)

- **success**: `bg-green-100/20 text-green-400` (dark: `bg-green-100/30 text-green-500`)
- **pending**: `bg-amber-100/20 text-amber-400` (dark: `bg-amber-100/30 text-amber-500`)
- **failed**: `bg-rose-100/20 text-rose-400` (dark: `bg-rose-100/30 text-rose-500`)
- **neutral**: `bg-gray-100/20 text-gray-300` (dark: `bg-gray-100/30 text-gray-400`)
- **featured**: `bg-purple-100/20 text-purple-400` (dark: `bg-purple-100/30 text-purple-500`)

## 15. Dialog and Sheet

### Dialog (Modal)

```tsx
<Dialog>
  <DialogTrigger asChild variant="default">
    <Button>Open Dialog</Button>
  </DialogTrigger>
  <DialogContent className="max-w-lg pt-0">
    <DialogHeader>
      <DialogTitle>Title</DialogTitle>
      <DialogDescription>Description</DialogDescription>
    </DialogHeader>
    <div className="pt-4">
      <p>Content</p>
    </div>
    <DialogFooter>
      <Button>Cancel</Button>
      <Button variant="primary">Confirm</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

### Sheet (Drawer)

```tsx
<Sheet>
  <SheetTrigger asChild variant="default">
    <Button>Open Sheet</Button>
  </SheetTrigger>
  <SheetContent className="sm:max-w-lg">
    <SheetHeader>
      <SheetTitle>Title</SheetTitle>
    </SheetHeader>
    <div className="pt-4 pb-6">
      <p>Content</p>
    </div>
    <SheetFooter>
      <Button>Cancel</Button>
      <Button variant="primary">Action</Button>
    </SheetFooter>
  </SheetContent>
</Sheet>
```

### Accessibility

- `aria-modal="true"` on content
- `role="dialog"` on content
- Escape key closes dialog
- Focus traps focus within dialog
- Proper focus return after close

## 16. Dropdown Menu

```tsx
<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <DropdownMenuContent className="max-w-sm">
      <DropdownMenuItem onSelect={handleEdit}>
        Edit
      </DropdownMenuItem>
      <DropdownMenuItem onSelect={handleDelete}>
        Delete
      </DropdownMenuItem>
      <DropdownMenuSeparator />
      <DropdownMenuItem onSelect={handleViewDetails}>
        View Details
      </DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenuTrigger>
</DropdownMenu>
```

### Dropdown Menu Items

- **Normal**: `px-4 py-2 text-sm hover:bg-muted/50`
- **Disabled**: `pointer-events-none select-none text-muted-cursor-not-allowed`
- **Separator**: `my-2 h-px bg-border`
- **Shortcut**: `text-xs opacity-60 ml-2`

## 17. Empty State

```tsx
<div className="flex flex-col items-center gap-4 py-16 text-muted-foreground">
  <LucideIcon className="h-12 w-12" name="AlertCircle" />
  <h2 className="text-xl font-semibold text-foreground">No tips yet</h2>
  <p className="text-base">Start by sending your first tip to support your favorite creator.</p>
  <Button>Get Started</Button>
</div>
```

### Empty State Variants

- **No data**: "No tips yet", "No creators found"
- **No results**: "No creators match your search"
- **Start onboarding**: Call-to-action button

### Empty State Icon

- Size: `h-12 w-12` (default), `h-8 w-8` (compact)
- Color: `text-muted-foreground`
- Names: `alert-circle`, `folder`, `users`, `message-circle`, `trending-up`, `heart`, `gift`

## 18. Loading Skeleton

### Skeleton Structure

```tsx
<div className="animate-bounce bg-background/60 rounded-lg h-6 w-full">
  <!-- or -->
<div className="animate-pulse rounded-md h-6 w-2/3 bg-background/60">
```

### Skeleton Variants

| Element | Class Pattern |
|---------|--------------|
| **Text line** | `h-6 w-2/3 rounded-md animate-pulse bg-background/60` |
| **Paragraph** | `h-5 w-3/4 rounded-md animate-pulse bg-background/60` |
| **Avatar** | `h-10 w-10 rounded-full animate-pulse bg-background/60` |
| **Image** | `h-20 w-32 rounded-md animate-pulse bg-background/60` |
| **Button** | `h-8 gap-2 px-3 rounded-2xl animate-pulse bg-background/60` |
| **Card** | `rounded-lg border bg-background/60 h-48 animate-pulse` |

### Skeleton Keyframes

```css
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}
```

## 19. Section Heading

```tsx
<h2 className="text-2xl font-semibold text-foreground mb-6">Section Title</h2>
```

### Section Heading Variants

| Variant | CSS |
|---------|-----|
| `default` | `text-2xl font-semibold text-foreground mb-6` |
| `compact` | `text-lg font-medium text-foreground mb-4` |
| `large` | `text-3xl font-bold text-foreground mb-8` |
| `with-leading` | `flex items-start gap-3 mb-6` <br> `<span className="w-8 h-8 rounded-md bg-primary/10 flex items-center justify-center"> <LucideIcon className="text-primary" name="..." /> </span> <h2 className="text-2xl font-semibold text-foreground">...</h2>` |

### Section Heading with Action

```tsx
<div className="flex items-center justify-between mb-6">
  <h2 className="text-2xl font-semibold text-foreground">Section Title</h2>
  <Button variant="ghost" size="sm">Add New</Button>
</div>
```

## 20. Accessibility

### General Principles

- **WCAG AA**: Minimum contrast ratios (4.5:1 for normal text, 3:1 for large text/UI)
- **Keyboard navigation**: All interactive elements reachable via Tab
- **Focus visible**: Clear focus indicators (ring-3, ring-ring/30)
- **Screen reader**: Descriptive labels, appropriate ARIA roles
- **Skip links**: "Skip to main content" at top of page

### Focus Rings

- **Default focus**: `focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-ring/30`
- **Primary actions**: `focus-visible:ring-3 focus-visible:ring-ring/30`
- **Destructive**: `focus-visible:ring-destructive/20 focus-visible:ring-destructive/40`

### ARIA Attributes

- `aria-label` on buttons with ambiguous text
- `aria-describedby` for form errors/help text
- `aria-expanded` on accordion/collapsible elements
- `aria-controls` on elements controlling other elements
- `role="alert"` for live error messages

### Color Contrast

- **Primary text on white**: `#111827` (98.5% light) - 21:1 contrast
- **Primary text on purple**: `#FFFFFF` (98.5% light) - 3:1 contrast (acceptable for UI)
- **Muted text on background**: `#6B7280` (55.6%) - 4.5:1 contrast minimum
- **Border on background**: `#E5E7EB` (85%) - 3:1 (sufficient for borders)

## 21. Responsive Design Rules

### Max Width Constraints

- **Content area**: `max-w-2xl` (42rem / 672px)
- **Card grids**: `max-w-5xl` or `max-w-6xl` for multi-column layouts
- **Tables**: `overflow-x-auto` on parent

### Overflow Patterns

- **Horizontal scroll**: `overflow-x-auto` on tables, wide forms
- **Clipping**: `overflow-hidden` on modals, cards with images
- **Hidden**: `overflow-y-hidden` on drawer sheets (when open)

### Breakpoint Usage

- **sm** (`640px`): Mobile improvements, smaller touch targets
- **md** (`768px`): 2-column layouts, tablet improvements
- **lg** (`1024px`): Full desktop layout
- **xl** (`1280px`): Wide screens, additional content
- **2xl** (`1536px`): Large displays, marginal gains

## 22. Animation & Interaction Guidelines

### Allowed Animations

- **Fade-in**: `opacity-0` to `opacity-100` over 200ms
- **Slide-up**: `transform: translateY(10px)` to `transform: translateY(0)` over 200ms
- **Focus ring**: `ring-0` to `ring-3` over 150ms
- **Hover transitions**: `background-color` opacity change over 150ms
- **Skeleton pulse**: `animate-pulse` or `animate-bounce` (0.5-2s cycle)

### Disallowed Animations

- `transform: translate3d` for simple hover effects
- `background: gradient` animation (violates "minimal gradients" rule)
- `glassmorphism` blur animations
- Infinite parallax or complex motion

### Transition Timing

- **Fast**: `150ms` — button hovers, focus states
- **Normal**: `200ms` — component appear/disappear
- **Slow**: `300ms` — page transitions, major state changes

### Easing Functions

- `ease-out` — most UI transitions
- `ease-in-out` — content fade/slide
- `ease-in` — accordion expansions (slower start)

## 23. Error States

### Inline Error

```tsx
<p className="text-sm text-destructive mt-1">Error message here</p>
```

### Field with Error

```tsx
<div className="border-destructive/20 bg-destructive/10">
  <input className="...focus-visible:border-destructive/40..." />
  <p className="text-sm text-destructive">Error message</p>
</div>
```

### Global Error Boundary

- Full-page overlay with dismissible error
- "Try again" button
- Option to report the error

## 24. Animation & Interaction Guidelines

See section 22 above for full guidelines.

---

## Implementation Reference

### Component File Structure

```
components/
├─ ui/
│  ├─ button.tsx
│  ├─ input.tsx
│  ├─ avatar.tsx
│  ├─ badge.tsx
│  ├─ card.tsx
│  ├─ dialog.tsx
│  ├─ dropdown-menu.tsx
│  ├─ empty-state.tsx
│  ├─ loading-skeleton.tsx
│  └─ section-heading.tsx
├─ form/
│  └─ field.tsx
└─ lib/
   └─ utils.ts
```

### Design Token Location

- **CSS variables**: `app/globals.css` (already defined)
- **Component styles**: Tailwind `className` props
- **Color mappings**: Refer to Color System section above
- **Radius values**: Use `--radius` CSS variable

### shadcn/ui Integration

- All components follow shadcn/ui conventions
- Use `cn` utility for class name merging
- Use `cva` from `class-variance-authority` for variant definitions
- Use Lucide icons via `<LucideIcon name="..." />`
- Base color: `neutral` (from shadcn config)
- RSC: `true` (server components where possible)