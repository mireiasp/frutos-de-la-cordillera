import type { Metadata } from 'next';
import type { ReactNode } from 'react';

import { Puerta } from '@/components/datos-ui';
import { GestionMarco } from '@/components/gestion-marco';

export const metadata: Metadata = { title: 'Gestión' };

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <main>
      <Puerta>
        <GestionMarco>{children}</GestionMarco>
      </Puerta>
    </main>
  );
}
