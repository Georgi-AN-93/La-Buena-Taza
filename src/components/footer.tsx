import Link from 'next/link';
import { FiFileText, FiShield } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="bg-amber-50 shadow-md">
      <div className="max-w-5xl mx-auto py-6 px-4 flex flex-col md:flex-row items-center justify-center md:justify-between text-amber-900 text-center md:text-left">
        <p className="text-sm mb-2 md:mb-0">
          &copy; {new Date().getFullYear()} La Buena Taza. Todos los derechos reservados.
        </p>
        <div className="flex gap-4">
          <Link href="https://es.wikipedia.org/wiki/Aviso_legal" className="flex items-center gap-1 text-sm hover:text-amber-950 transition-colors">
            <FiFileText />
            Aviso legal
          </Link>
          <Link href="https://es.wikipedia.org/wiki/Pol%C3%ADtica_de_privacidad" className="flex items-center gap-1 text-sm hover:text-amber-950 transition-colors">
            <FiShield />
            Política de privacidad
          </Link>
        </div>
      </div>
    </footer>
  );
}

