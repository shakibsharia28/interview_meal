import type { MealsApiResponse, RawMeal } from '../types/meal';

const BASE_URL = 'https://www.themealdb.com/api/json/v1/1/search.php?s=';

export async function fetchMeals(search: string, signal?: AbortSignal): Promise<RawMeal[] | null> {
  const response = await fetch(`${BASE_URL}${encodeURIComponent(search)}`, { signal });

  if (!response.ok) {
    throw new Error(`Meal API request failed with status ${response.status}`);
  }

  const data = (await response.json()) as MealsApiResponse;

  if (!data || !('meals' in data)) {
    throw new Error('Meal API returned an invalid payload');
  }

  return data.meals;
}
