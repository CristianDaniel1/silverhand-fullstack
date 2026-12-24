// Checks WCAG contrast of every text/background pair of the design system and writes
// docs/identidade/contraste.md. Fails when a pair is below its minimum.
// Run with: pnpm --filter @silverhand/web contrast
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

interface ContrastPair {
  foreground: string;
  background: string;
  usage: string;
  /** 4.5 for body text, 3 for large text and UI parts (WCAG 2.2 AA). */
  minimum: number;
  /**
   * Opacity of a translucent background. The check uses the worst case: the background
   * laid over pure white (such as the brightest part of a photo).
   */
  backgroundOpacity?: number;
}

const BODY_TEXT = 4.5;
const LARGE_TEXT = 3;

/** Opacity of the panel behind Johnny's lines (bg-ink/85 in JohnnyQuote). */
const JOHNNY_PANEL_OPACITY = 0.85;

const PAIRS: ContrastPair[] = [
  {
    foreground: 'success',
    background: 'paper-muted',
    usage: 'Desconto do Pix no resumo do checkout',
    minimum: BODY_TEXT,
  },
  {
    foreground: 'bone',
    background: 'stage-raised',
    usage: 'Itens do menu da conta com o cursor em cima',
    minimum: BODY_TEXT,
  },
  { foreground: 'bone', background: 'ink', usage: 'Texto principal no escuro', minimum: BODY_TEXT },
  {
    foreground: 'bone',
    background: 'stage',
    usage: 'Texto em superfícies escuras',
    minimum: BODY_TEXT,
  },
  {
    foreground: 'chrome',
    background: 'ink',
    usage: 'Texto secundário no escuro',
    minimum: BODY_TEXT,
  },
  {
    foreground: 'chrome',
    background: 'stage',
    usage: 'Texto secundário em superfícies escuras',
    minimum: BODY_TEXT,
  },
  {
    foreground: 'chrome',
    background: 'stage-raised',
    usage: 'Abas e controles inativos no escuro',
    minimum: BODY_TEXT,
  },
  {
    foreground: 'ember',
    background: 'ink',
    usage: 'Destaques e links no escuro',
    minimum: BODY_TEXT,
  },
  {
    foreground: 'ember',
    background: 'stage',
    usage: '"Rock!" da faixa do topo (texto pequeno)',
    minimum: BODY_TEXT,
  },
  { foreground: 'ink', background: 'ember', usage: 'Texto do botão principal', minimum: BODY_TEXT },
  {
    foreground: 'paper',
    background: 'ember-deep',
    usage: 'Botão principal no hover (claro)',
    minimum: BODY_TEXT,
  },
  { foreground: 'ink', background: 'paper', usage: 'Texto principal no claro', minimum: BODY_TEXT },
  {
    foreground: 'ink',
    background: 'paper-muted',
    usage: 'Texto em superfícies claras',
    minimum: BODY_TEXT,
  },
  {
    foreground: 'smoke',
    background: 'paper',
    usage: 'Texto secundário no claro',
    minimum: BODY_TEXT,
  },
  {
    foreground: 'smoke',
    background: 'paper-muted',
    usage: 'Texto secundário em superfícies claras',
    minimum: BODY_TEXT,
  },
  {
    foreground: 'ember-deep',
    background: 'paper',
    usage: 'Links e destaques no claro',
    minimum: BODY_TEXT,
  },
  { foreground: 'gold', background: 'paper', usage: 'Preço nos cards', minimum: BODY_TEXT },
  {
    foreground: 'star',
    background: 'paper',
    usage: 'Estrelas das avaliações',
    minimum: LARGE_TEXT,
  },
  { foreground: 'bone', background: 'oxblood', usage: 'Texto em blocos vinho', minimum: BODY_TEXT },
  {
    foreground: 'paper',
    background: 'danger',
    usage: 'Botão de perigo (claro)',
    minimum: BODY_TEXT,
  },
  {
    foreground: 'ink',
    background: 'danger-bright',
    usage: 'Botão de perigo (escuro)',
    minimum: BODY_TEXT,
  },
  { foreground: 'success', background: 'paper', usage: 'Sucesso no claro', minimum: BODY_TEXT },
  { foreground: 'warning', background: 'paper', usage: 'Atenção no claro', minimum: BODY_TEXT },
  { foreground: 'danger', background: 'paper', usage: 'Erro no claro', minimum: BODY_TEXT },
  {
    foreground: 'success-bright',
    background: 'ink',
    usage: 'Sucesso no escuro',
    minimum: BODY_TEXT,
  },
  {
    foreground: 'warning-bright',
    background: 'ink',
    usage: 'Atenção no escuro',
    minimum: BODY_TEXT,
  },
  { foreground: 'danger-bright', background: 'ink', usage: 'Erro no escuro', minimum: BODY_TEXT },
  {
    foreground: 'relic',
    background: 'ink',
    usage: 'Fala do Johnny no painel escuro',
    minimum: BODY_TEXT,
  },
  {
    foreground: 'relic',
    background: 'ink',
    backgroundOpacity: JOHNNY_PANEL_OPACITY,
    usage: 'Fala do Johnny no painel translúcido sobre uma foto clara (pior caso)',
    minimum: BODY_TEXT,
  },
  {
    foreground: 'chrome',
    background: 'ink',
    backgroundOpacity: JOHNNY_PANEL_OPACITY,
    usage: 'Assinatura da fala no painel translúcido sobre uma foto clara (pior caso)',
    minimum: BODY_TEXT,
  },
  {
    foreground: 'ember',
    background: 'stage',
    usage: 'Títulos grandes em ember no escuro',
    minimum: LARGE_TEXT,
  },
  {
    foreground: 'ember',
    background: 'paper',
    usage: 'Foco e ícones em ember no claro',
    minimum: LARGE_TEXT,
  },
];

