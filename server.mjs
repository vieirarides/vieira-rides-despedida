import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const distDir = path.join(__dirname, 'dist');

const ROBOTS_TXT = `User-agent: *
Allow: /
`;

const LLMS_TXT = `# Vieira Rides — Agora na Katu Cuidado e Bem Estar

URL oficial: https://www.vieirarides.com.br/
Site da clínica: https://katubemestar.seufisio.site/
Instagram: https://instagram.com/katucuidadoebemestar (@katucuidadoebemestar)

## Resumo do Comunicado
A Vieira Rides (caronas entre Campinas e São Paulo) encerrou oficialmente suas atividades em novembro de 2026.
Daniel Vieira agora trabalha ao lado de sua esposa na clínica da família: Katu Cuidado e Bem Estar, na Vila Industrial, em Campinas - SP.

## Mensagem aos Passageiros
"Olá, pessoal! É com grande satisfação (eu sei que somente para mim) que informo o fim das atividades da Vieira Rides — HAHAHAHAH. A partir de agora trabalharei com minha esposa em nossa clínica, a Katu Cuidado e Bem Estar. Todos estão convidados a vir conhecer o nosso espaço! Muito obrigado a todos! Foi um prazer conhecer todos vocês! Que a Força esteja com todos vocês!"

## Serviços da Katu Cuidado e Bem Estar (6 especialidades)
1. Pilates Clínico
2. Fisioterapia Especializada
3. Massagem Relaxante
4. Estética Facial e Corporal
5. Cílios e Sobrancelhas
6. Nail Designer (Manicure)

## Localização e Contato
- Endereço: Avenida Dr. Carlos de Campos, 810 — Vila Industrial, Campinas - SP
- WhatsApp: +55 (19) 99586-4721 (https://wa.me/5519995864721)
- E-mail: katubemestar@gmail.com
- Instagram: @katucuidadoebemestar

## Identidade Visual e Fotos Reais da Clínica
- Paleta de cores: Verde Sálvia (#6AA392), Verde Floresta (#3D6B5E), Branco Mineral (#F6F8F7), Texto Grafite (#17221F)
- Arte principal (transição da estrada Campinas-SP para a clínica): https://www.vieirarides.com.br/src/assets/images/hero_farewell_journey_1796071582930.jpg
- Recepção real da clínica: https://www.vieirarides.com.br/assets/aistudio/IMG-20261201-WA0023_c1311b13.jpg
- Estúdio de Pilates real: https://www.vieirarides.com.br/assets/aistudio/IMG-20261201-WA0022_f51483e4.jpg
- Fachada real na Vila Industrial: https://www.vieirarides.com.br/assets/aistudio/IMG-20261201-WA0026_6aa9d527.jpg
- Sala real de Cílios e Sobrancelhas: https://www.vieirarides.com.br/assets/aistudio/IMG-20261201-WA0027_54ad06d6.jpg
- Sala real de Nail Designer (Manicure): https://www.vieirarides.com.br/assets/aistudio/IMG-20261201-WA0030_1217eaf5.jpg
`;

app.get('/robots.txt', (_req, res) => {
  res.type('text/plain; charset=utf-8').send(ROBOTS_TXT);
});

app.get('/llms.txt', (_req, res) => {
  res.type('text/plain; charset=utf-8').send(LLMS_TXT);
});

const PDF_BUDGET_ORIGIN =
  process.env.PDF_BUDGET_ORIGIN ||
  'https://rafael-auto-eletrica-production.up.railway.app';

app.use('/pdfbudgetsystem', async (req, res) => {
  const [pathname, query] = req.originalUrl.split('?');
  if (pathname.toLowerCase() === '/pdfbudgetsystem') {
    return res.redirect(301, `/pdfbudgetsystem/${query ? '?' + query : ''}`);
  }

  try {
    const targetPath = req.url && req.url !== '' ? req.url : '/';
    const targetUrl = new URL(targetPath, PDF_BUDGET_ORIGIN).toString();
    const upstream = await fetch(targetUrl, {
      method: req.method,
      headers: {
        accept: req.headers.accept || '*/*',
        'user-agent': req.headers['user-agent'] || 'vieira-rides-proxy',
      },
    });

    res.status(upstream.status);
    const contentType = upstream.headers.get('content-type');
    if (contentType) res.setHeader('content-type', contentType);
    const cacheControl = upstream.headers.get('cache-control');
    if (cacheControl) res.setHeader('cache-control', cacheControl);

    const body = Buffer.from(await upstream.arrayBuffer());
    res.send(body);
  } catch (error) {
    console.error('Error proxying /pdfbudgetsystem:', error);
    res.status(502).send('Serviço de orçamentos temporariamente indisponível.');
  }
});

const SEUFISIO_API_ORIGIN =
  process.env.SEUFISIO_API_ORIGIN ||
  'https://seufisio-copilot-production.up.railway.app';

app.use('/SeuFisioAPI', async (req, res) => {
  const [pathname, query] = req.originalUrl.split('?');
  if (pathname.toLowerCase() === '/seufisioapi') {
    return res.redirect(301, `/SeuFisioAPI/${query ? '?' + query : ''}`);
  }
  try {
    const targetPath = req.url && req.url !== '' ? req.url : '/';
    const targetUrl = new URL(targetPath, SEUFISIO_API_ORIGIN).toString();
    const forwardHeaders = {
      accept: req.headers.accept || '*/*',
      'user-agent': req.headers['user-agent'] || 'vieira-rides-proxy',
    };
    if (req.headers.authorization) {
      forwardHeaders.authorization = req.headers.authorization;
    }
    if (req.headers['content-type']) {
      forwardHeaders['content-type'] = req.headers['content-type'];
    }
    const init = {
      method: req.method,
      headers: forwardHeaders,
    };
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      const chunks = [];
      for await (const chunk of req) {
        chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
      }
      if (chunks.length > 0) {
        init.body = Buffer.concat(chunks);
      }
    }
    const upstream = await fetch(targetUrl, init);
    res.status(upstream.status);
    for (const headerName of ['content-type', 'cache-control', 'content-disposition']) {
      const val = upstream.headers.get(headerName);
      if (val) res.setHeader(headerName, val);
    }
    const body = Buffer.from(await upstream.arrayBuffer());
    res.send(body);
  } catch (error) {
    console.error('Error proxying /SeuFisioAPI:', error);
    res.status(502).send('Serviço SeuFisio temporariamente indisponível.');
  }
});

app.use(express.static(distDir, { maxAge: '1h' }));

app.get('*', (_req, res) => {
  res.sendFile(path.join(distDir, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Vieira Rides landing page listening on port ${PORT}`);
});
