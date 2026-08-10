const fs = require('fs');
const path = require('path');
const scaffoldComponent = require('./scaffold.js');

class ComponentExtractor {
  constructor() {
    this.builtInComponents = [
      'Button', 'Input', 'Card', 'Badge', 'Alert',
      'Heading', 'Text', 'Divider', 'Spinner', 'Tooltip'
    ];
  }

  scanDirectory(dirPath) {
    const files = [];

    function walk(dir) {
      if (!fs.existsSync(dir)) return;
      const entries = fs.readdirSync(dir);

      entries.forEach((entry) => {
        const fullPath = path.join(dir, entry);
        const stat = fs.statSync(fullPath);

        if (stat.isDirectory() && entry !== 'node_modules' && entry !== 'dist') {
          walk(fullPath);
        } else if (entry.endsWith('.tsx') || entry.endsWith('.jsx')) {
          files.push(fullPath);
        }
      });
    }

    walk(dirPath);
    return files;
  }

  analyzeFile(filePath) {
    const content = fs.readFileSync(filePath, 'utf8');
    const customComponents = [];
    const hardcodedColors = [];

    // Simple detection of custom component declarations
    const componentRegex = /(?:export\s+const|function)\s+([A-Z][A-Za-z0-9]+)\s*[:=]/g;
    let match;

    while ((match = componentRegex.exec(content)) !== null) {
      const name = match[1];
      if (!this.builtInComponents.includes(name)) {
        customComponents.push({
          name,
          filePath,
          suggestion: `Composant custom "${name}" détecté, suggestion d'extraction vers le Design System.`
        });
      }
    }

    // Detect hardcoded hex colors
    const colorRegex = /#[0-9A-Fa-f]{6}/g;
    let colorMatch;
    while ((colorMatch = colorRegex.exec(content)) !== null) {
      hardcodedColors.push({
        color: colorMatch[0],
        filePath
      });
    }

    return { customComponents, hardcodedColors };
  }

  run(targetPath, options = {}) {
    console.log(`\n🔍 Extraction et Analyse des composants depuis: ${targetPath}\n`);

    const files = this.scanDirectory(targetPath);
    const report = {
      timestamp: new Date().toISOString(),
      analyzedFilesCount: files.length,
      customComponents: [],
      hardcodedColorsCount: 0,
      scaffoldedComponents: []
    };

    files.forEach((file) => {
      const analysis = this.analyzeFile(file);
      report.customComponents.push(...analysis.customComponents);
      report.hardcodedColorsCount += analysis.hardcodedColors.length;
    });

    console.log(`📊 Bilan de l'analyse :`);
    console.log(`   - Fichiers analysés : ${files.length}`);
    console.log(`   - Composants Hors-Design System : ${report.customComponents.length}`);
    console.log(`   - Couleurs codées en dur : ${report.hardcodedColorsCount}`);

    if (report.customComponents.length > 0) {
      console.log(`\n💡 Composants suggérés pour le Design System :`);
      report.customComponents.forEach((comp) => {
        console.log(`   → ${comp.name} (${path.basename(comp.filePath)})`);
        if (options.autoScaffold) {
          try {
            scaffoldComponent(comp.name);
            report.scaffoldedComponents.push(comp.name);
          } catch (err) {
            console.error(`   ❌ Erreur de scaffold pour ${comp.name}:`, err.message);
          }
        }
      });
    }

    const reportPath = path.join(process.cwd(), 'design-system-extraction-report.json');
    fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));
    console.log(`\n✅ Rapport sauvegardé sous : ${reportPath}\n`);

    return report;
  }
}

if (require.main === module) {
  const targetPath = process.argv[2] || '.';
  const autoScaffold = process.argv.includes('--scaffold');
  const extractor = new ComponentExtractor();
  extractor.run(targetPath, { autoScaffold });
}

module.exports = ComponentExtractor;
