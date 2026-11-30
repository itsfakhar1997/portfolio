import { Button } from '../components/ui/Button';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function NotFoundPage() {
  useDocumentTitle('Not found');
  return (
    <section className="page">
      <div className="container">
        <p className="eyebrow">Error 404</p>
        <h1>This page doesn’t exist</h1>
        <p className="page__intro">The link may be outdated, or the address was mistyped.</p>
        <div className="actions"><Button to="/" icon="arrowRight">Back to home</Button></div>
      </div>
    </section>
  );
}
