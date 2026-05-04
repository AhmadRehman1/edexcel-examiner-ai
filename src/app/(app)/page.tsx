import MarkPage from '@/components/marking/MarkPage';

export default function Page({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  return <MarkPageWrapper searchParams={searchParams} />;
}

async function MarkPageWrapper({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const params = await searchParams;
  return <MarkPage seedId={params.q} />;
}
