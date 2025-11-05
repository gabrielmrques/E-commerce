'use client';

import { useCart } from '@/contexts/CartContext';
import { CheckoutForm } from './CheckoutForm';
import { ScrollArea } from '@/components/ui/scroll-area';
import Image from 'next/image';

export default function CheckoutPage() {
    const { cartItems, cartTotal } = useCart();

    if (cartItems.length === 0) {
        return (
            <div className="container mx-auto text-center py-20">
                <h1 className="text-2xl font-semibold">Seu carrinho está vazio</h1>
                <p className="text-muted-foreground mt-2">Adicione itens para finalizar a compra.</p>
            </div>
        )
    }

    return (
        <div className="container mx-auto px-4 py-16">
            <div className="grid lg:grid-cols-2 gap-16">
                <div>
                    <h1 className="text-3xl font-bold mb-8">Finalizar Compra</h1>
                    <CheckoutForm />
                </div>
                <div className="bg-secondary rounded-lg p-8">
                    <h2 className="text-2xl font-bold mb-6">Resumo do Pedido</h2>
                    <ScrollArea className="h-[300px] pr-4 mb-6">
                        <div className="space-y-4">
                        {cartItems.map(item => (
                            <div key={item.product.id} className="flex items-center gap-4">
                                <div className="relative h-16 w-16 rounded-md overflow-hidden border">
                                    <Image src={item.product.image} alt={item.product.name} fill className="object-cover" data-ai-hint={item.product.imageHint} />
                                    <span className="absolute -right-2 -top-2 bg-primary text-primary-foreground text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center">{item.quantity}</span>
                                </div>
                                <div className="flex-grow">
                                    <p className="font-medium">{item.product.name}</p>
                                </div>
                                <p className="font-semibold">
                                {(item.product.price * item.quantity).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                                </p>
                            </div>
                        ))}
                        </div>
                    </ScrollArea>
                    <div className="border-t pt-6 space-y-4">
                        <div className="flex justify-between">
                            <span>Subtotal</span>
                            <span>{cartTotal.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
                        </div>
                        <div className="flex justify-between">
                            <span>Frete</span>
                            <span>Grátis</span>
                        </div>
                        <div className="flex justify-between text-lg font-bold border-t pt-4 mt-4">
                            <span>Total</span>
                            <span>{cartTotal.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
