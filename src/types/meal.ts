export interface Ingredient {
  name: string;
  measure: string;
}

export interface Meal {
  id: string;
  name: string;
  image: string;
  category: string;
  area: string;
  instructions: string;
  ingredients: Ingredient[];
  source?: string;
  youtube?: string;
}

export interface RawMeal {
  idMeal?: string | null;
  strMeal?: string | null;
  strMealThumb?: string | null;
  strCategory?: string | null;
  strArea?: string | null;
  strInstructions?: string | null;
  strSource?: string | null;
  strYoutube?: string | null;
  [key: `strIngredient${number}`]: string | null | undefined;
  [key: `strMeasure${number}`]: string | null | undefined;
}

export interface MealsApiResponse {
  meals: RawMeal[] | null;
}
