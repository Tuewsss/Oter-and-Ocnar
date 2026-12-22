// Gera as outras versões a partir do tema principal, themes/oter.json.
// Para mudar uma cor, edite o tema principal ou scripts/paletas.js e rode: npm run temas
const fs = require('fs');
const path = require('path');
const { variacoes, ajustesClaros } = require('./paletas');

const pasta = path.join(__dirname, '..', 'themes');
const principal = fs.readFileSync(path.join(pasta, 'oter.json'), 'utf8');

// Troca tudo de uma vez e preserva a transparência (os dois últimos dígitos de #rrggbbaa).
function trocarCores(tema, cores) {
  return tema.replace(/#[0-9a-f]{6}(?=(?:[0-9a-f]{2})?")/gi, cor => cores[cor.toLowerCase()] || cor);
}

// As regras extras entram no fim da lista, para valer sobre as do tema principal.
function adicionarRegras(tema, regras) {
  const linhas = regras.map(regra => ',\n    ' + JSON.stringify(regra)).join('');
  return tema.replace(/\s*\]\s*\}\s*$/, fim => linhas + fim);
}

function ajustarParaClaro(tema) {
  tema = tema.replace('"type": "dark"', '"type": "light"');
  for (const [chave, cor] of Object.entries(ajustesClaros)) {
    const trecho = new RegExp(`("${chave.replace(/\./g, '\\.')}": ")#[0-9a-f]+`, 'i');
    if (!trecho.test(tema)) throw new Error(`A cor "${chave}" não existe no tema principal.`);
    tema = tema.replace(trecho, `$1${cor}`);
  }
  return tema;
}

for (const { nome, arquivo, cores, claro, extras = [] } of variacoes) {
  let tema = adicionarRegras(principal, extras);
  tema = trocarCores(tema, cores).replace('"name": "Oter"', `"name": "${nome}"`);
  if (claro) tema = ajustarParaClaro(tema);

  const lido = JSON.parse(tema);
  if (lido.name !== nome || lido.type !== (claro ? 'light' : 'dark')) {
    throw new Error(`O tema principal precisa se chamar "Oter" e ser "dark" para gerar "${nome}".`);
  }

  fs.writeFileSync(path.join(pasta, arquivo), tema);
  console.log(`${nome}: themes/${arquivo}`);
}
