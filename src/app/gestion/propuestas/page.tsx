import { Propuestas } from '@/components/configuracion/propuestas';
import { contenedor } from '@/components/kit';

export default function Page() {
  return (
    <div className={`${contenedor} py-10`}>
      <Propuestas />
    </div>
  );
}
