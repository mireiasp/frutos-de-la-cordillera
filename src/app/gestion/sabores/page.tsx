import { Sabores } from '@/components/configuracion/sabores';
import { contenedor } from '@/components/kit';

export default function Page() {
  return (
    <div className={`${contenedor} py-10`}>
      <Sabores />
    </div>
  );
}
