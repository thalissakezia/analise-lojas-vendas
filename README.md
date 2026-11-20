# Análise de Lojas - Alura Store

Análise de dados de vendas de quatro lojas para ajudar o Senhor João a decidir sobre o futuro do negócio. O projeto foi feito no desafio de Data Science da Alura.

Abrir no Google Colab: https://colab.research.google.com/github/thalissakezia/analise-lojas-vendas/blob/main/AluraStoreBr.ipynb

## O que foi analisado

- Faturamento total por loja
- Vendas por categoria
- Avaliação média dos clientes
- Produtos mais e menos vendidos
- Frete médio
- Distribuição geográfica das vendas (mapa com Folium)

## Dados

Os quatro arquivos CSV (um por loja) são carregados direto do repositório da Alura dentro do notebook, então não é preciso baixar nada. Cada venda tem produto, categoria, preço, frete, data, vendedor, local, avaliação, forma de pagamento, parcelas, latitude e longitude.

## Principais resultados

| Loja | Faturamento (% do total) | Avaliação média | Frete médio |
|------|--------------------------|-----------------|-------------|
| Loja 1 | 26,2% | 79,5% | R$ 34,69 |
| Loja 2 | 25,3% | 80,7% | R$ 33,62 |
| Loja 3 | 24,9% | 81,0% | R$ 33,07 |
| Loja 4 | 23,6% | 79,9% | R$ 31,28 |

## Conclusão

A Loja 4 tem o pior desempenho geral (menor faturamento e avaliação abaixo da média) e é a principal candidata a ser vendida ou repensada. A Loja 1 lidera em faturamento e a Loja 3 tem os clientes mais satisfeitos. O relatório completo está no final do notebook.

## Tecnologias

- Python
- Pandas
- Matplotlib e Seaborn
- Folium
- Google Colab

## Como executar

Abra o link do Colab acima e rode todas as células. Para rodar localmente:

```bash
git clone https://github.com/thalissakezia/analise-lojas-vendas.git
cd analise-lojas-vendas
pip install pandas matplotlib seaborn folium jupyter
jupyter notebook AluraStoreBr.ipynb
```
