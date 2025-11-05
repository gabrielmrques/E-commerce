'use client';

import Image from 'next/image';
import { useCart } from '@/contexts/CartContext';
import type { CartItem as CartItemType } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Minus, Plus, Trash2 } from 'lucide-react';

interface CartItemProps {
  item: CartItemType;
}

export function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeFromCart } = useCart();

  const handleQuantityChange = (newQuantity: number) => {
    updateQuantity(item.product.id, newQuantity);
  };

  return (
    <div className="flex items-start gap-4">
      <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-md border">
        <Image
          src={item.product.image}
          alt={item.product.name}
          fill
          className="object-cover"
          data-ai-hint={item.product.imageHint}
        />
      </div>
      <div className="flex flex-1 flex-col justify-between self-stretch">
        <div>
          <h3 className="font-medium">{item.product.name}</h3>
          <p className="text-sm text-muted-foreground">
            {item.product.price.toLocaleString('pt-BR', {
              style: 'currency',
              currency: 'BRL',
            })}
          </p>
        </div>
        <div className="flex items-center justify-between">
            <div className="flex items-center">
                <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => handleQuantityChange(item.quantity - 1)}>
                    <Minus className="h-4 w-4" />
                </Button>
                <Input
                    type="number"
                    value={item.quantity}
                    onChange={(e) => handleQuantityChange(parseInt(e.target.value, 10) || 1)}
                    className="h-8 w-14 text-center border-x-0 rounded-none focus-visible:ring-0"
                    readOnly
                />
                <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => handleQuantityChange(item.quantity + 1)}>
                    <Plus className="h-4 w-4" />
                </Button>
            </div>
            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive" onClick={() => removeFromCart(item.product.id)}>
                <Trash2 className="h-4 w-4" />
            </Button>
        </div>
      </div>
    </div>
  );
}
