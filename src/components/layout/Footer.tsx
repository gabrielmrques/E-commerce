import Link from 'next/link';
import { Store, Twitter, Instagram, Facebook } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="container mx-auto max-w-7xl px-4 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Store className="h-6 w-6" />
              <span className="font-bold text-lg">Vitrine Elegance</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Vitrine Elegance. Todos os direitos reservados.
            </p>
          </div>
          <div className="grid grid-cols-2 md:col-span-2 gap-8">
            <div>
              <h3 className="font-semibold mb-4">Loja</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/products" className="text-sm text-muted-foreground hover:text-foreground">
                    Produtos
                  </Link>
                </li>
                 <li>
                  <Link href="/about" className="text-sm text-muted-foreground hover:text-foreground">
                    Sobre Nós
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-sm text-muted-foreground hover:text-foreground">
                    Contato
                  </Link>
                </li>
              </ul>
            </div>
             <div>
              <h3 className="font-semibold mb-4">Legal</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
                    Termos de Serviço
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
                    Política de Privacidade
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="md:col-span-1">
             <h3 className="font-semibold mb-4">Siga-nos</h3>
             <div className="flex items-center space-x-4">
                <Link href="#" aria-label="Twitter">
                  <Twitter className="h-6 w-6 text-muted-foreground hover:text-foreground" />
                </Link>
                <Link href="#" aria-label="Instagram">
                  <Instagram className="h-6 w-6 text-muted-foreground hover:text-foreground" />
                </Link>
                <Link href="#" aria-label="Facebook">
                  <Facebook className="h-6 w-6 text-muted-foreground hover:text-foreground" />
                </Link>
             </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
