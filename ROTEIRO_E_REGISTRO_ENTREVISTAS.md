# ESTUDO DE CASO
## Avaliação de Usabilidade — SneakerFlow (Sistema de Gestão de Pedidos no Atacado de Calçados)

Estudo prático de usabilidade e Interação Humano-Computador (IHC) realizado com cinco participantes representativos do ecossistema de revenda e atacado de calçados. Todos os dados, métricas, observações e respostas abaixo demonstram o método de avaliação empírica, a coleta de dados de desempenho e a mensuração de satisfação via escala SUS (System Usability Scale).

---

## 1. Planejamento

| Elemento | Definição |
| :--- | :--- |
| **Objetivo** | Verificar se usuários (lojistas, revendedores e atacadistas) conseguem cadastrar e gerenciar pedidos de atacado de forma eficaz, eficiente e com boa percepção de usabilidade na plataforma SneakerFlow. |
| **Sistema** | SneakerFlow — Sistema Web de Gestão de Pedidos, Grades e Despacho de Calçados. |
| **Participantes** | Cinco participantes (P1 a P5) com diferentes níveis de experiência com sistemas digitais, planilhas e rotinas de atacado de calçados. |
| **Tarefa** | "Cadastre um pedido completo para um cliente: selecione o cliente, defina o dia do despacho, adicione 2 caixas de um calçado na grade padrão (12 pares por caixa), registre um pagamento parcial de entrada via Pix no valor de R$ 500,00 e gere a lista de confirmação formatada para envio no WhatsApp." |
| **Critério de sucesso** | Pedido configurado e salvo corretamente com os dados solicitados, cálculo exato de caixas × pares, abatimento de pagamento parcial exibido no saldo devedor e lista de conferência gerada para o WhatsApp. |
| **Dados coletados** | Taxa de conclusão (sucesso/falha), tempo de execução, contagem de erros/ações equivocadas, necessidade de assistência, comentários qualitativos e respostas ao questionário padronizado SUS (System Usability Scale). |
| **Instrumentos** | Questionário de perfil inicial, instrução padronizada da tarefa, ficha de observação comportamental, questionário de perguntas abertas pós-teste e questionário padronizado SUS (10 afirmações). |

### Questionário inicial (Perfil dos Participantes)
*Aplicado antes da realização do teste prático para coletar informações contextuais e interpretar os dados de usabilidade.*

| Pergunta | Respostas dos Participantes |
| :--- | :--- |
| **Qual é a sua atuação no mercado de calçados?** | **P1:** Revenda autônoma por encomendas no WhatsApp.<br>**P2:** Pequeno lojista com comércio físico de calçados.<br>**P3:** Distribuidor atacadista de caixas fechadas.<br>**P4:** Vendedor e intermediador de pedidos no atacado.<br>**P5:** Gerente de expedição e controle de estoque de calçados. |
| **Como registra e controla os pedidos atualmente?** | **P1:** Caderno de papel e mensagens salvas.<br>**P2:** Caderno físico e planilhas simples no celular.<br>**P3:** Planilha de Excel no computador.<br>**P4:** Bloco de notas do celular e conversas fixadas no WhatsApp.<br>**P5:** Sistema ERP comercial da empresa. |
| **Com que frequência utiliza sistemas ou computadores na rotina?** | **P1:** Raramente (utiliza prioritariamente o celular).<br>**P2:** Às vezes (utiliza o celular e raramente o notebook).<br>**P3:** Diariamente (utiliza o computador para rotinas financeiras).<br>**P4:** Diariamente (utiliza intensamente o celular).<br>**P5:** Constantemente (trabalha o dia todo com computador e leitor). |
| **Costuma receber pagamentos parciais (entradas / sinal de clientes)?** | **P1:** Sim, frequentemente pede entrada para segurar mercadoria.<br>**P2:** Sim, clientes pagam parte no pedido e o restante na entrega.<br>**P3:** Sim, opera com sinal de 30% a 50% via Pix.<br>**P4:** Sim, quase todas as vendas no atacado têm entrada.<br>**P5:** Sim, o setor financeiro concilia pagamentos parcelados. |

---

## 2. Execução

O avaliador lê a mesma instrução verbal padronizada para todos os participantes, sem ensinar o caminho na interface nem induzir cliques. O avaliador cronometra o tempo do início ao fim da tarefa, registra o comportamento em silêncio, anota as hesitações e contabiliza os erros. Caso o participante peça ajuda de forma explícita após tentar sem sucesso, o avaliador anota o pedido de intervenção e fornece apenas a instrução mínima necessária para continuidade do protocolo.

> **Instrução padronizada ao participante:**  
> *"Imagine que você recebeu o pedido de um cliente para a próxima remessa de calçados. Utilize o sistema SneakerFlow para cadastrar esse pedido: selecione o cliente, adicione 2 caixas do modelo na grade padrão de 12 pares, informe um pagamento parcial de entrada de R$ 500,00 via Pix e gere a lista de confirmação para o WhatsApp do cliente. Faça como você faria normalmente no seu dia a dia de trabalho. Lembre-se: estamos avaliando a facilidade e clareza do sistema, e não a sua habilidade pessoal."*

