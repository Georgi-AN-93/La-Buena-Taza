export default function Footer() {
  return (
    <footer className="bg-amber-50 shadow-md">
      <div className="max-w-5xl mx-auto py-4 px-4 flex flex-col md:flex-row items-center justify-between text-amber-900">
        <p className="text-sm">&copy; {new Date().getFullYear()} La Buena Taza. Todos los derechos reservados.</p>
        <div className="flex gap-4 mt-2 md:mt-0">
          <a href="#" className="text-sm hover:text-amber-950 transition-colors">Aviso legal</a>
          <a href="#" className="text-sm hover:text-amber-950 transition-colors">Política de privacidad</a>
          <a href="#" className="text-sm hover:text-amber-950 transition-colors">Contacto</a>
        </div>
      </div>
    </footer>
  );
}
