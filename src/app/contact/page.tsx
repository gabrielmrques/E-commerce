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
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Mail, Phone, MapPin } from 'lucide-react';

const formSchema = z.object({
  name: z.string().min(2, {
    message: 'O nome deve ter pelo menos 2 caracteres.',
  }),
  email: z.string().email({
    message: 'Por favor, insira um email válido.',
  }),
  message: z.string().min(10, {
    message: 'A mensagem deve ter pelo menos 10 caracteres.',
  }),
});

export default function ContactPage() {
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      message: '',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: 'Mensagem enviada!',
      description: 'Obrigado por entrar em contato. Responderemos em breve.',
    });
    form.reset();
  }

  return (
    <div className="container mx-auto max-w-7xl px-4 py-16">
      <header className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Fale Conosco</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          Tem alguma dúvida ou sugestão? Adoraríamos ouvir você.
        </p>
      </header>
      
      <div className="grid md:grid-cols-2 gap-16">
        <div className="space-y-8">
            <h2 className="text-2xl font-bold">Informações de Contato</h2>
            <div className="space-y-4 text-muted-foreground">
                <div className="flex items-start gap-4">
                    <Mail className="h-5 w-5 mt-1 text-primary"/>
                    <span>contato@vitrineelegance.com</span>
                </div>
                 <div className="flex items-start gap-4">
                    <Phone className="h-5 w-5 mt-1 text-primary"/>
                    <span>(11) 98765-4321</span>
                </div>
                 <div className="flex items-start gap-4">
                    <MapPin className="h-5 w-5 mt-1 text-primary"/>
                    <span>Rua Fictícia, 123 - São Paulo, SP</span>
                </div>
            </div>
        </div>

        <Card>
            <CardHeader>
                <CardTitle>Envie uma mensagem</CardTitle>
            </CardHeader>
            <CardContent>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Nome</FormLabel>
                        <FormControl>
                        <Input placeholder="Seu nome" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                        <Input placeholder="seu@email.com" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Mensagem</FormLabel>
                        <FormControl>
                        <Textarea
                            placeholder="Escreva sua mensagem aqui..."
                            className="min-h-[120px]"
                            {...field}
                        />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <Button type="submit" className="w-full">Enviar Mensagem</Button>
                </form>
            </Form>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
