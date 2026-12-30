import { RssI18nKey } from '@rssbr/i18n-translate';

export interface CatalogProduct {
  readonly id: string;
  readonly name: string;
  readonly category: string;
  readonly priceBrl: number;
  readonly priceUsd: number;
  readonly summary: string;
  readonly specs: readonly string[];
}

export interface ProductTranslationKeys {
  readonly name: RssI18nKey;
  readonly category: RssI18nKey;
  readonly summary: RssI18nKey;
  readonly specs: readonly RssI18nKey[];
}

export const CATALOG_PRODUCTS: readonly CatalogProduct[] = [
  {
    id: '1',
    name: 'Notebook Dev Pro 16',
    category: 'Computadores',
    priceBrl: 8499.9,
    priceUsd: 1699.9,
    summary:
      'Item fictício de catálogo usado para demonstrar path params (:id), query params (?currency) e resolvers.',
    specs: ['32 GB RAM', 'SSD NVMe 1 TB', 'Tela 16 pol. QHD', 'Teclado Retroiluminado'],
  },
  {
    id: '2',
    name: 'Monitor Ultrawide 34 QHD',
    category: 'Monitores',
    priceBrl: 2899.0,
    priceUsd: 579.0,
    summary:
      'Item fictício de catálogo usado para demonstrar atualização reativa sem recriar o componente.',
    specs: ['3440 × 1440 px', '144 Hz IPS', 'USB-C 90 W', 'Suporte Ergonômico'],
  },
  {
    id: '3',
    name: 'Teclado Mecânico Low-Profile',
    category: 'Periféricos',
    priceBrl: 649.5,
    priceUsd: 129.9,
    summary:
      'Item fictício de catálogo usado para testar herança de parâmetros na rota filha /details.',
    specs: ['Switches Táteis', 'Layout ABNT2', 'Bluetooth + USB-C', 'Chassi em Alumínio'],
  },
];
