import React, { useEffect } from 'react';
import { Product } from '../types';

interface SeoHeadProps {
  title?: string;
  description?: string;
  product?: Product | null;
  pageType?: 'home' | 'catalog' | 'detail' | 'brand' | 'guide' | 'calc';
  brandName?: string;
}

export const SeoHead: React.FC<SeoHeadProps> = ({
  title = 'GouveClima | Ar Condicionado e Soluções em Climatização',
  description = 'GouveClima | Soluções em climatização. Consulte preços de aparelhos de ar-condicionado das principais marcas. Atendimento em Brasília, DF e região Centro-Oeste.',
  product,
  pageType = 'home',
  brandName,
}) => {
  useEffect(() => {
    let dynamicTitle = title;
    if (pageType === 'detail' && product) {
      dynamicTitle = `${product.name} | GouveClima`;
    } else if (pageType === 'brand' && brandName) {
      dynamicTitle = `Ar-Condicionado ${brandName} | Catálogo GouveClima`;
    } else if (pageType === 'guide') {
      dynamicTitle = 'Guia de Compra de Ar-Condicionado | GouveClima';
    } else if (pageType === 'calc') {
      dynamicTitle = 'Calculadora de BTUs para Ar-Condicionado | GouveClima';
    }

    document.title = dynamicTitle;

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', product ? product.description : description);
  }, [title, description, product, pageType, brandName]);

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'HVACBusiness',
    'name': 'GouveClima',
    'alternateName': 'GouveClima | Ar-Condicionado e Soluções em Climatização',
    'url': 'https://gildene-droid.github.io/gouveclima-solucoesemclimatizacao/',
    'address': {
      '@type': 'PostalAddress',
      'addressLocality': 'Brasília',
      'addressRegion': 'DF',
      'addressCountry': 'BR'
    },
    'sameAs': [
      'https://wa.me/message/MIJAF4C4WX2EN1'
    ]
  };

  const productSchema = product
    ? {
        '@context': 'https://schema.org/',
        '@type': 'Product',
        'name': product.name,
        'image': [product.image],
        'description': product.description,
        'sku': product.id,
        'brand': {
          '@type': 'Brand',
          'name': product.brand
        },
        'offers': {
          '@type': 'Offer',
          'priceCurrency': 'BRL',
          'price': product.price,
          'itemCondition': 'https://schema.org/NewCondition',
          'availability': 'https://schema.org/InStock',
          'seller': {
            '@type': 'Organization',
            'name': 'GouveClima'
          }
        },
        'aggregateRating': {
          '@type': 'AggregateRating',
          'ratingValue': product.rating,
          'reviewCount': product.reviewsCount
        }
      }
    : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: stringifyClean(organizationSchema) }}
      />
      {productSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: stringifyClean(productSchema) }}
        />
      )}
    </>
  );
};

function stringifyClean(obj: any) {
  return JSON.stringify(obj, null, 2);
}

export default SeoHead;
