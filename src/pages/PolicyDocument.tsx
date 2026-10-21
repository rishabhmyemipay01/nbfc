import PolicyLayout from '@/components/sections/PolicyLayout';
import { usePageMeta } from '@/hooks/usePageMeta';
import { policies } from '@/data/policies';
import { policySections } from '@/data/policySections';
import NotFound from './NotFound';

interface PolicyDocumentProps {
  slug: string;
}

export default function PolicyDocument({ slug }: PolicyDocumentProps) {
  const policy = policies.find((p) => p.slug === slug);
  usePageMeta(policy?.title ?? 'Page not found', policy?.description ?? 'Page not found');
  if (!policy) return <NotFound />;
  return <PolicyLayout policy={policy} sections={policySections[slug] ?? []} />;
}
