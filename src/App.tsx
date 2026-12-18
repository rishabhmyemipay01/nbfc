import { Suspense } from 'react';
import AppRoutes from './routes/AppRoutes';

export default function App() {
  return (
    <Suspense
      fallback={
        <p role="status" className="p-8 text-navy">
          Loading policy…
        </p>
      }
    >
      <AppRoutes />
    </Suspense>
  );
}
