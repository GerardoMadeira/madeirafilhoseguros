import type { APIRoute } from 'astro';
import { business, emailHref, phoneHref, solutions, whatsappUrl } from '../data/site';
import { getPublicSiteRoot } from '../lib/publicSiteUrl';

export const GET: APIRoute = ({ site }) => {
  const root = getPublicSiteRoot(site, import.meta.env.BASE_URL);
  const section = (id: string) => new URL(`#${id}`, root).href;
  const products = solutions.map((item) => `- ${item.name}: ${item.description}`).join('\n');
  const contactLines = [
    `- WhatsApp: [${business.phoneDisplay}](${whatsappUrl})`,
    `- Telefone: [${business.phoneDisplay}](${phoneHref})`,
    `- E-mail: [${business.email}](${emailHref})`,
  ].filter(Boolean);
  const contactDetails = contactLines.length
    ? contactLines.join('\n')
    : 'Telefone, e-mail e WhatsApp ainda não foram configurados para publicação.';
  const body = `# Madeira Filho Seguros

> Site institucional da Madeira Filho Seguros. A página dá destaque ao Seguro Auto e apresenta outras categorias de proteção sujeitas à disponibilidade e à análise de cada perfil.

## Apresentação

A corretora aproxima pessoas e empresas de soluções de proteção, com orientação e acompanhamento ao longo da escolha e da vigência da apólice. Este arquivo resume informações publicadas no site e não substitui a confirmação de condições com a corretora.

## Serviços apresentados no site

${products}

## Área de atuação

Atendimento em ${business.coverageLabel}. A corretora atende clientes em diferentes regiões do país. Não há endereço físico publicado no projeto.

## Contato

Consulte a [seção de contato](${section('contato')}). Atendimento: ${business.hours}.

${contactDetails}

## Links públicos

- [Página inicial](${root.href})
- [Seguros](${section('seguros')})
- [Diferenciais](${section('diferenciais')})
- [Contato](${section('contato')})
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
