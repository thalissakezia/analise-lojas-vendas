# Análise de vendas de 4 lojas: qual vender?

Comparo faturamento, categorias, avaliação de clientes, frete e geografia de quatro lojas para recomendar ao dono qual delas vender. Desafio de Data Science da Alura (Oracle Next Education).

**[Abrir o notebook no Google Colab](https://colab.research.google.com/github/thalissakezia/analise-lojas-vendas/blob/main/AluraStoreBr.ipynb)**: roda no navegador, sem instalar nada.

## Resultado

**Recomendação: vender a Loja 4.** Ela tem o menor faturamento e avaliação abaixo da média; o frete mais barato não compensa.

| Loja | Faturamento (% do total) | Avaliação média | Frete médio |
|------|--------------------------|-----------------|-------------|
| Loja 1 | 26,2% | 79,5% | R$ 34,69 |
| Loja 2 | 25,3% | 80,7% | R$ 33,62 |
| Loja 3 | 24,9% | 81,0% | R$ 33,07 |
| Loja 4 | 23,6% | 79,9% | R$ 31,28 |

- A Loja 1 lidera em faturamento; a Loja 3, em satisfação.
- O mix de categorias e as cidades atendidas são parecidos nas quatro lojas, então não explicam a diferença.

## O que este projeto mostra

- **Indicadores de negócio:** faturamento, participação, ticket de frete e satisfação, lado a lado por unidade.
- **Preparação dos dados:** quatro bases (uma por loja) carregadas, conferidas e consolidadas com pandas.
- **Da análise à decisão:** cada seção termina com uma conclusão parcial, e o relatório final traz uma recomendação objetiva.
- **Visualização:** gráficos com Matplotlib e Seaborn e mapa de vendas com Folium.

## Dados

Quatro arquivos CSV, um por loja, carregados direto do repositório público da Alura dentro do notebook. Cada venda tem produto, categoria, preço, frete, data, vendedor, local, avaliação, forma de pagamento, parcelas, latitude e longitude.

## Tecnologias

Python · pandas · Matplotlib · Seaborn · Folium · Google Colab

## Rodar no computador

```bash
git clone https://github.com/thalissakezia/analise-lojas-vendas.git
cd analise-lojas-vendas
pip install pandas matplotlib seaborn folium jupyter
jupyter notebook AluraStoreBr.ipynb
```
