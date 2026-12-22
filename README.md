<p align="center">
  <img src="images/capa.png" alt="O mesmo código no Oter Color, escuro, e na Ocnar Color, clara">
</p>

# Oter and Ocnar

Temas minimalistas para o VS Code: fundo limpo, código em tons de cinza e cor só onde ela ajuda.

**Oter** é "preto" ao contrário, sem o P. **Ocnar** é "branco" ao contrário, sem o B.

- **8 temas de cores:** 4 escuros e 4 claros
- **Mais de 1.200 ícones** de arquivos e pastas em cores opacas
- **Sem distração:** o vermelho aparece só em erros e itens removidos

## Temas

| Tema | Fundo | Como é |
|---|---|---|
| **Oter** | `#0a0a0a` | Quase preto, código em cinza |
| **Oter Soft** | `#141414` | Um pouco mais claro e suave |
| **Oter OLED** | `#000000` | Preto puro |
| **Oter Color** | `#0a0a0a` | O Oter com cores opacas no código |
| **Ocnar** | `#fafafa` | Quase branco, código em cinza |
| **Ocnar Soft** | `#f0f0f0` | Um claro com menos brilho |
| **Ocnar Pure** | `#ffffff` | Branco puro |
| **Ocnar Color** | `#fafafa` | A Ocnar com cores opacas no código |

![Os oito temas lado a lado](images/temas.png)

## Ícones

![Ícones de arquivos e pastas em fundo escuro e claro](images/icones.png)

## Como usar

Aperte `Ctrl+Shift+P` e escolha:

- **Preferences: Color Theme** para o tema de cores
- **Preferences: File Icon Theme** e depois **Oter and Ocnar** para os ícones

Para instalar pelo arquivo `.vsix`, use **Extensions: Install from VSIX...** no mesmo menu. No Windows, evite o duplo clique: ele pode abrir o Visual Studio, que é outro programa.

## Cores

Nos temas em cinza, só o brilho muda. Nas versões Color, cada tipo de código tem um tom:

| No código | Oter | Oter Color | Ocnar | Ocnar Color |
|---|---|---|---|---|
| Variáveis | `#f0f0f0` | `#f0f0f0` | `#141414` | `#141414` |
| Palavras-chave | `#a6a6a6` | `#ab93b5` | `#505050` | `#7d5a8a` |
| Strings | `#a6a6a6` | `#8fae8f` | `#505050` | `#417041` |
| Funções | `#f0f0f0` | `#8a9fbf` | `#141414` | `#4a6591` |
| Tipos | `#f0f0f0` | `#8fb0b3` | `#141414` | `#346c71` |
| Números | `#f0f0f0` | `#c9b47c` | `#141414` | `#7a611e` |
| Comentários | `#7a7a7a` | `#7a7a7a` | `#737373` | `#737373` |

## Desenvolvimento

Abra a pasta no VS Code e pressione `F5` para testar. As outras sete versões são geradas a partir de `themes/oter.json`: edite esse arquivo ou `scripts/paletas.js` e rode `npm run temas`.

## Licença e créditos

O projeto usa a licença [MIT](LICENSE), Copyright (c) 2026 Tuewsss.

Os ícones são do [Material Icon Theme](https://github.com/material-extensions/vscode-material-icon-theme), com as cores modificadas. Eles também usam a licença MIT, Copyright (c) 2025 Material Extensions. O texto completo está em [icons/LICENSE.txt](icons/LICENSE.txt).
