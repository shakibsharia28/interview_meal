import { useEffect } from 'react';
import type { Meal } from '../types/meal';

interface MealDetailsProps {
  meal: Meal;
  onClose: () => void;
}

export function MealDetails({ meal, onClose }: MealDetailsProps) {
  useEffect(() => {
    function handleKeydown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose();
      }
    }

    window.addEventListener('keydown', handleKeydown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeydown);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <section
        className="meal-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="meal-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button type="button" className="meal-modal__close" onClick={onClose} aria-label="Close details">
          ×
        </button>

        <div className="meal-modal__hero">
          <img src={meal.image} alt={meal.name} />
          <div className="meal-modal__headline">
            <p>{meal.category}</p>
            <h2 id="meal-modal-title">{meal.name}</h2>
            <span>{meal.area}</span>
          </div>
        </div>

        <div className="meal-modal__content">
          <div>
            <h3>Instructions</h3>
            <p>{meal.instructions}</p>
          </div>

          <div>
            <h3>Ingredients</h3>
            <ul className="ingredient-list">
              {meal.ingredients.map((ingredient) => (
                <li key={`${ingredient.name}-${ingredient.measure}`}>
                  <span>{ingredient.name}</span>
                  <strong>{ingredient.measure}</strong>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {(meal.source || meal.youtube) && (
          <div className="meal-modal__links">
            {meal.source && (
              <a href={meal.source} target="_blank" rel="noreferrer">
                Source
              </a>
            )}
            {meal.youtube && (
              <a href={meal.youtube} target="_blank" rel="noreferrer">
                Watch recipe
              </a>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
