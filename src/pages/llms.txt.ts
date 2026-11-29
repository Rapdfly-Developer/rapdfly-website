/* /llms.txt: a plain summary of Rapdfly for AI assistants and answer engines
   (llmstxt.org). Built from the same data as the pages, so it stays in step. */
import type { APIRoute } from 'astro';
import { site, contact, clients } from '../data/site';
import { practices } from '../data/services';
import { products } from '../data/products';
import { faq } from '../data/seo';

export const GET: APIRoute = () => {
  const u = site.url;
  const byCountry = [...new Set(clients.map(c => c.country))]
    .map(country => `- ${country}: ${clients.filter(c => c.country === country).map(c => `${c.name} (${c.makes.toLowerCase()})`).join(', ')}`);
  const body = `# ${site.name}

> ${site.legal} is an ISO 9001:2015 and ISO/IEC 27001:2022 certified technology company in HSR Layout, Bangalore, India, with an office in Frankfurt am Main, Germany, founded in ${site.founded}. It implements and supports enterprise systems, builds AI, IoT and automation, runs cloud on AWS and IBM Cloud, and makes products of its own. Clients include manufacturers in Germany, the United States and Sweden.

## Contact
- Email: ${contact.email}
- Phone: ${contact.phone} (${contact.hours})
- Address (India): ${contact.address}
- Address (Germany): ${contact.deAddress}
- LinkedIn: ${contact.linkedin}

## Services
${practices.map(p => `### ${p.name}\n${p.services.map(s => `- ${s.name}: ${s.description}`).join('\n')}`).join('\n\n')}

## Products
${products.map(p => `- [${p.name}](${u}/demo/${p.slug}): ${p.description}`).join('\n')}

## Clients
${byCountry.join('\n')}

## Certifications
- ISO 9001:2015, Quality Management System. Assessed by QRO, certified November 2026, valid until November 2029.
- ISO/IEC 27001:2022, Information Security Management System. Assessed by QRO, certified November 2026, valid until November 2029.

## Frequently asked questions
${faq.map(f => `### ${f.q}\n${f.a}`).join('\n\n')}

## Pages
- [Home](${u}/): products, services, how we work, clients, certifications, contact
- [About](${u}/about): story, founders, values
- [Careers](${u}/careers): roles and how to apply
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
