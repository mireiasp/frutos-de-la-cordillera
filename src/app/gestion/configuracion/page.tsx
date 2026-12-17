import { Datos } from '@/components/configuracion/datos';
import { contenedor } from '@/components/kit';

export default function Page() {
  return (
    <div className={`${contenedor} py-10`}>
      <Datos />
    </div>
  );
}
