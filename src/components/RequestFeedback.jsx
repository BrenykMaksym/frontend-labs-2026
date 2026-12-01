export default function RequestFeedback({ kind, children, onRetry }) {
  if (kind === 'error') {
    return (
      <div className="alert alert-error flex flex-wrap">
        <span role="alert" className="min-w-0 break-words">{children}</span>
        <button className="btn btn-sm" type="button" onClick={onRetry}>Повторити</button>
      </div>
    );
  }

  return (
    <p className={kind === 'success' ? 'alert alert-success' : 'flex items-center gap-2'} role="status">
      {kind === 'loading' && <span className="loading loading-spinner loading-sm" aria-hidden="true" />}
      {children}
    </p>
  );
}
