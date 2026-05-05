export function Loader() {
  return (
    <section className="meal-grid" aria-label="Loading meals">
      {Array.from({ length: 6 }).map((_, index) => (
        <div key={index} className="meal-card meal-card--skeleton" aria-hidden="true">
          <div className="meal-card__media shimmer" />
          <div className="meal-card__body">
            <div className="skeleton-line shimmer skeleton-line--short" />
            <div className="skeleton-line shimmer" />
          </div>
        </div>
      ))}
    </section>
  );
}
