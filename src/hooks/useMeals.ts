import { useEffect, useRef, useState } from 'react';
import { fetchMeals } from '../services/mealService';
import type { Meal } from '../types/meal';
import { transformMeals } from '../utils/mealTransformer';

interface UseMealsResult {
  meals: Meal[];
  query: string;
  setQuery: (value: string) => void;
  isLoading: boolean;
  error: string | null;
  isEmpty: boolean;
  hasSearched: boolean;
  retry: () => void;
}

export function useMeals(initialQuery = ''): UseMealsResult {
  const [query, setQuery] = useState(initialQuery);
  const [debouncedQuery, setDebouncedQuery] = useState(initialQuery);
  const [meals, setMeals] = useState<Meal[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [retryIndex, setRetryIndex] = useState(0);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setDebouncedQuery(query);
    }, 400);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [query]);

  useEffect(() => {
    const normalizedQuery = debouncedQuery.trim();

    if (!normalizedQuery) {
      abortRef.current?.abort();
      setMeals([]);
      setIsLoading(false);
      setError(null);
      return;
    }

    const controller = new AbortController();
    abortRef.current?.abort();
    abortRef.current = controller;

    async function loadMeals() {
      setIsLoading(true);
      setError(null);

      try {
        const rawMeals = await fetchMeals(normalizedQuery, controller.signal);
        setMeals(transformMeals(rawMeals));
      } catch (loadError) {
        if (controller.signal.aborted) {
          return;
        }

        setMeals([]);
        setError('Failed to load meals. Please try again.');
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    void loadMeals();

    return () => {
      controller.abort();
    };
  }, [debouncedQuery, retryIndex]);

  return {
    meals,
    query,
    setQuery,
    isLoading,
    error,
    isEmpty: debouncedQuery.trim().length > 0 && !isLoading && !error && meals.length === 0,
    hasSearched: debouncedQuery.trim().length > 0,
    retry: () => setRetryIndex((value) => value + 1),
  };
}
