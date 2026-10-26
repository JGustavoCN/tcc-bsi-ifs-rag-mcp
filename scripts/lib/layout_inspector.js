/**
 * layout_inspector.js - Módulo de Auditoria Inteligente de Flutuadores, Diagramação e PDF para TCC.
 *
 * Analisa:
 * 1. Mapeamento de flutuadores (tabelas, quadros, figuras) no main.aux e no código LaTeX.
 * 2. Detecção de Float Drift (represamento e tabelas jogadas páginas à frente de suas seções).
 * 3. Detecção de Float Congestion (acúmulo de tabelas em cascata).
 * 4. Validação de proporções geométricas (MediaBox) dos PDFs vetoriais em src/figuras/ (evita efeito selo postal).
 * 5. Auditoria do preâmbulo (src/config.tex) para parâmetros de flutuadores e placeins.
 */

const fs = require('fs');
const path = require('path');

class LayoutInspector {
  constructor(rootDir) {
    this.rootDir = rootDir;
    this.srcDir = path.join(rootDir, 'src');
    this.buildDir = path.join(this.srcDir, 'build');
    this.figurasDir = path.join(this.srcDir, 'figuras');
    this.configTexPath = path.join(this.srcDir, 'config.tex');
  }

  /**
   * Extrai dimensões (largura, altura, aspect ratio) lendo o MediaBox do PDF diretamente.
   */
  getPdfMediaBox(filePath) {
    try {
      if (!fs.existsSync(filePath)) return null;
      const buf = fs.readFileSync(filePath);
      const content = buf.toString('latin1');
      const mediaBoxRegex = /\/MediaBox\s*\[\s*([0-9.]+)\s+([0-9.]+)\s+([0-9.]+)\s+([0-9.]+)\s*\]/;
      const match = content.match(mediaBoxRegex);
      if (match) {
        const width = parseFloat(match[3]) - parseFloat(match[1]);
        const height = parseFloat(match[4]) - parseFloat(match[2]);
        const ratio = width > 0 ? height / width : 1;
        return {
          width: Math.round(width),
          height: Math.round(height),
          ratio: parseFloat(ratio.toFixed(2)),
          inverseRatio: parseFloat((width / (height || 1)).toFixed(2))
        };
      }
    } catch (e) {}
    return null;
  }

  /**
   * Inspeciona figuras vetoriais em src/figuras/ e alerta sobre proporções perigosas.
   */
  inspectFigures() {
    const issues = [];
    if (!fs.existsSync(this.figurasDir)) return issues;

    const files = fs.readdirSync(this.figurasDir);
    const pdfs = files.filter(f => f.endsWith('.pdf'));

    for (const pdfName of pdfs) {
      const pdfPath = path.join(this.figurasDir, pdfName);
      const mmdName = pdfName.replace(/\.pdf$/, '.mmd');
      const mmdPath = path.join(this.figurasDir, mmdName);
      const hasMmd = fs.existsSync(mmdPath);

      const dims = this.getPdfMediaBox(pdfPath);
      if (!dims) continue;

      // Proporção excessivamente vertical (altura > 2.2x da largura)
      // Causa o efeito 'selo postal' no LaTeX ao ser encaixada com restrição de altura
      if (dims.ratio > 2.2) {
        issues.push({
          file: `src/figuras/${pdfName}`,
          mmdFile: hasMmd ? `src/figuras/${mmdName}` : null,
          width: dims.width,
          height: dims.height,
          ratio: dims.ratio,
          type: 'SELO_POSTAL_RISK',
          severity: 'WARNING',
          message: `Figura com proporção vertical extrema (1:${dims.ratio}). Ao ser diagramada em página A4, sua largura encolherá excessivamente para respeitar a altura útil, tornando textos microscópicos e ilegíveis.`,
          suggestion: hasMmd
            ? `Reestruture o arquivo ${mmdName} em layout multi-coluna ou grid 2x2 utilizando subgrafos balanceados.`
            : 'Ajuste a imagem para um formato com largura proporcional (ex: 4:3 ou 16:9).'
        });
      }

      // Proporção excessivamente horizontal (largura > 3.8x da altura)
      if (dims.inverseRatio > 3.8) {
        issues.push({
          file: `src/figuras/${pdfName}`,
          mmdFile: hasMmd ? `src/figuras/${mmdName}` : null,
          width: dims.width,
          height: dims.height,
          ratio: dims.ratio,
          type: 'ULTRA_WIDE_RISK',
          severity: 'SUGGESTION',
          message: `Figura com formato ultra-panorâmico (${dims.inverseRatio}:1). Pode gerar vazios verticais excessivos na página.`,
          suggestion: 'Avalie agrupar elementos verticalmente ou ajustar a escala para manter o equilíbrio visual.'
        });
      }
    }

    return issues;
  }

