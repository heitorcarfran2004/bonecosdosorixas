// Conferência da LP Bonecos dos Orixás (copiada do conferir dos Gibis): imagens que faltam, ids duplicados,
// ids que os scripts procuram, planos dos botões, ícones sem desenho, lugares de imagem ainda provisórios (TROCAR-IMG) e marcações TROCAR.
//   node conferir.cjs            (index.html)
//   node conferir.cjs promo.html
const fs = require('fs');
process.chdir(__dirname);
const ARQ = process.argv[2] || 'index.html';
const h = fs.readFileSync(ARQ, 'utf8');
const semComentarios = h.replace(/<!--[\s\S]*?-->/g, '');

const refs = new Set();
for (const m of semComentarios.matchAll(/(?:src|srcset|href|imagesrcset|poster)="([^"]+)"/g))
  m[1].split(',').forEach(p => { const u = p.trim().split(' ')[0]; if (u.startsWith('img/') || u.startsWith('fonts/')) refs.add(u); });
for (const m of semComentarios.matchAll(/url\((fonts\/[^)]+)\)/g)) refs.add(m[1]);
const falta = [...refs].filter(r => !fs.existsSync(r));
console.log('arquivos referenciados (img/fonts):', refs.size, '| faltando:', falta.length ? falta : 'nenhum');

const ids = {};
for (const m of semComentarios.matchAll(/id="([^"]+)"/g)) ids[m[1]] = (ids[m[1]] || 0) + 1;
const dup = Object.entries(ids).filter(([, v]) => v > 1);
console.log('ids duplicados:', dup.length ? dup : 'nenhum');
const precisa = ARQ === 'index.html' ? ['moldes', 'oferta', 'bonus', 'hoje'] : ['vitrine'];
const sem = precisa.filter(i => !ids[i]);
console.log('ids que os scripts usam e sumiram:', sem.length ? sem : 'nenhum');

const usos = [...new Set([...semComentarios.matchAll(/href="#([id]-[a-z]+)"/g)].map(m => m[1]))];
const sym = [...semComentarios.matchAll(/symbol id="([id]-[a-z]+)"/g)].map(m => m[1]);
const semIco = usos.filter(u => !sym.includes(u));
console.log('ícones/desenhos sem symbol:', semIco.length ? semIco : 'nenhum');

if (ARQ === 'index.html') console.log('seção de depoimentos:', /id="depoimentos" hidden/.test(h) ? 'escondida (sem print real)' : 'visível');

// lugares de imagem que ainda são desenho provisório
const lugares = [...new Set([...semComentarios.matchAll(/data-trocar="(TROCAR-IMG-[a-z0-9-]+)"/g)].map(m => m[1]))];
console.log('\nimagens ainda provisórias (' + lugares.length + '):', lugares.length ? lugares.join(', ') : 'nenhuma');

console.log('\nAinda com TROCAR fora das imagens (não subir assim):');
semComentarios.split(/\r?\n/).forEach((l, i) => {
  if (/TROCAR/.test(l) && !/TROCAR-IMG/.test(l)) console.log('  linha ' + (i + 1) + ': ' + l.trim().slice(0, 110));
});

const preco = [...h.matchAll(/window\.(PRECO\w*)\s*=\s*'([^']+)'/g)].map(m => m[1] + '=' + m[2]).join('  ');
console.log('\npreço no topo:', preco || '(não achei)', '| marcações data-preco/de/saida/cheio:', (h.match(/data-(preco|preco-de|saida|cheio)\b/g) || []).length);
const fixos = semComentarios.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<span data-[a-z-]+>[^<]*<\/span>/g, '').match(/R\$\s?\d+(,\d{2})?/g) || [];
console.log('preços escritos à mão fora das variáveis:', fixos.length ? fixos : 'nenhum');
if (ARQ === 'index.html') { const planos = [...semComentarios.matchAll(/class="[^"]*ir-checkout[^"]*"[^>]*data-plano="([a-z]+)"|data-plano="([a-z]+)"[^>]*class="[^"]*ir-checkout/g)].map(m => m[1] || m[2]); console.log('botões de checkout por plano:', planos.join(', ')); }
if (ARQ === 'index.html') console.log('seletor do back redirect (pay.wiapy.com):', /a\[href\*="pay\.wiapy\.com"\]/.test(h) ? 'ok' : 'FALTA');
