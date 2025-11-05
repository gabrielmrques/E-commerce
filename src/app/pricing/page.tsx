import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check } from 'lucide-react';
import Link from 'next/link';

const plans = [
  {
    name: 'Básico',
    price: 'R$ 49',
    description: 'Ideal para lojas que estão começando.',
    features: ['Até 50 produtos', 'Suporte por email', 'Análise de vendas básica'],
    cta: 'Começar agora',
  },
  {
    name: 'Profissional',
    price: 'R$ 99',
    description: 'Para lojas em crescimento com mais necessidades.',
    features: ['Até 500 produtos', 'Suporte prioritário', 'Análise de vendas avançada', 'Ferramentas de marketing'],
    cta: 'Escolher Profissional',
    featured: true,
  },
  {
    name: 'Empresarial',
    price: 'R$ 299',
    description: 'Soluções completas para grandes operações.',
    features: ['Produtos ilimitados', 'Suporte 24/7 dedicado', 'API de acesso', 'Gerente de contas'],
    cta: 'Contatar Vendas',
  },
];

export default function PricingPage() {
  return (
    <div className="container mx-auto max-w-7xl px-4 py-16">
      <header className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Planos para Lojistas</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          Escolha o plano perfeito para sua loja e comece a vender hoje mesmo.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan) => (
          <Card key={plan.name} className={`flex flex-col ${plan.featured ? 'border-primary ring-2 ring-primary' : ''}`}>
            <CardHeader>
              <CardTitle>{plan.name}</CardTitle>
              <CardDescription>{plan.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <div className="mb-6">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className="text-muted-foreground">/mês</span>
              </div>
              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <Check className="h-5 w-5 text-primary" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button asChild className="w-full" variant={plan.featured ? 'default' : 'outline'}>
                <Link href={`/merchant/signup?plan=${plan.name}`}>{plan.cta}</Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
