import { Actividad } from '@/components/configuracion/actividad';
import { contenedor } from '@/components/kit';

export default function Page() {
  return (
    <div className={`${contenedor} py-10`}>
      <Actividad />
    </div>
  );
}
