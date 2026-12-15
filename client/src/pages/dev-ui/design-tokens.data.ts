export interface ColorToken {
  name: string;
  hex: string;
  usage: string;
}

export const COLOR_TOKENS: ColorToken[] = [
  { name: 'ink', hex: '#0E0C0D', usage: 'Fundo escuro principal' },
  { name: 'stage', hex: '#1A1517', usage: 'Superfícies escuras' },
  { name: 'stage-raised', hex: '#2A2225', usage: 'Bordas e hover no escuro' },
  { name: 'oxblood', hex: '#7A1424', usage: 'Vinho da marca' },
  { name: 'ember', hex: '#E2483D', usage: 'Ação (botões, destaques)' },
  { name: 'ember-deep', hex: '#C4352B', usage: 'Texto e links em fundo claro' },
  { name: 'chrome', hex: '#B9BEC4', usage: 'Texto secundário no escuro' },
  { name: 'bone', hex: '#EFE9E1', usage: 'Texto principal no escuro' },
  { name: 'relic', hex: '#2BBDE7', usage: 'Falas do Johnny (painel escuro)' },
  { name: 'paper', hex: '#FFFFFF', usage: 'Fundo claro (leitura e compra)' },
  { name: 'paper-muted', hex: '#F6F2EC', usage: 'Superfícies claras' },
  { name: 'line', hex: '#E4DDD5', usage: 'Bordas no claro' },
  { name: 'smoke', hex: '#6B6468', usage: 'Texto secundário no claro' },
  { name: 'success', hex: '#187A42', usage: 'Sucesso (claro)' },
  { name: 'warning', hex: '#8F5E14', usage: 'Atenção (claro)' },
  { name: 'danger', hex: '#B42318', usage: 'Erro (claro)' },
];
