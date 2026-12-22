// Cores de cada versão. O tema principal, themes/oter.json, serve de base para todas.

// Cada linha troca uma cor do tema principal pela cor da variação.
// Cores que não aparecem aqui ficam iguais às do Oter.
const ocnar = {
  '#0a0a0a': '#fafafa', // fundo
  '#0f0f0f': '#ffffff', // menus e janelas flutuantes
  '#141414': '#f0f0f0', // linha atual e campos
  '#1f1f1f': '#e4e4e4', // bordas
  '#2c2c2c': '#d8d8d8', // seleção
  '#3b3b3b': '#c4c4c4', // bordas em destaque
  '#5a5a5a': '#8c8c8c', // número das linhas
  '#666666': '#8a8a8a', // foco e itens desativados
  '#7a7a7a': '#737373', // comentários
  '#808080': '#6b6b6b', // itens inativos
  '#a6a6a6': '#505050', // palavras-chave, operadores e strings
  '#d4d4d4': '#2e2e2e', // pontuação
  '#f0f0f0': '#141414', // nomes, funções, tipos e números
  '#ffffff': '#000000', // realces transparentes
  '#d17b7b': '#a84848', // erro e removido
  '#c9b47c': '#7a611e', // aviso e modificado
  '#8fae8f': '#417041', // adicionado
  '#8a9fbf': '#4a6591', // informação
  '#ab93b5': '#7d5a8a', // magenta do terminal
  '#8fb0b3': '#346c71'  // ciano do terminal
};

// Itens que não podem seguir a troca direta em fundo claro.
const ajustesClaros = {
  'widget.shadow': '#00000026',
  'scrollbar.shadow': '#00000026',
  'scrollbarSlider.background': '#8a8a8a59',
  'scrollbarSlider.hoverBackground': '#8a8a8a99',
  'scrollbarSlider.activeBackground': '#6b6b6b99',
  'editor.findMatchBackground': '#b0b0b0b3',
  'terminal.findMatchBackground': '#b0b0b0b3',
  'terminal.ansiBlack': '#141414',
  'terminal.ansiWhite': '#5c5c5c',
  'terminal.ansiBrightBlack': '#6b6b6b',
  'terminal.ansiBrightWhite': '#737373'
};

// Regras extras das versões Color, com as cores do terminal do Oter.
// O que não aparece aqui (nomes, pontuação, operadores e comentários) continua em cinza.
// O vermelho fica de fora porque indica erro.
const regrasColor = [
  {
    name: 'Color: palavras-chave',
    scope: ['keyword', 'storage', 'variable.language', 'punctuation.definition.keyword', 'keyword.operator.new', 'keyword.operator.expression', 'keyword.operator.logical.python', 'keyword.operator.wordlike'],
    settings: { foreground: '#ab93b5' }
  },
  {
    name: 'Color: seta de função',
    scope: ['storage.type.function.arrow'],
    settings: { foreground: '#a6a6a6' }
  },
  {
    name: 'Color: strings',
    scope: ['string', 'punctuation.definition.string', 'constant.other.symbol', 'support.constant.property-value', 'support.constant.font-name', 'string.regexp constant.other', 'string.regexp constant.other.character-class', 'string.regexp punctuation', 'markup.inline.raw'],
    settings: { foreground: '#8fae8f' }
  },
  {
    name: 'Color: funções, tags e chaves',
    scope: ['entity.name.function', 'support.function', 'variable.function', 'meta.function-call.generic', 'entity.name.tag', 'entity.name.tag.yaml', 'entity.other.attribute-name.class.css', 'entity.other.attribute-name.id.css', 'support.type.property-name.json', 'support.type.property-name.json punctuation.support.type.property-name', 'string.other.link'],
    settings: { foreground: '#8a9fbf' }
  },
  {
    name: 'Color: tipos e classes',
    scope: ['entity.name.type', 'entity.name.class', 'entity.other.inherited-class', 'support.class', 'support.type', 'storage.type.java', 'storage.type.generic.java', 'storage.type.cs', 'storage.type.groovy', 'storage.type.numeric.rust', 'storage.type.primitive.rust'],
    settings: { foreground: '#8fb0b3' }
  },
  {
    name: 'Color: propriedades CSS',
    scope: ['support.type.property-name'],
    settings: { foreground: '#f0f0f0' }
  },
  {
    name: 'Color: números, constantes e escapes',
    scope: ['constant.numeric', 'constant.numeric punctuation', 'punctuation.separator.dot.decimal', 'keyword.other.unit', 'constant.language', 'constant.character.escape', 'constant.character.format.placeholder', 'constant.other.color', 'constant.other.color punctuation'],
    settings: { foreground: '#c9b47c' }
  },
  {
    name: 'Color: títulos em Markdown',
    scope: ['markup.heading', 'markup.heading entity.name', 'markup.heading punctuation.definition.heading'],
    settings: { foreground: '#8a9fbf', fontStyle: 'bold' }
  }
];

const variacoes = [
  {
    nome: 'Oter Soft',
    arquivo: 'oter-soft.json',
    cores: {
      '#0a0a0a': '#141414',
      '#0f0f0f': '#191919',
      '#141414': '#1e1e1e',
      '#1f1f1f': '#292929',
      '#2c2c2c': '#363636',
      '#3b3b3b': '#454545',
      '#5a5a5a': '#646464',
      '#666666': '#707070',
      '#7a7a7a': '#848484',
      '#808080': '#8a8a8a'
    }
  },
  {
    nome: 'Oter OLED',
    arquivo: 'oter-oled.json',
    cores: {
      '#0a0a0a': '#000000',
      '#0f0f0f': '#0a0a0a',
      '#141414': '#101010',
      '#1f1f1f': '#1c1c1c',
      '#2c2c2c': '#2a2a2a'
    }
  },
  { nome: 'Oter Color', arquivo: 'oter-color.json', cores: {}, extras: regrasColor },
  { nome: 'Ocnar', arquivo: 'ocnar.json', claro: true, cores: ocnar },
  {
    nome: 'Ocnar Soft',
    arquivo: 'ocnar-soft.json',
    claro: true,
    cores: {
      ...ocnar,
      '#0a0a0a': '#f0f0f0',
      '#0f0f0f': '#f6f6f6',
      '#141414': '#e7e7e7',
      '#1f1f1f': '#dadada',
      '#2c2c2c': '#cecece',
      '#3b3b3b': '#bababa',
      '#5a5a5a': '#828282',
      '#666666': '#808080',
      '#7a7a7a': '#696969',
      '#808080': '#626262',
      '#a6a6a6': '#4a4a4a'
    }
  },
  {
    nome: 'Ocnar Pure',
    arquivo: 'ocnar-pure.json',
    claro: true,
    cores: {
      ...ocnar,
      '#0a0a0a': '#ffffff',
      '#0f0f0f': '#fafafa',
      '#141414': '#f5f5f5',
      '#1f1f1f': '#e8e8e8',
      '#2c2c2c': '#dcdcdc'
    }
  },
  { nome: 'Ocnar Color', arquivo: 'ocnar-color.json', claro: true, cores: ocnar, extras: regrasColor }
];

module.exports = { variacoes, ajustesClaros };
