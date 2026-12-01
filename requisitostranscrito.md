# Levantamento de Requisitos e Transcrição da Entrevista

**Projeto:** SneakerFlow — Sistema de Gestão de Vendas e Despacho de Calçados  
**Profissional Entrevistada:** Lauriene Kelly  
**Atuação:** Gestão comercial e distribuição de calçados  
**Tipo de Documento:** Registro formal e transcrição do levantamento de necessidades reais

---

## 1. Contextualização e Problema Relatado

Durante o processo de levantamento de requisitos, foi realizada uma entrevista com a profissional **Lauriene Kelly**, que buscava solucionar gargalos operacionais enfrentados diariamente na gestão de suas vendas e distribuição de calçados.

Conforme relatado pela entrevistada, grande parte das atividades comerciais e administrativas era conduzida de forma manual ou por meio de uma ferramenta excessivamente simples, o que tornava a rotina cansativa e pouco confiável. Com o crescimento do volume de pedidos, o acúmulo de informações — como modelos, variações de cores, fábricas fornecedoras, valores a cobrar e dados de despacho — deixava de caber no controle mental ou em anotações isoladas, gerando **sobrecarga, esquecimentos, envios equivocados de mercadorias e retrabalho operacional**.

Diante desse cenário, surgiu a necessidade de desenvolver uma plataforma mais completa e centralizada, capaz de automatizar o fluxo desde o cadastro do produto até o envio das informações de pagamento e etiquetas ao cliente.

---

## 2. Transcrição Literal da Entrevista

> *"Então, o sistema que a gente está procurando é um sistema mais completo, porque a gente trabalhava com um sistema aqui antes, só que ele era muito simples, não dava para colocar muitas informações. Então a gente precisava de um sistema no qual a gente pudesse colocar foto dos produtos, vincular as fábricas que eu compro esses produtos, né, para ficar cadastrado também o fornecedor, ranking de vendas desses modelos, cadastro de clientes, no qual, quando ele fizesse o pedido e finalizasse, já teria a chave Pix para enviar direto para o WhatsApp para o cliente fazer o pagamento, né? E também tem que ser de fácil acesso do sistema, onde uma pessoa mais jovem consegue cadastrar um pedido, uma pessoa mais velha, que seja bem claro o sistema, não seja um sistema difícil, né? E que tenha também a impressão de etiquetas Zebra, que a gente mande direto para a impressão também para facilitar. Então esses seriam os principais requisitos aqui que a gente está procurando nesse novo sistema.."*

---

## 3. Requisitos Levantados a partir da Entrevista

Com base na fala da profissional **Lauriene Kelly** e nos problemas operacionais relatados, foram definidos os seguintes requisitos funcionais para o sistema **SneakerFlow**:

| Código | Requisito Funcional | Descrição da Necessidade |
| :---: | :--- | :--- |
| **RF01** | **Cadastro de Produtos com Fotos e Variações** | Permitir o cadastro de modelos de calçados com upload de imagens reais, organização por variações de cor, controle de custo por par e definição de grades padrão ou especiais. |
| **RF02** | **Vínculo de Fábricas / Fornecedores** | Vincular cada modelo às fábricas onde a mercadoria é adquirida para revenda, mantendo histórico de custo de compra e contato do fornecedor para cálculo automático do lucro. |
| **RF03** | **Gestão Completa de Pedidos e Despachos** | Centralizar o registro de pedidos com cliente, data de despacho, itens por caixa/grade e acompanhamento de status de entrega, evitando esquecimentos e envios errados causados pelo controle manual. |
| **RF04** | **Dados de Pagamento e Integração com Pix** | Armazenar os dados de pagamento da distribuidora (chave Pix e nome do titular) e controlar pagamentos totais, pendentes ou parciais, reduzindo falhas na cobrança. |
| **RF05** | **Envio Direto de Resumo ao Cliente (WhatsApp)** | Gerar automaticamente a lista formatada do pedido com itens, valores totais e dados do Pix pronta para copiar ou enviar diretamente no WhatsApp do cliente. |
| **RF06** | **Impressão de Etiquetas de Envio** | Disponibilizar módulo dedicado para preenchimento rápido e impressão/exportação de etiquetas térmicas (padrão Zebra) a partir dos dados do pedido, com destinatário, destino e volumes. |
| **RF07** | **Ranking de Modelos Mais Vendidos e Painel Financeiro** | Exibir no painel principal (Dashboard) um ranking dos calçados mais vendidos por período, além de indicadores de faturamento, valores a receber e lucro líquido. |

---

## 4. Síntese do Levantamento

A entrevista evidenciou que o sistema anterior utilizado na distribuidora não supria a complexidade da operação atacadista, obrigando a profissional a manter controles paralelos e exaustivos manualmente. Os requisitos elicitados garantem que o **SneakerFlow** atue diretamente na eliminação do retrabalho, na prevenção de erros de despacho e na agilidade do atendimento ao cliente final.