  /**
   * Inspeciona parâmetros de flutuadores e pacotes no preâmbulo (src/config.tex).
   */
  inspectPreamble() {
    const issues = [];
    if (!fs.existsSync(this.configTexPath)) {
      issues.push({
        file: 'src/config.tex',
        type: 'MISSING_CONFIG',
        severity: 'ERROR',
        message: 'Arquivo src/config.tex não encontrado.'
      });
      return issues;
    }

    const configContent = fs.readFileSync(this.configTexPath, 'utf-8');

    // 1. Verifica presença do placeins com opção section
    const hasPlaceins = /\\usepackage(\[[^\]]*\])?\{placeins\}/.test(configContent);
    const hasPlaceinsSection = /\\usepackage\[[^\]]*section[^\]]*\]\{placeins\}/.test(configContent);

    if (!hasPlaceins) {
      issues.push({
        file: 'src/config.tex',
        type: 'MISSING_PLACEINS',
        severity: 'WARNING',
        message: "Pacote 'placeins' não está carregado. Tabelas e figuras podem vazar para seções posteriores sem controle.",
        suggestion: "Adicione '\\usepackage[section]{placeins}' em src/config.tex."
      });
    } else if (!hasPlaceinsSection) {
      issues.push({
        file: 'src/config.tex',
        type: 'PLACEINS_NO_SECTION',
        severity: 'SUGGESTION',
        message: "O pacote 'placeins' está sem a opção '[section]'. As barreiras automáticas entre seções estão desativadas.",
        suggestion: "Use '\\usepackage[section]{placeins}' para descarregar flutuadores automaticamente ao término de cada seção."
      });
    }

    // 2. Verifica calibração de topfraction
    const topFractionMatch = configContent.match(/\\renewcommand\{\\topfraction\}\{([0-9.]+)\}/);
    if (!topFractionMatch) {
      issues.push({
        file: 'src/config.tex',
        type: 'DEFAULT_TOPFRACTION',
        severity: 'WARNING',
        message: "\\topfraction nativo do LaTeX (0.70) pode rejeitar tabelas altas em páginas mistas, causando represamento em cascata.",
        suggestion: "Adicione '\\renewcommand{\\topfraction}{0.85}' no src/config.tex."
      });
    } else {
      const val = parseFloat(topFractionMatch[1]);
      if (val < 0.80) {
        issues.push({
          file: 'src/config.tex',
          type: 'LOW_TOPFRACTION',
          severity: 'SUGGESTION',
          message: `\\topfraction configurado como ${val}. Recomenda-se >= 0.85 para acomodar tabelas densas em páginas com texto.`,
          suggestion: "Ajuste para '\\renewcommand{\\topfraction}{0.85}'."
        });
      }
    }

    // 3. Verifica se o pacote proibido caption está presente (conflita com memoir)
    if (/\\usepackage(\[[^\]]*\])?\{caption\}/.test(configContent)) {
      issues.push({
        file: 'src/config.tex',
        type: 'PROHIBITED_CAPTION_PACKAGE',
        severity: 'ERROR',
        message: "O pacote 'caption' é incompatível com a classe 'memoir' e quebra o layout nativo ABNT do template.",
        suggestion: "Remova '\\usepackage{caption}' e utilize as macros nativas do memoir (\\captionnamefont, \\captiontitlefont, etc.)."
      });
    }

    return issues;
  }

  /**
   * Realiza a auditoria cruzada de flutuadores:
   * main.aux (página real no PDF) vs src/capitulos/*.tex (declaração, especificador e referências).
   */
  inspectFloats() {
    let auxFile = path.join(this.buildDir, 'main.aux');
    if (!fs.existsSync(auxFile)) {
      const altAux = path.join(this.srcDir, 'main.aux');
      if (fs.existsSync(altAux)) {
        auxFile = altAux;
      } else {
        return {
          hasAux: false,
          floats: [],
          drifts: [],
          congestions: [],
          specifierIssues: []
        };
      }
    }

    const auxContent = fs.readFileSync(auxFile, 'utf-8');
    const auxLines = auxContent.split(/\r?\n/);

    // 1. Extrair seções do aux com hierarquia e rótulos
    const sections = [];
    auxLines.forEach(line => {
      const secMatch = line.match(/\\newlabel\{(sec:[^}]+|chap:[^}]+|subsec:[^}]+)\}\{\{([^}]*)\}\{([^}]*)\}\{([^}]*)\}/);
      if (secMatch) {
        sections.push({
          label: secMatch[1],
          number: secMatch[2],
          page: parseInt(secMatch[3], 10),
          title: secMatch[4]
        });
      }
    });
    sections.sort((a, b) => a.page - b.page);

    // 2. Extrair flutuadores do aux
    const floatsMap = new Map();
    auxLines.forEach(line => {
      const floatMatch = line.match(/\\newlabel\{((?:tab|quadro|fig):[^}]+)\}\{\{([^}]*)\}\{([^}]*)\}\{([^}]*)\}/);
      if (floatMatch) {
        const label = floatMatch[1];
        floatsMap.set(label, {
          label,
          number: floatMatch[2],
          page: parseInt(floatMatch[3], 10),
          title: floatMatch[4].replace(/\\citeonline\{[^}]+\}/g, '').replace(/\\cite\{[^}]+\}/g, '').trim(),
          type: label.startsWith('fig:') ? 'Figura' : (label.startsWith('quadro:') ? 'Quadro' : 'Tabela'),
          sourceFile: null,
          declLine: null,
          specifier: null,
          sectionLabel: null,
          sectionTitle: null,
          sectionPage: null,
          references: []
        });
      }
    });

    // 3. Escanear arquivos .tex para correlacionar declaração com a seção local
    const texFiles = this.getTexFiles();
    for (const filePath of texFiles) {
      const content = fs.readFileSync(filePath, 'utf-8');
      const relPath = path.relative(this.rootDir, filePath).replace(/\\/g, '/');
      const lines = content.split(/\r?\n/);

      let currentSec = null;

      for (let i = 0; i < lines.length; i++) {
        const line = lines[i];

        // Atualiza seção corrente no arquivo .tex
        const secHeader = line.match(/\\(chapter|section|subsection)\{([^}]+)\}/);
        if (secHeader) {
          // Busca rótulo associado na próxima linha se houver
          let secLabel = null;
          if (i + 1 < lines.length) {
            const nextLabel = lines[i + 1].match(/\\label\{([^}]+)\}/);
            if (nextLabel) secLabel = nextLabel[1];
          }
          currentSec = {
            level: secHeader[1],
            title: secHeader[2].trim(),
            label: secLabel,
            line: i + 1
          };
        }

        // Procura início de ambiente flutuante
        const envBegin = line.match(/\\begin\{(figure|table)\}(?:\[([^\]]*)\])?/);
        if (envBegin) {
          const specifier = envBegin[2] || '';
          let foundLabel = null;
          for (let j = i; j < Math.min(i + 30, lines.length); j++) {
            const labelMatch = lines[j].match(/\\label\{([^}]+)\}/);
            if (labelMatch) {
              foundLabel = labelMatch[1];
              break;
            }
            if (lines[j].includes(`\\end{${envBegin[1]}}`)) break;
          }

          if (foundLabel && floatsMap.has(foundLabel)) {
            const fl = floatsMap.get(foundLabel);
            fl.sourceFile = relPath;
            fl.declLine = i + 1;
            fl.specifier = specifier;
            if (currentSec) {
              fl.sectionLabel = currentSec.label;
              fl.sectionTitle = currentSec.title;
              // Busca a página exata da seção no mapeamento do aux
              if (currentSec.label) {
                const sObj = sections.find(s => s.label === currentSec.label);
                if (sObj) fl.sectionPage = sObj.page;
              }
              if (!fl.sectionPage) {
                const sObj = sections.find(s => s.title && s.title.toLowerCase() === currentSec.title.toLowerCase());
                if (sObj) fl.sectionPage = sObj.page;
              }
            }
          }
        }

        // Procura referências cruzadas
        const refMatch = line.matchAll(/\\(?:ref|autoref)\{([^}]+)\}/g);
        for (const rm of refMatch) {
          const refKey = rm[1];
          if (floatsMap.has(refKey)) {
            floatsMap.get(refKey).references.push({
              file: relPath,
              line: i + 1
            });
          }
        }
      }
    }

    const floatsList = Array.from(floatsMap.values());
    floatsList.sort((a, b) => a.page - b.page);

    // 4. Análise de Float Drift (Represamento)
    const drifts = [];
    const specifierIssues = [];

    floatsList.forEach(fl => {
      // Verifica especificadores brandos em tabelas
      if (fl.specifier && !fl.specifier.includes('!')) {
        specifierIssues.push({
          label: fl.label,
          number: fl.number,
          file: fl.sourceFile,
          line: fl.declLine,
          specifier: fl.specifier,
          message: `${fl.type} ${fl.number} (${fl.label}) utiliza especificador brando '[${fl.specifier}]'. Recomenda-se '[!htbp]' para conceder maior tolerância ao compilador.`
        });
      }

      // Se temos a página de início da seção onde ela foi declarada
      if (fl.sectionPage) {
        // Encontra onde começa a seção SUBSEQUENTE de mesmo nível ou superior
        const nextSec = sections.find(s => s.page > fl.sectionPage);
        const pageDiff = fl.page - fl.sectionPage;

        // Se a tabela caiu 4 ou mais páginas à frente do início da seção, ou se vazou além da próxima seção
        const leakedBeyondNextSection = nextSec && fl.page > nextSec.page + 1;

        if (leakedBeyondNextSection || pageDiff >= 4) {
          drifts.push({
            label: fl.label,
            number: fl.number,
            type: fl.type,
            title: fl.title,
            sourceFile: fl.sourceFile,
            line: fl.declLine,
            section: fl.sectionTitle || 'Seção',
            sectionPage: fl.sectionPage,
            pdfPage: fl.page,
            pageDiff,
            severity: pageDiff >= 6 ? 'ERROR' : 'WARNING',
            message: `${fl.type} ${fl.number} declarada na Seção '${fl.sectionTitle}' (pág. ${fl.sectionPage}), mas impressa na pág. ${fl.page} do PDF (deslocamento de +${pageDiff} páginas).`,
            suggestion: "Possível represamento na fila de flutuadores. Adicione '\\FloatBarrier' ou '\\clearpage' antes da seção subsequente ou use '[!htbp]'."
          });
        }
      }
    });

    // 5. Análise de Float Congestion (páginas consecutivas com múltiplos flutuadores)
    const pageFloatCounts = new Map();
    floatsList.forEach(fl => {
      pageFloatCounts.set(fl.page, (pageFloatCounts.get(fl.page) || 0) + 1);
    });

    const congestions = [];
    const sortedPages = Array.from(pageFloatCounts.keys()).sort((a, b) => a - b);
    let runStart = null;
    let runLength = 0;

    for (let k = 0; k < sortedPages.length; k++) {
      const curPage = sortedPages[k];
      const nextPage = sortedPages[k + 1];

      if (nextPage === curPage + 1) {
        if (runStart === null) runStart = curPage;
        runLength++;
      } else {
        // Alerta quando 4 ou mais páginas seguidas tiverem tabelas
        if (runLength >= 4) {
          congestions.push({
            startPage: runStart,
            endPage: curPage,
            count: runLength + 1,
            message: `Sequência de ${runLength + 1} páginas contínuas com flutuadores (páginas ${runStart} a ${curPage}). Verifique se as tabelas estão distribuídas junto ao texto ou acumuladas em bloco.`
          });
        }
        runStart = null;
        runLength = 0;
      }
    }

    return {
      hasAux: true,
      floats: floatsList,
      drifts,
      congestions,
      specifierIssues
    };
  }

  getTexFiles() {
    const searchDirs = ['capitulos', 'apendices', 'anexos'];
    const files = [];

    for (const dirName of searchDirs) {
      const targetDir = path.join(this.srcDir, dirName);
      if (fs.existsSync(targetDir)) {
        const items = fs.readdirSync(targetDir);
        for (const item of items) {
          if (item.endsWith('.tex')) {
            files.push(path.join(targetDir, item));
          }
        }
      }
    }

    const mainTex = path.join(this.srcDir, 'main.tex');
    if (fs.existsSync(mainTex)) files.push(mainTex);

    const preTex = path.join(this.srcDir, 'pre-textuais.tex');
    if (fs.existsSync(preTex)) files.push(preTex);

    return files.sort();
  }
}

module.exports = LayoutInspector;
