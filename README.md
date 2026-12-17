# Quiz simples

Quiz de múltipla escolha sobre geografia e natureza, em JavaScript puro. As perguntas estão em inglês.

![Tela do quiz com uma resposta corrigida](docs/preview.png)

## O que ele faz

- Mostra uma pergunta por vez, com barra de progresso
- Corrige na hora e revela a resposta certa quando você erra
- Mostra a pontuação no final e permite recomeçar
- Funciona com o teclado e no celular

## Correção importante

O botão "Next" recebia um novo evento de clique a cada resposta. A partir da segunda pergunta, um clique avançava mais de uma vez e pulava perguntas. Agora o evento é registrado uma única vez.

## Como rodar

Abra o `index.html` no navegador. Não precisa instalar nada.

## Como mudar as perguntas

Edite a lista `questions`, no início do `script.js`. Cada pergunta tem um texto e suas respostas, com `correct: true` na certa.

## Tecnologias

HTML, CSS e JavaScript.
