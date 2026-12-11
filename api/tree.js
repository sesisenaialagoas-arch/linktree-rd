const fs = require('fs');
const path = require('path');

const DEFAULT_SHEETS_WEBHOOK_URL =
  'https://script.google.com/macros/s/AKfycbzPBtOLmcRe5kdpEUMDaaMe555re_XWxGDFPBRYELIVH1o4dPPdk0A1UC-UIXCAebKayQ/exec';

module.exports = async function handler(req, res) {
  // CORS aberto para permitir incorporação em qualquer domínio de LP do RD Station
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  const rawId = (req.query && req.query.id) ? String(req.query.id).trim() : '';
  const treeId = rawId.replace(/[^a-zA-Z0-9_-]/g, '');

  if (!treeId) {
    return res.status(400).json({ ok: false, error: 'Parâmetro ?id= obrigatório.' });
  }

  const sheetsUrl = process.env.SHEETS_WEBHOOK_URL || DEFAULT_SHEETS_WEBHOOK_URL;
  const masterKey = process.env.APP_MASTER_PASSWORD || '';

  let foundTree = null;
  let source = 'none';

  // 1. Busca o JSON atualizado na Planilha Google (usando a senha segura via variável de ambiente da Vercel)
  if (sheetsUrl && masterKey) {
    try {
      const sep = sheetsUrl.includes('?') ? '&' : '?';
      const targetUrl = `${sheetsUrl}${sep}action=trees&key=${encodeURIComponent(masterKey)}`;
      const response = await fetch(targetUrl, { redirect: 'follow' });
      const data = await response.json();

      if (data && data.ok && Array.isArray(data.trees)) {
        const match = data.trees.find((t) => String(t.id) === treeId);
        if (match && match.data) {
          foundTree = {
            treeId: match.id,
            treeName: match.name || match.data.treeName || match.id,
            brand: match.data.brand || {},
            socialBar: match.data.socialBar || null,
            design: match.data.design || {},
            links: Array.isArray(match.data.links) ? match.data.links : []
          };
          source = 'sheets';
        }
      }
    } catch (err) {
      console.error('Erro ao consultar Planilha Google:', err.message);
    }
  }

  // 2. Fallback para a pasta /trees/ do próprio repositório (caso a árvore exista lá ou a env var ainda não esteja configurada)
  if (!foundTree) {
    try {
      const localPath = path.join(process.cwd(), 'trees', `${treeId}.json`);
      if (fs.existsSync(localPath)) {
        const raw = fs.readFileSync(localPath, 'utf8');
        const parsed = JSON.parse(raw);
        foundTree = {
          treeId: parsed.treeId || treeId,
          treeName: parsed.treeName || treeId,
          brand: parsed.brand || {},
          socialBar: parsed.socialBar || null,
          design: parsed.design || {},
          links: Array.isArray(parsed.links) ? parsed.links : []
        };
        source = 'repo';
      }
    } catch (err) {
      console.error('Erro ao ler fallback local /trees/:', err.message);
    }
  }

  if (!foundTree) {
    res.setHeader('Cache-Control', 'no-store');
    return res.status(404).json({
      ok: false,
      error: `Árvore "${treeId}" não encontrada. Salve-a na Planilha Google e verifique a variável APP_MASTER_PASSWORD na Vercel.`
    });
  }

  // Cache CDN da Vercel: entrega ultrarrápida (~50ms) e revalida com a Planilha a cada 60s
  res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300');
  return res.status(200).json({
    ok: true,
    source,
    webhookUrl: sheetsUrl,
    tree: foundTree
  });
};
