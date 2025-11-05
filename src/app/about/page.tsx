import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function AboutPage() {
  const aboutImage = PlaceHolderImages.find(img => img.id === 'about-us-banner');

  return (
    <div className="bg-background">
      <div className="container mx-auto max-w-7xl px-4 py-16">
        <header className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Sobre a Vitrine Elegance</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
            Conectando você ao melhor do design, qualidade e inovação.
          </p>
        </header>

        {aboutImage && (
            <div className="relative h-64 md:h-96 w-full rounded-lg overflow-hidden mb-16">
                <Image
                    src={aboutImage.imageUrl}
                    alt={aboutImage.description}
                    fill
                    className="object-cover"
                    data-ai-hint={aboutImage.imageHint}
                />
            </div>
        )}

        <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
                <h2 className="text-3xl font-bold mb-4">Nossa Missão</h2>
                <p className="text-muted-foreground leading-relaxed">
                    Na Vitrine Elegance, nossa missão é simples: oferecer uma curadoria impecável de produtos que combinam estética moderna, funcionalidade e qualidade excepcional. Acreditamos que os objetos que nos cercam devem inspirar e facilitar o dia a dia. Por isso, selecionamos cada item com o máximo cuidado, garantindo que ele não apenas atenda, mas supere suas expectativas.
                </p>
            </div>
             <div>
                <h2 className="text-3xl font-bold mb-4">Nossa Visão</h2>
                <p className="text-muted-foreground leading-relaxed">
                    Queremos ser a sua primeira escolha quando se trata de encontrar produtos com design diferenciado e durabilidade. Buscamos constantemente por novidades e tendências globais para trazer até você o que há de mais inovador no mercado, tornando a Vitrine Elegance uma referência em estilo e bom gosto.
                </p>
            </div>
        </div>

        <div className="mt-20 text-center">
            <h2 className="text-3xl font-bold mb-8">Nossos Valores</h2>
            <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-8">
                <div className="p-6 bg-card rounded-lg shadow-sm">
                    <h3 className="text-xl font-semibold mb-2">Qualidade</h3>
                    <p className="text-muted-foreground">Compromisso com a excelência em cada produto que oferecemos.</p>
                </div>
                <div className="p-6 bg-card rounded-lg shadow-sm">
                    <h3 className="text-xl font-semibold mb-2">Design</h3>
                    <p className="text-muted-foreground">Paixão pela estética que inspira e eleva o cotidiano.</p>
                </div>
                <div className="p-6 bg-card rounded-lg shadow-sm">
                    <h3 className="text-xl font-semibold mb-2">Confiança</h3>
                    <p className="text-muted-foreground">Transparência e respeito em cada interação com nossos clientes.</p>
                </div>
            </div>
        </div>

      </div>
    </div>
  );
}
