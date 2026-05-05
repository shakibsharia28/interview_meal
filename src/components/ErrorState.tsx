interface ErrorStateProps {
  message: string;
  onRetry: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <section className="feedback-card" role="alert">
      <p className="feedback-card__eyebrow">Kitchen signal lost</p>
      <h2>{message}</h2>
      <button type="button" onClick={onRetry}>
        Retry search
      </button>
    </section>
  );
}
