import { Suspense } from 'react';

import { Registros } from '@/components/registros/registros';

export default function Page() {
  return (
    <Suspense fallback={null}>
      <Registros />
    </Suspense>
  );
}
