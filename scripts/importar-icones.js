// Traz os ícones do Material Icon Theme (licença MIT) em tons opacos.
// Uso: node scripts/importar-icones.js <pasta da extensão pkief.material-icon-theme-X.Y.Z>
const fs = require('fs');
const path = require('path');

const origem = process.argv[2];
if (!origem || !fs.existsSync(path.join(origem, 'dist', 'material-icons.json'))) {
  throw new Error('Informe a pasta da extensão Material Icon Theme.');
}

const pastaIcones = path.join(__dirname, '..', 'icons');
const destino = path.join(pastaIcones, 'svg');

// Intensidade das cores: a paleta do Oter fica perto de 0.05.
const SATURACAO = 0.42;
const SATURACAO_MAXIMA = 0.07;

const paraLinear = v => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const paraSrgb = v => (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055);

// Muda a cor em OKLab, que separa bem brilho, tom e intensidade.
function opaca(hex) {
  let h = hex.slice(1);
  if (h.length < 6) h = [...h].map(c => c + c).join('');
  const [r, g, b] = [0, 2, 4].map(i => paraLinear(parseInt(h.slice(i, i + 2), 16) / 255));

  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  let L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  let A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  let B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;

  const intensidade = Math.hypot(A, B);
  if (intensidade > 0.02) {
    // Cores vivas ficam em brilho médio, para aparecer em fundo escuro e claro.
    if (L < 0.62) L = 0.62 - (0.62 - L) * 0.5;
    if (intensidade > 0.08) L = Math.min(L, 0.76);
    const fator = Math.min(intensidade * SATURACAO, SATURACAO_MAXIMA) / intensidade;
    A *= fator;
    B *= fator;
  }

  const l2 = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3;
  const m2 = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3;
  const s2 = (L - 0.0894841775 * A - 1.291485548 * B) ** 3;
  const rgb = [
    4.0767416621 * l2 - 3.3077115913 * m2 + 0.2309699292 * s2,
    -1.2684380046 * l2 + 2.6097574011 * m2 - 0.3413193965 * s2,
    -0.0041960863 * l2 - 0.7034186147 * m2 + 1.707614701 * s2
  ].map(v => Math.round(paraSrgb(Math.min(1, Math.max(0, v))) * 255).toString(16).padStart(2, '0'));
  return '#' + rgb.join('') + h.slice(6);
}

const tema = JSON.parse(fs.readFileSync(path.join(origem, 'dist', 'material-icons.json'), 'utf8'));
fs.rmSync(destino, { recursive: true, force: true });
fs.mkdirSync(destino, { recursive: true });

for (const icone of Object.values(tema.iconDefinitions)) {
  const nome = path.basename(icone.iconPath);
  const svg = fs.readFileSync(path.join(origem, 'icons', nome), 'utf8');
  // Ignora referências internas do SVG, como url(#a) e href="#a".
  const novo = svg.replace(/(?<!url\(|href=")#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\b/gi, opaca);
  fs.writeFileSync(path.join(destino, nome), novo);
  icone.iconPath = `./svg/${nome}`;
}

delete tema.options;
fs.writeFileSync(path.join(pastaIcones, 'icones.json'), JSON.stringify(tema) + '\n');

const { version } = JSON.parse(fs.readFileSync(path.join(origem, 'package.json'), 'utf8'));
const licenca = fs.readFileSync(path.join(origem, 'LICENSE.txt'), 'utf8').trim();
fs.writeFileSync(path.join(pastaIcones, 'LICENSE.txt'), `Ícones do Material Icon Theme ${version}, com as cores modificadas pelo Oter and Ocnar.
https://github.com/material-extensions/vscode-material-icon-theme
Fontes citadas pelo projeto original: Material Design Icons (pictogrammers.com) e Material Symbols (fonts.google.com/icons).

${licenca}
`);
console.log(`Ícones importados: ${Object.keys(tema.iconDefinitions).length} (Material Icon Theme ${version})`);
