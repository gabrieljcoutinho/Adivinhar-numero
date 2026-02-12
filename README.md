# Jogo de Adivinhação: O Número Secreto

Este projeto é uma aplicação interativa desenvolvida em JavaScript puro (Vanilla JS), onde o usuário deve desafiar sua sorte e lógica para descobrir um número gerado aleatoriamente pelo sistema.

---

## 🎮 O Projeto

O jogo apresenta uma interface moderna e responsiva, focada na experiência do usuário. Quando o jogador acerta o número, a interface é atualizada dinamicamente para exibir a tela de vitória, utilizando elementos visuais como troféus e ilustrações temáticas.

---

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Descrição |
| :--- | :--- |
| **HTML5** | Estruturação semântica da página e containers de feedback. |
| **CSS3** | Estilização avançada com Google Fonts (Chakra Petch e Inter). |
| **JavaScript** | Lógica do jogo, geração de números aleatórios e manipulação do DOM. |

---

## 📂 Estrutura de Arquivos

* `index.html`: Contém a estrutura da tela de sucesso e importação de fontes.
* `style.css`: Define a identidade visual, cores personalizadas e responsividade.
* `app.js`: Responsável pela mecânica do jogo (comparação de valores e contagem de tentativas).
* `img/`: Diretório que armazena os ativos visuais (robô, troféu, etc).

---

## 🎨 Destaques do Layout

* **Tipografia**: Uso das fontes `Chakra Petch` para títulos e `Inter` para textos de leitura.
* **Componentização**: Estrutura de classes baseada em blocos para facilitar a manutenção do CSS.
* **Feedback Visual**: Destaque de cores (`texto-azul`) para enfatizar o sucesso do jogador.

---

## 🚀 Como Executar

1. Faça o clone ou download deste repositório.
2. Certifique-se de que a pasta `img` contenha os arquivos `robot.png` e `trophy.png`.
3. Abra o arquivo `index.html` em qualquer navegador.

---

## 🧠 Lógica Implementada (JS)

Embora o HTML foque no resultado, o script `app.js` gerencia:
1. A geração de um número pseudo-aleatório.
2. A validação do input do usuário.
3. A troca de classes ou conteúdos para exibir a mensagem: *"Você descobriu o número secreto!"*.

---


---

## 📄 Licença

Este projeto é livre para fins de estudo e prática de desenvolvimento web front-end.
