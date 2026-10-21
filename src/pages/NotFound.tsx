import { ButtonLink } from '@/components/ui/ButtonLink';
import { Container } from '@/components/ui/Container';
import { usePageMeta } from '@/hooks/usePageMeta';

export default function NotFound() {
  usePageMeta('Page not found', 'The page you are looking for could not be found.');
  return (
    <Container className="py-24 text-center sm:py-32">
      <p className="font-heading text-7xl font-extrabold text-brand">404</p>
      <h1 className="mt-4 text-3xl font-extrabold text-navy">Page not found</h1>
      <p className="mx-auto mt-3 max-w-md text-muted">
        The page you are looking for may have moved or no longer exists.
      </p>
      <div className="mt-8">
        <ButtonLink to="/">Back to Home</ButtonLink>
      </div>
    </Container>
  );
}
