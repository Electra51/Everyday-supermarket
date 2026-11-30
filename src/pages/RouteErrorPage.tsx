import { ErrorState } from '@/components/common/ErrorState';

export function RouteErrorPage() {
  return (
    <section className="section">
      <div className="container">
        <ErrorState
          title="Something went wrong"
          description="An unexpected error interrupted this page. Reloading usually fixes it."
          onRetry={() => window.location.reload()}
        />
      </div>
    </section>
  );
}
