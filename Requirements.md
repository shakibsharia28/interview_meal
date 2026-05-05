# agents.md

## 🧠 Project Overview

Build a **Meal Explorer Web Application** using React that allows users to search meals from the public API and view detailed information.

The system must emphasize:

* Clean architecture
* API response transformation
* Strong UI state handling
* Responsive design
* Component reusability

---

## 🌐 API Source

Base endpoint:

```
https://www.themealdb.com/api/json/v1/1/search.php?s=
```

Usage:

```
? s={mealName}
```

---

## 🎯 Core Features

### 1. Meal Search

* Provide a search input field.
* Trigger API call on search input change (debounced 300–500ms).
* Allow empty search to show default or empty state.

---

### 2. Meal Listing (Grid View)

Display meals in a responsive grid.

Each meal card must show:

* Meal image
* Meal name
* Category
* Area (cuisine origin)

Cards must be clickable.

---

### 3. Meal Detail View

On click of a meal:

* Show detailed view (modal or route page)
* Include:

  * Full image
  * Name
  * Category
  * Area
  * Instructions
  * Ingredients list (cleanly formatted)
  * Optional YouTube/source link

---

### 4. UI States

#### Loading State

* Show skeleton loader or spinner during API fetch

#### Error State

* Show friendly message:

  > "Failed to load meals. Please try again."
* Include retry button

#### Empty State

* Show message:

  > "No meals found for your search."

---

# 5. Responsive Design

* Mobile: 1 column
* Tablet: 2 columns
* Desktop: 3–4 columns
* Cards must resize gracefully

---

## Required Architecture (Important)

### 1. API Layer (Service)

All API calls must be centralized:

```
services/mealService.ts
```

Responsibilities:

* Fetch meals
* Handle errors
* Return raw API response only

---

### 2.Data Transformation Layer (MANDATORY)

Before sending data to UI, transform API response into clean structure.

### Raw API fields:

* strMeal
* strMealThumb
* strCategory
* strArea
* strInstructions
* strIngredient1...20
* strMeasure1...20

### Transform into:

```ts
Meal {
  id: string;
  name: string;
  image: string;
  category: string;
  area: string;
  instructions: string;
  ingredients: {
    name: string;
    measure: string;
  }[];
}
```

Transformation must be done in:

```
utils/mealTransformer.ts
```

---

### 3.Custom Hook Layer

Create:

```
hooks/useMeals.ts
```

Responsibilities:

* Manage search state
* Handle loading/error/empty states
* Call API service
* Apply transformation layer
* Return clean UI-ready state

---

## Component Structure

```
src/
├── components/
│   ├── SearchBar.tsx
│   ├── MealCard.tsx
│   ├── MealGrid.tsx
│   ├── MealDetails.tsx
│   ├── Loader.tsx
│   ├── ErrorState.tsx
│   ├── EmptyState.tsx
│
├── pages/
│   └── Home.tsx
│
├── services/
│   └── mealService.ts
│
├── hooks/
│   └── useMeals.ts
│
├── utils/
│   └── mealTransformer.ts
│
├── types/
│   └── meal.ts
```

---

## Data Flow (IMPORTANT)

1. User types search query
2. `useMeals` triggers API call
3. `mealService` fetches raw API data
4. `mealTransformer` converts raw → clean UI model
5. UI receives structured data only
6. Components render clean data (no raw API logic in UI)

---

## UI Guidelines

* Use card-based layout
* Proper spacing (padding/margin consistency)
* Subtle hover effects on cards
* Clear typography hierarchy:

  * Title: bold
  * Category/Area: muted
* Avoid cluttered UI

---

## Functional Requirements

### Search Behavior

* Debounced input
* Cancel previous request if new input arrives (optional but recommended)

### Ingredient Parsing Logic

API provides:

```
strIngredient1...strIngredient20
strMeasure1...strMeasure20
```

Transform into:

```ts
[
  { name: "Chicken", measure: "200g" },
  { name: "Salt", measure: "1 tsp" }
]
```

---

## Error Handling Rules

* Network failure → show error UI
* Empty response (`meals: null`) → show empty state
* Invalid data → fail gracefully

---

## Performance Guidelines

* Debounce API calls
* Avoid unnecessary re-renders
* Memoize transformed data if needed
* Lazy render detail view

---

## Edge Cases

* Empty search string
* No results returned
* Missing image URL
* Partial ingredient data
* API returning null object

---

## Code Quality Rules

* No API logic inside components
* No raw API response used in UI
* Strict separation of concerns
* Functional components only
* Clean, readable TypeScript types
* Reusable UI components only

---

## Responsiveness Rules

* Grid must adapt to screen size
* Cards must never overflow container
* Text must wrap or truncate properly
* Buttons must be touch-friendly

---

---

##Final Objective

Deliver a **production-quality React application** that demonstrates:

* Strong API architecture
* Clean data transformation layer
* Scalable component structure
* Professional UI/UX
* Proper state handling

---

## 🧠 Post-Implementation Requirement

After completion, explain:

* How API call flows through the system
* How transformation layer improves UI safety
* Why separation of concerns matters here

---