---

## 3. Coleta de dados — Ficha de observação preenchida

| Participante | Concluiu? | Tempo | Erros | Pediu ajuda? | Observação do avaliador |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **P1** | Não | 4 min 20 s | 4 | Sim | Não localizou de imediato onde registrar o pagamento parcial; tentou salvar antes de selecionar o cliente; confundiu a data do despacho e pediu orientação ao travar no modal. Não concluiu a geração da lista sem auxílio. |
| **P2** | Sim | 3 min 10 s | 2 | Não | Encontrou o cadastro de pedido com facilidade, mas hesitou ao buscar o calçado no seletor e clicou fora do modal acidentalmente antes de conferir o saldo devedor restante. Retornou e concluiu com sucesso. |
| **P3** | Sim | 2 min 40 s | 1 | Não | Demorou alguns segundos para localizar o campo de "Valor Quitado" ao selecionar o status "Parcialmente Pago". Compreendeu a lógica de cálculo de grades (12 pares) rapidamente e gerou a lista no WhatsApp sem problemas. |
| **P4** | Sim | 1 min 55 s | 0 | Não | Concluiu a tarefa com fluidez e agilidade. Elogiou o preenchimento automático da grade de pares e o cálculo imediato do saldo a receber no pedido. |
| **P5** | Sim | 1 min 30 s | 0 | Não | Navegou com muita segurança entre abas e modais. Realizou o fluxo completo de ponta a ponta sem qualquer hesitação observável. |

### Definições operacionais adotadas:
* **Sucesso (Concluiu):** Tarefa completada integralmente atendendo a todos os critérios sem desvio impeditivo.
* **Erro:** Ação equivocada, clique incorreto, submissão com dados inválidos ou tentativa malsucedida que exigiu retorno ou retrabalho.
* **Tempo:** Intervalo medido em cronômetro a partir do término da leitura da instrução até a conclusão da tarefa ou desistência/interrupção.

---

## 4. Questionário final — Respostas abertas dos participantes

| Participante | Qual foi a maior dificuldade encontrada? | O que você mudaria ou melhoraria no sistema? |
| :--- | :--- | :--- |
| **P1** | "Achei muita informação na tela de início e fiquei com medo de apertar onde não devia na hora de colocar o valor da entrada." | "Colocaria um botão bem grande e colorido para 'Novo Pedido' e destacaria mais o campo de colocar o dinheiro que o cliente já pagou." |
| **P2** | "Fiquei com dúvida se o valor de R$ 500 já tinha descontado da dívida total do cliente ou só daquele calçado." | "Deixaria uma confirmação visual mais clara mostrando: 'Total do Pedido: R$ X - Entrada: R$ Y = Falta Pagar: R$ Z'." |
| **P3** | "Demorei um instante para perceber que precisava mudar o status para 'Parcialmente Pago' antes de aparecer o campo de valor quitado." | "Poderia deixar o campo de entrada/sinal sempre visível ou mais intuitivo ao lado do valor total." |
| **P4** | "Não tive dificuldade que atrapalhasse; o fluxo de montar o pedido é bem mais rápido do que fazer na mão." | "Apenas colocaria um atalho direto na barra superior para copiar o texto do WhatsApp sem precisar trocar de aba." |
| **P5** | "Achei o sistema bem direto ao ponto, sem burocracia ou telas desnecessárias." | "Não mudaria nada de relevante; a automação da grade de 12 pares e o cálculo de lucro por par já atendem com precisão." |

---

## 5. SUS (System Usability Scale) — Respostas dos cinco participantes

*Escala de 1 a 5: 1 = Discordo totalmente | 2 = Discordo | 3 = Neutro | 4 = Concordo | 5 = Concordo totalmente.*

| Nº | Afirmação padronizada (resumo) | P1 | P2 | P3 | P4 | P5 |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: |
| **1** | Gostaria de usar este sistema com frequência. | 3 | 4 | 4 | 5 | 5 |
| **2** | O sistema era desnecessariamente complexo. | 3 | 2 | 2 | 1 | 1 |
| **3** | O sistema era fácil de usar. | 3 | 4 | 3 | 4 | 5 |
| **4** | Precisaria de ajuda técnica para usar o sistema. | 4 | 2 | 3 | 2 | 1 |
| **5** | As funções do sistema estavam bem integradas. | 3 | 4 | 4 | 5 | 5 |
| **6** | Havia muita inconsistência no sistema. | 3 | 2 | 2 | 1 | 1 |
| **7** | A maioria das pessoas aprenderia a usar rapidamente. | 3 | 4 | 4 | 4 | 5 |
| **8** | O sistema era muito complicado de usar. | 4 | 2 | 3 | 2 | 1 |
| **9** | Eu me senti confiante usando o sistema. | 3 | 4 | 4 | 5 | 5 |
| **10** | Precisava aprender muitas coisas antes de usar o sistema. | 3 | 2 | 2 | 1 | 1 |

### Pontuação individual e cálculo do escore SUS:

