interface EmptyStateProps {
  title: string;
  description: string;
}

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <section className="feedback-card">
      <p className="feedback-card__eyebrow">Meal atlas</p>
      <h2>{title}</h2>
      <p>{description}</p>
    </section>
  );
}