const clientDir = resolve(import.meta.dirname, '..');
const themeCss = readFileSync(resolve(clientDir, 'src/styles/theme.css'), 'utf8');
const reportPath = resolve(clientDir, '../docs/identidade/contraste.md');

const readColors = (css: string): Map<string, string> => {
  const colors = new Map<string, string>();
  for (const match of css.matchAll(/--color-([\w-]+):\s*(#[0-9a-f]{6});/gi)) {
    const [, name, hex] = match;
    if (name && hex) colors.set(name, hex);
  }
  return colors;
};

const relativeLuminance = (hex: string): number => {
  const channels = [1, 3, 5].map((start) => Number.parseInt(hex.slice(start, start + 2), 16) / 255);
  const [red = 0, green = 0, blue = 0] = channels.map((channel) =>
    channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4,
  );
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
};

/** Color seen when a translucent background covers pure white. */
const blendOverWhite = (hex: string, opacity: number): string => {
  const channels = [1, 3, 5].map((start) => {
    const channel = Number.parseInt(hex.slice(start, start + 2), 16);
    return Math.round(channel * opacity + 255 * (1 - opacity));
  });
  return `#${channels.map((channel) => channel.toString(16).padStart(2, '0')).join('')}`;
};

const contrastRatio = (foreground: string, background: string): number => {
  const [lighter, darker] = [relativeLuminance(foreground), relativeLuminance(background)].sort(
    (first, second) => second - first,
  );
  return ((lighter ?? 0) + 0.05) / ((darker ?? 0) + 0.05);
};

const colors = readColors(themeCss);
const failures: string[] = [];
const rows: string[] = [];

for (const pair of PAIRS) {
  const foregroundHex = colors.get(pair.foreground);
  const backgroundHex = colors.get(pair.background);
  if (!foregroundHex || !backgroundHex) {
    failures.push(`Token desconhecido em ${pair.foreground} sobre ${pair.background}`);
    continue;
  }

  const visibleBackground = pair.backgroundOpacity
    ? blendOverWhite(backgroundHex, pair.backgroundOpacity)
    : backgroundHex;
  const ratio = contrastRatio(foregroundHex, visibleBackground);
  const isPassing = ratio >= pair.minimum;
  if (!isPassing) {
    failures.push(
      `${pair.foreground} sobre ${pair.background}: ${ratio.toFixed(2)} < ${pair.minimum}`,
    );
  }

  rows.push(
    `- ${isPassing ? '✅' : '❌'} **${pair.foreground}** sobre **${pair.background}${pair.backgroundOpacity ? ` ${pair.backgroundOpacity * 100}%` : ''}**: ${ratio.toFixed(2)}:1 (mínimo ${pair.minimum}:1). ${pair.usage}.`,
  );
}

const report = `# Contraste das cores

Gerado por \`pnpm --filter @silverhand/web contrast\` a partir de \`client/src/styles/theme.css\`.
Mínimos do WCAG 2.2 AA: 4.5:1 para texto comum, 3:1 para texto grande e partes de interface.

${rows.join('\n')}
`;

writeFileSync(reportPath, report);

if (failures.length) {
  console.error(`Contraste insuficiente:\n${failures.join('\n')}`);
  process.exit(1);
}

console.log(
  `✓ Contraste: ${PAIRS.length} pares dentro do AA (relatório em docs/identidade/contraste.md)`,
);
