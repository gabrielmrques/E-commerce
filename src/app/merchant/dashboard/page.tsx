import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { PlusCircle, ShoppingBag, User, BarChart2 } from 'lucide-react';

export default function MerchantDashboardPage() {
    return (
        <div className="container mx-auto px-4 py-16">
            <header className="mb-12">
                <h1 className="text-4xl font-bold tracking-tight">Painel do Lojista</h1>
                <p className="text-lg text-muted-foreground mt-2">Gerencie sua loja, produtos e vendas.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><ShoppingBag className="h-6 w-6"/> Produtos</CardTitle>
                        <CardDescription>Total de produtos cadastrados: 12</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p>Gerencie o catálogo da sua loja.</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><BarChart2 className="h-6 w-6"/> Vendas</CardTitle>
                        <CardDescription>Vendas no último mês: 42</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p>Acompanhe o desempenho de suas vendas.</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><User className="h-6 w-6"/> Perfil da Loja</CardTitle>
                        <CardDescription>Edite as informações da sua loja.</CardDescription>
                    </CardHeader>
                     <CardContent>
                        <p>Mantenha seus dados atualizados.</p>
                    </CardContent>
                </Card>
            </div>

            <div>
                <h2 className="text-2xl font-bold mb-6">Ações Rápidas</h2>
                <div className="flex flex-wrap gap-4">
                    <Button asChild>
                        <Link href="/merchant/products/new">
                            <PlusCircle className="mr-2 h-5 w-5" />
                            Adicionar Novo Produto
                        </Link>
                    </Button>
                    <Button variant="outline">
                        Ver Relatório de Vendas
                    </Button>
                     <Button variant="outline">
                        Editar Perfil da Loja
                    </Button>
                </div>
            </div>
        </div>
    );
}