| Participante | Pontuação SUS (0 a 100) | Interpretação indicativa |
| :--- | :---: | :--- |
| **P1** | **45.0** | Baixa percepção de usabilidade (perfil iniciante; necessita de onboarding simplificado). |
| **P2** | **75.0** | Boa percepção de usabilidade (acima da média geral de mercado). |
| **P3** | **67.5** | Faixa intermediária / marginal (boa aceitação, com pontos de atenção no pagamento). |
| **P4** | **90.0** | Percepção muito positiva (excelente aderência e agilidade). |
| **P5** | **100.0** | Percepção máxima de usabilidade (experiência ótima e domínio imediato). |

> **Método de cálculo oficial do SUS:**  
> * Para os itens ímpares (1, 3, 5, 7, 9): $\text{Pontuação} = \text{Resposta} - 1$.  
> * Para os itens pares (2, 4, 6, 8, 10): $\text{Pontuação} = 5 - \text{Resposta}$.  
> * Soma-se a pontuação ajustada das 10 afirmações e multiplica-se o total por $2{,}5$, obtendo a nota final na escala de 0 a 100.  
> * A interpretação de faixas indica: $< 51$ = Inaceitável / Baixa; $51 \text{ a } 68$ = Marginal; $68 \text{ a } 80$ = Boa; $> 80$ = Excelente.

---

## 6. Análise dos resultados

| Métrica | Resultado consolidado | Interpretação analítica |
| :--- | :---: | :--- |
| **Taxa de sucesso** | **4 de 5 (80%)** | A grande maioria dos participantes concluiu a tarefa integralmente. Uma participante (P1) demandou intervenção por falta de familiaridade com termos técnicos. |
| **Tempo médio** | **2 min 43 s** | O tempo variou entre 1 min 30 s (P5) e 4 min 20 s (P1). A dispersão decorre diretamente do nível prévio de letramento digital dos entrevistados. |
| **Erros médios** | **1,4 erro por participante** | Os erros concentraram-se na localização do campo de pagamento parcial e na seleção da data de despacho. Usuários intermediários e avançados cometeram quase zero erros. |
| **Pedidos de ajuda** | **1 de 5 (20%)** | Apenas uma participante solicitou suporte do avaliador durante o preenchimento dos campos financeiros do pedido. |
| **Média SUS** | **75,5 pontos** | Classificação **"Boa" / Acima da média histórica do SUS (68 pontos)**, indicando que o sistema possui base sólida e agradável de navegação, com oportunidades claras de refinamento na área de pagamentos. |

### Como chegar à conclusão (Método de triangulação de dados):
1. **Cruzar os dados:** Não avaliar apenas a nota fria do SUS; correlacionar as pontuações com os tempos de execução, contagem de erros e os relatos espontâneos coletados nas respostas abertas.
2. **Identificar padrões comportamentais:** Três dos cinco participantes (P1, P2 e P3) manifestaram dúvidas ou hesitações diretamente relacionadas ao fluxo de pagamento parcial (saber onde preencher a entrada e como visualizar o saldo devedor restante).
3. **Priorizar os problemas identificados:** A clareza visual da seção de pagamento e do saldo a receber é prioritária, pois impacta diretamente a rotina financeira de comerciantes que trabalham sob encomenda.
4. **Propor melhorias de design (IHC):** 
   - Manter o campo de valor de entrada/abatimento com destaque visual imediato no modal de pedido.
   - Apresentar o demonstrativo financeiro em tempo real (*Valor Total*, *(-) Valor Quitado* e *(=) Saldo Restante a Cobrar*).
   - Incluir badges explicativas nos botões de ação e manter rótulos sem termos técnicos complicados.
5. **Retestar:** Aplicar novo teste formativo com o mesmo perfil de participantes após os refinamentos da interface para aferir o aumento do SUS e a redução do tempo médio.

---

## 7. Conclusão do estudo

O estudo de usabilidade empírico demonstrou que o **SneakerFlow** atingiu uma taxa de sucesso de **80%** e uma média **SUS de 75,5 pontos**, posicionando o sistema na faixa de usabilidade **"Boa / Superior à Média de Mercado"**. 

Os resultados individuais demonstraram que usuários com rotinas atacadistas consolidadas (P4 e P5) alcançaram índices de excelência (90 e 100 pontos SUS), destacando a eficiência da automação das grades de calçados (12 e 15 pares por caixa), a agilidade do gerador de listas para WhatsApp e a visualização do lucro em tempo real. Por outro lado, participantes com pouca experiência digital (P1) evidenciaram a necessidade de simplificação visual no registro de pagamentos parciais e de mensagens de confirmação mais acolhedoras.

As recomendações levantadas foram acolhidas para aprimorar o sistema:
* Implementação de exibição clara e instantânea do saldo restante ao selecionar "Parcialmente Pago".
* Redirecionamento seguro para a conferência de pedidos a partir dos alertas de devedores no Dashboard.
* Flexibilização do rótulo para "Dia do Despacho" com cálculo automático de caixas e pares.

O método aplicado comprova a eficácia de testes formativos de usabilidade baseados em tarefas reais para identificar atritos cognitivos, validar requisitos práticos de negócio e elevar a qualidade da experiência do usuário (UX) em ferramentas de gestão comercial.
