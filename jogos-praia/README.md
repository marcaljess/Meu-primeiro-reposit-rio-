# Jogos da Praia

Dezenove jogos em um único arquivo, `jogos-da-praia.html`, que funciona sem internet.

- **Destaque:** Blocos, de encaixar peças que caem.
- **Só:** Palavra, Paciência, Cuidado, siri!, 2048, Caça-palavras e Maré.
- **Para quebrar a cabeça:** Solta o barco, Enguias, Enigmas, Sucos, Sudoku e Lanternas.
- **Com a turma:** Impostor, Mímica, Quiz, Batalha Naval, Memória e Placar.

## Como abrir

- **Android:** baixe o arquivo, abra o app Arquivos, toque nele em Downloads e escolha o Chrome.
- **Notebook:** baixe o arquivo e dê dois cliques.

Teste em modo avião antes de viajar. Não faz parte da rifa e não depende dela.

## Como mudar

Edite os arquivos em `src/` e rode `node montar.mjs`, que junta tudo de novo no arquivo final.
Palavras, perguntas e mímicas ficam em `src/conteudo.js`. Os níveis de Solta o barco vêm de `node gerar-marina.mjs`. Não edite `jogos-da-praia.html` direto.

## Créditos

Fontes Bowlby One e Rubik, licença OFL (textos em `src/fontes/`).
`src/dicionario.txt` foi derivado dos dados do [wordfreq](https://github.com/rspeer/wordfreq), de Robyn Speer, licença CC BY-SA 4.0.
