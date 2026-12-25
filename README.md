# Poliglota

Aplicativo web, em português, para estudar **inglês, espanhol, francês, japonês e mandarim** do nível A1 ao C2.

- **Trilha de lições curtas**: 6 níveis × 6 unidades × 5 lições por idioma (palavras, gramática, frases e revisão), com vidas, XP, ofensiva e meta diária.
- **Exercícios**: múltipla escolha, pares, ouvir e escolher, digitar, montar a frase e, em mandarim, escrever o caractere traço a traço.
- **Dicionário de frequência**: as 2.500 palavras mais usadas de cada idioma, com busca e blocos de estudo de 10 palavras.
- **Revisão espaçada**: flashcards em intervalos de 1, 3, 7, 16, 35 e 90 dias.
- **Escrita**: hiragana, katakana, kanji e hanzi com ordem dos traços; guia de pinyin e tons; guias de pronúncia.
- **Tutor de conversação**: disponível quando a página roda dentro do Claude.

## Como rodar

Não há build. Sirva a pasta com qualquer servidor estático:

```bash
python3 -m http.server 8000
```

Depois abra `http://localhost:8000`. Também funciona no GitHub Pages (Settings → Pages → branch `main`, pasta raiz).

O progresso fica no `localStorage` do navegador.

## Estrutura

| Pasta | Conteúdo |
|---|---|
| `index.html`, `css/`, `js/` | O app (JavaScript puro, sem dependências de build) |
| `data/<idioma>-<nível>.js` | Unidades do curso |
| `data/dict-<idioma>-<n>.js` | Dicionário de frequência |
| `strokes/` | Ordem dos traços, gerada por `tools/build-strokes.js` |
| `lib/` | Hanzi Writer |
| `tools/` | Validadores de conteúdo e gerador de traços |

## Créditos e licenças

- Traços de kana e kanji: [KanjiVG](https://kanjivg.tagaini.net), © Ulrich Apel, CC BY-SA 3.0. Os arquivos `strokes/ja-*.json` derivam desse trabalho e seguem a mesma licença.
- Traços de hanzi: [Make Me a Hanzi](https://github.com/skishore/makemeahanzi) via `hanzi-writer-data` (Arphic Public License).
- [Hanzi Writer](https://hanziwriter.org), MIT.
