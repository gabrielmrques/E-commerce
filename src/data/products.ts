import { Product } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const findImage = (id: string) => {
  const image = PlaceHolderImages.find(img => img.id === id);
  return {
    url: image?.imageUrl || '',
    hint: image?.imageHint || '',
  };
};

export const products: Product[] = [
  {
    id: '1',
    name: 'Cadeira Ergonômica',
    price: 799.9,
    description: 'Design moderno e ergonômico para máximo conforto durante longas horas de trabalho. Materiais de alta qualidade e ajuste personalizável.',
    image: findImage('modern-chair').url,
    imageHint: findImage('modern-chair').hint,
    category: 'Móveis',
  },
  {
    id: '2',
    name: 'Fone de Ouvido Sem Fio',
    price: 349.9,
    description: 'Som de alta fidelidade com cancelamento de ruído ativo. Bateria de longa duração e design leve para uso diário.',
    image: findImage('wireless-headphones').url,
    imageHint: findImage('wireless-headphones').hint,
    category: 'Eletrônicos',
  },
  {
    id: '3',
    name: 'Vaso de Cerâmica',
    price: 89.9,
    description: 'Vaso de cerâmica minimalista, perfeito para decorar qualquer ambiente com um toque de elegância e simplicidade.',
    image: findImage('ceramic-vase').url,
    imageHint: findImage('ceramic-vase').hint,
    category: 'Decoração',
  },
  {
    id: '4',
    name: 'Smartwatch Esportivo',
    price: 1299.0,
    description: 'Monitore suas atividades físicas com estilo. GPS integrado, monitoramento cardíaco e compatibilidade com iOS e Android.',
    image: findImage('smart-watch').url,
    imageHint: findImage('smart-watch').hint,
    category: 'Eletrônicos',
  },
  {
    id: '5',
    name: 'Camiseta de Algodão Pima',
    price: 129.9,
    description: 'Feita com o mais puro algodão Pima peruano, esta camiseta oferece um toque macio e durabilidade superior.',
    image: findImage('cotton-tshirt').url,
    imageHint: findImage('cotton-tshirt').hint,
    category: 'Vestuário',
  },
  {
    id: '6',
    name: 'Mochila de Couro',
    price: 499.5,
    description: 'Mochila elegante e funcional feita de couro legítimo. Compartimento para notebook e múltiplos bolsos para organização.',
    image: findImage('leather-backpack').url,
    imageHint: findImage('leather-backpack').hint,
    category: 'Acessórios',
  },
  {
    id: '7',
    name: 'Luminária de Mesa LED',
    price: 249.0,
    description: 'Ilumine seu espaço de trabalho com esta luminária de mesa LED de design moderno, com controle de brilho e temperatura de cor.',
    image: findImage('table-lamp').url,
    imageHint: findImage('table-lamp').hint,
    category: 'Móveis',
  },
  {
    id: '8',
    name: 'Tênis de Corrida',
    price: 599.9,
    description: 'Leveza e amortecimento para sua corrida diária. Tecnologia de ponta para máximo desempenho e conforto.',
    image: findImage('running-shoes').url,
    imageHint: findImage('running-shoes').hint,
    category: 'Vestuário',
  },
];
