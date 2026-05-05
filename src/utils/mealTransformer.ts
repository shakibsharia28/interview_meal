import type { Ingredient, Meal, RawMeal } from '../types/meal';

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=900&q=80';

function normalizeText(value?: string | null, fallback = 'Unknown'): string {
  const trimmed = value?.trim();
  return trimmed ? trimmed : fallback;
}

function extractIngredients(rawMeal: RawMeal): Ingredient[] {
  const ingredients: Ingredient[] = [];

  for (let index = 1; index <= 20; index += 1) {
    const name = rawMeal[`strIngredient${index}`]?.trim();
    const measure = rawMeal[`strMeasure${index}`]?.trim();

    if (!name) {
      continue;
    }

    ingredients.push({
      name,
      measure: measure || 'To taste',
    });
  }

  return ingredients;
}

export function transformMeal(rawMeal: RawMeal): Meal {
  return {
    id: normalizeText(rawMeal.idMeal, crypto.randomUUID()),
    name: normalizeText(rawMeal.strMeal, 'Untitled meal'),
    image: rawMeal.strMealThumb?.trim() || FALLBACK_IMAGE,
    category: normalizeText(rawMeal.strCategory),
    area: normalizeText(rawMeal.strArea),
    instructions: normalizeText(rawMeal.strInstructions, 'No instructions available.'),
    ingredients: extractIngredients(rawMeal),
    source: rawMeal.strSource?.trim() || undefined,
    youtube: rawMeal.strYoutube?.trim() || undefined,
  };
}

export function transformMeals(rawMeals: RawMeal[] | null): Meal[] {
  if (!rawMeals) {
    return [];
  }

  return rawMeals.map(transformMeal);
}
