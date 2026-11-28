import { getSession } from '@/lib/auth';
import NavbarShell from './NavbarShell';

// Componente de servidor: lee la sesión y se la pasa a la barra (cliente)
export default async function Navbar() {
  const user = await getSession();
  return <NavbarShell user={user} />;
}
