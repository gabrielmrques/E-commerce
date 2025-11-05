import Image from 'next/image';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { products } from '@/data/products';
import { ProductCard } from '@/components/products/ProductCard';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const featuredProducts = products.slice(0, 4);
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-banner');

  return (
    <div className="flex flex-col">
      <section className="relative w-full h-[50vh] md:h-[70vh] flex items-center justify-center text-center bg-secondary">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            data-ai-hint={heroImage.imageHint}
            priority
          />
        )}
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 p-4 text-white max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-shadow-lg">
            Estilo e Elegância para Você
          </h1>
          <p className="mt-4 text-lg md:text-xl max-w-xl mx-auto">
            Descubra nossa coleção exclusiva de produtos selecionados.
          </p>
          <Button asChild size="lg" className="mt-8 bg-primary text-primary-foreground hover:bg-primary/90">
            <Link href="/products">Compre agora</Link>
          </Button>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold tracking-tight text-center mb-12">
            Produtos em Destaque
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild variant="outline">
              <Link href="/products">Ver todos os produtos</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
