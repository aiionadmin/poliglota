# Poliglota

Aplicativo web, em português, para estudar **inglês, espanhol, francês, japonês e mandarim** do nível A1 ao C2.

- **Plano de hoje**: roteiro diário de 1 hora (revisão, lições, palavras, leitura e conversa) com cronômetro de estudo e estimativa de horas até a fluência.
- **Trilha de lições curtas**: 6 níveis × 12 unidades × 5 lições por idioma (palavras, gramática, frases e revisão), com vidas, XP e ofensiva.
- **Exercícios**: múltipla escolha, pares, ouvir e escolher, digitar, montar a frase, ditado e, em mandarim, escrever o caractere traço a traço.
- **Leituras e diálogos**: 36 textos graduados por idioma, com áudio frase a frase, tradução opcional, compreensão e ditado.
- **Dicionário de A a Z**: as 2.500 palavras mais usadas de cada idioma mais o vocabulário do curso, com busca e blocos de estudo de 10 palavras.
- **Revisão espaçada**: flashcards em intervalos de 1, 3, 7, 16, 35 e 90 dias.
- **Gramática e verbos**: toda a gramática do curso para consulta, conjugações (espanhol, francês), tempos, irregulares e phrasal verbs (inglês), formas verbais e adjetivos (japonês), estruturas e classificadores (mandarim), com treinos.
- **Escrita**: alfabeto, sons e sinais, regras de ortografia e modelos de texto; hiragana, katakana, kanji e hanzi com ordem dos traços; radicais; pinyin e tons; ditados e treinos de leitura.
- **Áudio**: escolhe a melhor voz instalada no aparelho (ajustável no Perfil), com reprodução lenta.
- **Lições sob demanda**: lições e leituras novas geradas por tema, disponíveis quando a página roda dentro do Claude.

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
| `data/<idioma>-<nível>.js`, `-x.js` | Unidades do curso (1–6 e 7–12) |
| `data/read-<idioma>-<n>.js` | Leituras graduadas |
| `data/dict-<idioma>-<n>.js` | Dicionário de frequência |
| `strokes/` | Ordem dos traços, gerada por `tools/build-strokes.js` |
| `lib/` | Hanzi Writer |
| `tools/` | Validadores de conteúdo e gerador de traços |

## Créditos e licenças

- Traços de kana e kanji: [KanjiVG](https://kanjivg.tagaini.net), © Ulrich Apel, CC BY-SA 3.0. Os arquivos `strokes/ja-*.json` derivam desse trabalho e seguem a mesma licença.
- Traços de hanzi: [Make Me a Hanzi](https://github.com/skishore/makemeahanzi) via `hanzi-writer-data` (Arphic Public License).
- [Hanzi Writer](https://hanziwriter.org), MIT.
