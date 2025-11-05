import { notFound } from 'next/navigation';
import Image from 'next/image';
import { products } from '@/data/products';
import { AddToCartButton } from './AddToCartButton';
import { Badge } from '@/components/ui/badge';

type ProductPageProps = {
  params: {
    id: string;
  };
};

export async function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = products.find((p) => p.id === params.id);

  if (!product) {
    notFound();
  }

  return (
    <div className="container mx-auto max-w-7xl px-4 py-16">
      <div className="grid md:grid-cols-2 gap-12 items-start">
        <div className="relative aspect-square rounded-lg overflow-hidden bg-card border">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
            data-ai-hint={product.imageHint}
          />
        </div>
        <div className="flex flex-col gap-6">
          <div>
            <Badge variant="secondary">{product.category}</Badge>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight mt-2">{product.name}</h1>
          </div>
          <p className="text-3xl font-semibold">
            {product.price.toLocaleString('pt-BR', {
              style: 'currency',
              currency: 'BRL',
            })}
          </p>
          <div>
            <h2 className="text-xl font-semibold mb-2">Descrição</h2>
            <p className="text-muted-foreground leading-relaxed">{product.description}</p>
          </div>
          <div className="mt-4">
            <AddToCartButton product={product} />
          </div>
        </div>
      </div>
    </div>
  );
}
