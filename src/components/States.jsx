export const Loader = () => <div className="state">Loading…</div>;

export const ErrorMessage = ({ message, onRetry }) => (
  <div className="state error">
    <p>{message}</p>
    {onRetry && <button onClick={onRetry}>Retry</button>}
  </div>
);

export const EmptyState = ({ text }) => <div className="state">{text}</div>;
