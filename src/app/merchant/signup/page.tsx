'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Textarea } from '@/components/ui/textarea';

const formSchema = z.object({
  storeName: z.string().min(3, 'O nome da loja deve ter pelo menos 3 caracteres.'),
  ownerName: z.string().min(2, 'O nome do responsável deve ter pelo menos 2 caracteres.'),
  email: z.string().email('Por favor, insira um email válido.'),
  password: z.string().min(6, 'A senha deve ter pelo menos 6 caracteres.'),
  storeDescription: z.string().optional(),
});

export default function MerchantSignupPage() {
  const { toast } = useToast();
  const router = useRouter();
  const searchParams = useSearchParams();
  const plan = searchParams.get('plan') || 'Básico';

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      storeName: '',
      ownerName: '',
      email: '',
      password: '',
      storeDescription: '',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log('Dados de cadastro de lojista:', { ...values, plan });
    toast({
      title: 'Cadastro de loja realizado com sucesso!',
      description: `Seu pedido no plano ${plan} foi enviado para análise.`,
    });
    router.push('/auth/login');
  }

  return (
    <div className="container mx-auto flex min-h-[80vh] items-center justify-center px-4 py-16">
      <Card className="w-full max-w-lg">
        <CardHeader className="text-center">
          <CardTitle>Cadastro de Lojista</CardTitle>
          <CardDescription>Você está se cadastrando no plano <span className="font-bold text-primary">{plan}</span>.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField control={form.control} name="storeName" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nome da Loja</FormLabel>
                    <FormControl>
                      <Input placeholder="O nome da sua loja" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField control={form.control} name="ownerName" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Seu Nome Completo</FormLabel>
                    <FormControl>
                      <Input placeholder="Nome do responsável" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField control={form.control} name="email" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email de Contato</FormLabel>
                    <FormControl>
                      <Input type="email" placeholder="seu@email.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField control={form.control} name="password" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Senha de Acesso</FormLabel>
                    <FormControl>
                      <Input type="password" placeholder="Crie uma senha segura" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField control={form.control} name="storeDescription" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Descrição da Loja (Opcional)</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Fale um pouco sobre sua loja" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full">Cadastrar Loja</Button>
            </form>
          </Form>
          <div className="mt-6 text-center text-sm">
            <p>
              Já tem uma conta?{' '}
              <Link href="/auth/login" className="font-medium text-primary hover:underline">
                Faça login
              </Link>
            </p>
             <p className="mt-2">
              Não é um lojista?{' '}
              <Link href="/auth/signup" className="font-medium text-primary hover:underline">
                Crie uma conta de cliente
              </Link>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
