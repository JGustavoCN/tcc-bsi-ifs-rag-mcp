#!/usr/bin/env node
/**
 * preview_page.js - Utilitário de Pré-Visualização Rápida de Páginas do PDF para IA e Desenvolvedores.
 *
 * Utiliza o pdftoppm nativo do LaTeX/MiKTeX para converter páginas específicas do PDF
 * em imagens PNG de alta resolução em cache/previews/, permitindo que agentes de IA
 * e usuários inspecionem visualmente diagramas, tabelas e quebras de página via 'view_file'.
 *
 * Uso:
 *   node scripts/preview_page.js 40 47 68
 *   node scripts/preview_page.js --floats
 *   node scripts/preview_page.js --range 40-45
 *   node scripts/preview_page.js --help
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const LayoutInspector = require('./lib/layout_inspector');

const rootDir = path.resolve(__dirname, '..');
const srcDir = path.join(rootDir, 'src');
const buildDir = path.join(srcDir, 'build');
const pdfPath = path.join(buildDir, 'main.pdf');
const previewDir = path.join(rootDir, 'cache', 'previews');

// Cores ANSI
const isColor = process.stdout.isTTY && !process.env.NO_COLOR;
const GREEN = isColor ? '\x1b[32m' : '';
const YELLOW = isColor ? '\x1b[33m' : '';
const BLUE = isColor ? '\x1b[34m' : '';
const CYAN = isColor ? '\x1b[36m' : '';
const BOLD = isColor ? '\x1b[1m' : '';
const RESET = isColor ? '\x1b[0m' : '';

function findPdftoppm() {
  try {
    const res = execSync('where pdftoppm.exe', { encoding: 'utf-8', stdio: ['pipe', 'pipe', 'ignore'] });
    const lines = res.split(/\r?\n/).filter(l => l.trim().length > 0);
    if (lines.length > 0) return lines[0].trim();
  } catch (e) {}

  // Fallbacks conhecidos no Windows
  const commonPaths = [
    'C:\\Users\\joseg\\AppData\\Local\\Programs\\MiKTeX\\miktex\\bin\\x64\\pdftoppm.exe',
    'C:\\Program Files\\MiKTeX\\miktex\\bin\\x64\\pdftoppm.exe'
  ];
  for (const cp of commonPaths) {
    if (fs.existsSync(cp)) return cp;
  }
  return null;
}

function parseCliPages(args, totalPages) {
  const pages = new Set();

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];

    if (/^\d+$/.test(arg)) {
      const p = parseInt(arg, 10);
      if (p >= 1 && (!totalPages || p <= totalPages)) pages.add(p);
    } else if (arg.startsWith('--range=')) {
      const parts = arg.replace('--range=', '').split('-');
      if (parts.length === 2) {
        const start = parseInt(parts[0], 10);
        const end = parseInt(parts[1], 10);
        for (let p = start; p <= end; p++) {
          if (p >= 1 && (!totalPages || p <= totalPages)) pages.add(p);
        }
      }
    } else if (arg === '--range' && i + 1 < args.length) {
      const parts = args[i + 1].split('-');
      if (parts.length === 2) {
        const start = parseInt(parts[0], 10);
        const end = parseInt(parts[1], 10);
        for (let p = start; p <= end; p++) {
          if (p >= 1 && (!totalPages || p <= totalPages)) pages.add(p);
        }
      }
      i++;
    } else if (arg === '--floats') {
      const inspector = new LayoutInspector(rootDir);
      const res = inspector.inspectFloats();
      if (res.hasAux && res.floats.length > 0) {
        res.floats.forEach(fl => pages.add(fl.page));
      }
    }
  }

  return Array.from(pages).sort((a, b) => a - b);
}

function getTotalPdfPages(pdfPath) {
  try {
    const buf = fs.readFileSync(pdfPath);
    const content = buf.toString('latin1');
    const matches = content.match(/\/Type\s*\/Page\b/g);
    if (matches) return matches.length;
  } catch (e) {}
  return 100;
}

function renderPages(pagesToRender, options = {}) {
  const dpi = options.dpi || 150;
  if (!fs.existsSync(pdfPath)) {
    console.error(`[ERRO] Arquivo PDF não encontrado em: ${pdfPath}`);
    console.error("Execute primeiro 'make.bat build' para gerar o documento compilado.");
    process.exit(1);
  }

  const pdftoppm = findPdftoppm();
  if (!pdftoppm) {
    console.error("[ERRO] Utilitário 'pdftoppm' não foi encontrado no PATH nem nos diretórios MiKTeX.");
    console.error("Certifique-se de que o MiKTeX ou Poppler está instalado no sistema.");
    process.exit(1);
  }

  if (!fs.existsSync(previewDir)) {
    fs.mkdirSync(previewDir, { recursive: true });
  }

  console.log(`\n${BOLD}${BLUE}=== Renderizador de Pré-Visualização de Páginas do TCC ===${RESET}`);
  console.log(`PDF Alvo:    ${CYAN}${pdfPath}${RESET}`);
  console.log(`Destino:     ${CYAN}${previewDir}${RESET}`);
  console.log(`Resolução:   ${dpi} DPI`);
  console.log(`Páginas (${pagesToRender.length}): ${BOLD}${pagesToRender.join(', ')}${RESET}\n`);

  const results = [];

  for (const pageNum of pagesToRender) {
    const prefix = path.join(previewDir, `page_${String(pageNum).padStart(3, '0')}`);
    // pdftoppm gera page_XXX-1.png ou page_XXX.png
    const cmd = `"${pdftoppm}" -png -r ${dpi} -f ${pageNum} -l ${pageNum} "${pdfPath}" "${prefix}"`;
    try {
      execSync(cmd, { stdio: ['pipe', 'pipe', 'ignore'] });
      // Procura o arquivo gerado
      const generatedFile = fs.readdirSync(previewDir).find(f => f.startsWith(`page_${String(pageNum).padStart(3, '0')}`) && f.endsWith('.png'));
      if (generatedFile) {
        const fullPath = path.join(previewDir, generatedFile).replace(/\\/g, '/');
        results.push({ page: pageNum, path: fullPath });
        console.log(`  ${GREEN}✓${RESET} Página ${BOLD}${pageNum}${RESET} ➔ ${CYAN}file:///${fullPath}${RESET}`);
      }
    } catch (err) {
      console.log(`  ${YELLOW}✗${RESET} Falha ao renderizar página ${pageNum}: ${err.message}`);
    }
  }

  console.log(`\n${GREEN}${BOLD}Renderização concluída! (${results.length}/${pagesToRender.length} páginas prontas)${RESET}`);
  console.log(`Dica: Para agentes de IA, utilize 'view_file' passando o caminho acima para inspecionar visualmente o layout.\n`);

  return results;
}

function main() {
  const args = process.argv.slice(2);

  if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
    console.log(`
Uso: node scripts/preview_page.js [páginas|opções]

Exemplos:
  node scripts/preview_page.js 40 47 68       Renderiza as páginas 40, 47 e 68
  node scripts/preview_page.js --floats       Renderiza todas as páginas que contêm tabelas e figuras
  node scripts/preview_page.js --range 40-45  Renderiza o intervalo de páginas 40 a 45
  node scripts/preview_page.js 54 --dpi 200   Renderiza a página 54 com 200 DPI

Opções:
  --floats          Descobre e renderiza automaticamente páginas com flutuadores
  --range <ini-fim> Renderiza um intervalo de páginas (ex: 10-15)
  --dpi <valor>     Define a resolução da imagem PNG (padrão: 150 DPI)
  --help            Exibe esta mensagem de ajuda
    `);
    process.exit(0);
  }

  const dpiIdx = args.indexOf('--dpi');
  let dpi = 150;
  if (dpiIdx !== -1 && args[dpiIdx + 1]) {
    dpi = parseInt(args[dpiIdx + 1], 10) || 150;
  }

  const totalPages = getTotalPdfPages(pdfPath);
  const pages = parseCliPages(args, totalPages);

  if (pages.length === 0) {
    console.log("[AVISO] Nenhuma página válida especificada para renderização.");
    process.exit(1);
  }

  renderPages(pages, { dpi });
}

if (require.main === module) {
  main();
}

module.exports = { renderPages, findPdftoppm };
