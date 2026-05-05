import type { Meal } from '../types/meal';
import { MealCard } from './MealCard';

interface MealGridProps {
  meals: Meal[];
  onSelect: (meal: Meal) => void;
}

export function MealGrid({ meals, onSelect }: MealGridProps) {
  return (
    <section className="meal-grid" aria-label="Meal search results">
      {meals.map((meal) => (
        <MealCard key={meal.id} meal={meal} onSelect={onSelect} />
      ))}
    </section>
  );
}
