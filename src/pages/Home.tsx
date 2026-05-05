import { useState } from 'react';
import { EmptyState } from '../components/EmptyState';
import { ErrorState } from '../components/ErrorState';
import { Loader } from '../components/Loader';
import { MealDetails } from '../components/MealDetails';
import { MealGrid } from '../components/MealGrid';
import { SearchBar } from '../components/SearchBar';
import { useMeals } from '../hooks/useMeals';
import type { Meal } from '../types/meal';

export function Home() {
  const { meals, query, setQuery, isLoading, error, isEmpty, hasSearched, retry } = useMeals();
  const [selectedMeal, setSelectedMeal] = useState<Meal | null>(null);

  return (
    <main className="page-shell">
      <section className="hero-panel">
        <div className="hero-panel__copy">
          <p className="hero-panel__eyebrow">Global kitchen archive</p>
          <h1>Search the world one plate at a time.</h1>
          <p className="hero-panel__lede">
            Meal Explorer turns messy API payloads into a clean culinary catalogue with resilient UI states,
            structured ingredients, and a responsive card system.
          </p>
        </div>

        <div className="hero-panel__stats" aria-label="Product highlights">
          <article>
            <strong>20</strong>
            <span>ingredient slots normalized into clean pairs</span>
          </article>
          <article>
            <strong>400ms</strong>
            <span>debounced search to reduce noisy requests</span>
          </article>
          <article>
            <strong>100%</strong>
            <span>UI components receive transformed, display-ready data only</span>
          </article>
        </div>
      </section>

      <section className="control-panel">
        <SearchBar value={query} onChange={setQuery} />
        {hasSearched && !isLoading && !error && meals.length > 0 && (
          <p className="results-note">
            Showing <strong>{meals.length}</strong> meal{meals.length === 1 ? '' : 's'} for “{query.trim()}”.
          </p>
        )}
      </section>

      {isLoading && <Loader />}
      {!isLoading && error && <ErrorState message={error} onRetry={retry} />}
      {!isLoading && !error && !hasSearched && (
        <EmptyState
          title="Start with a dish name."
          description="Try something specific like shawarma, ramen, pie, or curry to open the archive."
        />
      )}
      {!isLoading && !error && isEmpty && (
        <EmptyState
          title="No meals found for your search."
          description="Try a broader name, different spelling, or another cuisine."
        />
      )}
      {!isLoading && !error && meals.length > 0 && <MealGrid meals={meals} onSelect={setSelectedMeal} />}

      {selectedMeal && <MealDetails meal={selectedMeal} onClose={() => setSelectedMeal(null)} />}
    </main>
  );
}
