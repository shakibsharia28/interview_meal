import type { Meal } from '../types/meal';

interface MealCardProps {
  meal: Meal;
  onSelect: (meal: Meal) => void;
}

export function MealCard({ meal, onSelect }: MealCardProps) {
  return (
    <button type="button" className="meal-card" onClick={() => onSelect(meal)}>
      <div className="meal-card__media">
        <img src={meal.image} alt={meal.name} loading="lazy" />
      </div>
      <div className="meal-card__body">
        <p className="meal-card__meta">
          <span>{meal.category}</span>
          <span>{meal.area}</span>
        </p>
        <h3>{meal.name}</h3>
      </div>
    </button>
  );
}
