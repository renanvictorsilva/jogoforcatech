
  // NOVAS PALAVRAS - PROGRAMAÇÃO
  {word:"JAVASCRIPT",category:"PROGRAMAÇÃO",hint:"Linguagem muito utilizada para criar interações em páginas da internet."},
  {word:"HTML",category:"PROGRAMAÇÃO",hint:"Linguagem utilizada para estruturar páginas da internet."},
  {word:"CSS",category:"PROGRAMAÇÃO",hint:"Tecnologia utilizada para definir cores, fontes e aparência de páginas."},
  {word:"ARRAY",category:"PROGRAMAÇÃO",hint:"Estrutura que permite armazenar vários valores em uma única variável."},
  {word:"LOOP",category:"PROGRAMAÇÃO",hint:"Estrutura que permite repetir instruções automaticamente."},
  {word:"BOOLEANO",category:"PROGRAMAÇÃO",hint:"Tipo de dado que pode assumir verdadeiro ou falso."},
  {word:"INTERFACE",category:"PROGRAMAÇÃO",hint:"Parte de um programa com a qual o usuário interage."},
  {word:"EVENTO",category:"PROGRAMAÇÃO",hint:"Ação que pode acontecer em um programa, como um clique."},
  {word:"PARAMETRO",category:"PROGRAMAÇÃO",hint:"Informação recebida por uma função para realizar uma tarefa."},
  {word:"VARIAVEL",category:"PROGRAMAÇÃO",hint:"Elemento que armazena um valor que pode mudar durante a execução."},

  // NOVAS PALAVRAS - ROBÓTICA
  {word:"LED",category:"ROBÓTICA",hint:"Componente eletrônico que emite luz quando recebe energia."},
  {word:"RESISTOR",category:"ROBÓTICA",hint:"Componente que limita a passagem da corrente elétrica."},
  {word:"BATERIA",category:"ROBÓTICA",hint:"Dispositivo que fornece energia elétrica a um circuito."},
  {word:"MICROCONTROLADOR",category:"ROBÓTICA",hint:"Pequeno computador utilizado para controlar dispositivos eletrônicos."},
  {word:"ENGRENAGEM",category:"ROBÓTICA",hint:"Peça dentada utilizada para transmitir movimento."},
  {word:"AUTONOMO",category:"ROBÓTICA",hint:"Característica de um robô que consegue agir sem controle constante de uma pessoa."},
  {word:"PROGRAMA",category:"ROBÓTICA",hint:"Sequência de instruções que orienta o funcionamento de um robô."},
  {word:"SERVO",category:"ROBÓTICA",hint:"Motor utilizado para controlar posições e movimentos específicos."},
  {word:"FIO",category:"ROBÓTICA",hint:"Elemento utilizado para conectar componentes de um circuito."},
  {word:"PLACA",category:"ROBÓTICA",hint:"Base eletrônica onde podem ser conectados componentes e sensores."},

  // NOVAS PALAVRAS - TECNOLOGIA
  {word:"MONITOR",category:"TECNOLOGIA",hint:"Dispositivo que apresenta imagens e informações do computador."},
  {word:"MEMORIA",category:"TECNOLOGIA",hint:"Componente que armazena dados utilizados pelo computador."},
  {word:"IMPRESSORA",category:"TECNOLOGIA",hint:"Equipamento que transforma documentos digitais em papel."},
  {word:"ROTEADOR",category:"TECNOLOGIA",hint:"Equipamento que distribui a conexão de rede."},
  {word:"BANCODEDADOS",category:"TECNOLOGIA",hint:"Local organizado para armazenar e consultar informações."},
  {word:"APLICATIVO",category:"TECNOLOGIA",hint:"Programa desenvolvido para realizar determinadas tarefas."},
  {word:"SIMULACAO",category:"TECNOLOGIA",hint:"Representação de uma situação real usando um modelo."},
  {word:"INTELIGENCIAARTIFICIAL",category:"TECNOLOGIA",hint:"Tecnologia que permite a sistemas realizar tarefas associadas à inteligência humana."},

  // NOVAS PALAVRAS - INTERNET
  {word:"WEBSITE",category:"INTERNET",hint:"Conjunto de páginas disponíveis em um endereço na internet."},
  {word:"LINK",category:"INTERNET",hint:"Elemento clicável que direciona para outro conteúdo."},
  {word:"NUVEM",category:"INTERNET",hint:"Serviço que permite armazenar arquivos pela internet."},
  {word:"LOGIN",category:"INTERNET",hint:"Processo de entrar em uma conta utilizando identificação."},
  {word:"CYBERBULLYING",category:"INTERNET",hint:"Prática de intimidação e agressão por meios digitais."},
  {word:"FIREWALL",category:"INTERNET",hint:"Sistema de segurança que controla o tráfego de uma rede."},

  // NOVAS PALAVRAS - PENSAMENTO COMPUTACIONAL
  {word:"FLUXOGRAMA",category:"PENSAMENTO COMPUTACIONAL",hint:"Representação visual das etapas de um processo."},
  {word:"SOLUCAO",category:"PENSAMENTO COMPUTACIONAL",hint:"Resposta encontrada para resolver um problema."},
  {word:"ANALISE",category:"PENSAMENTO COMPUTACIONAL",hint:"Etapa de examinar um problema antes de resolvê-lo."},
  {word:"PLANEJAMENTO",category:"PENSAMENTO COMPUTACIONAL",hint:"Organização antecipada das etapas necessárias para realizar uma tarefa."},
  {word:"DECISAO",category:"PENSAMENTO COMPUTACIONAL",hint:"Escolha realizada a partir de uma condição ou situação."},
  {word:"PROBLEMA",category:"PENSAMENTO COMPUTACIONAL",hint:"Desafio que exige raciocínio para encontrar uma solução."},
```

**Observação:** retirei `VARIAVEL` da lista adicional porque ela já existe. Para manter 80 palavras únicas, substitua essa entrada adicional por:

```javascript
{word:"OPERADOR",category:"PROGRAMAÇÃO",hint:"Símbolo utilizado para realizar operações matemáticas ou comparações."},
```

## 2. Substitua a função useHint()

Apague a função antiga e coloque:

<CodeBlock language="javascript" editable>
function useHint() {

  if (hintUsed || wordFinished) return;

  hintUsed = true;

  // Utilizar a dica custa 2 pontos
  wordScore = Math.max(0, wordScore - 2);

  $("hintBtn").disabled = true;
  $("hintBtn").style.opacity = "0.4";

  // Revelar a primeira letra
  const firstLetter = currentWord.word[0];

  if (!guessed.includes(firstLetter)) {
    guessed.push(firstLetter);
  }

  $("hint").textContent =
    "DICA EXTRA: A palavra começa com a letra " +
    firstLetter + ".";

  renderWord();
  renderKeyboard();
  updatePotential();

  // Verificar se a dica completou a palavra
  const won = [...currentWord.word].every(letter =>
    guessed.includes(letter)
  );

  if (won) {
    finishWord(true);
  }
}
