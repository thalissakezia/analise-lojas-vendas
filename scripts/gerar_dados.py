import pandas as pd, json, sys
# Uso: python scripts/gerar_dados.py PASTA_COM_CSVS docs/dados.js
# Os CSVs vêm de github.com/alura-es-cursos/challenge1-data-science (base-de-dados-challenge-1).
src=sys.argv[1]; out=sys.argv[2]
allc=[]
for i in range(1,5):
    d=pd.read_csv(f"{src}/loja_{i}.csv")
    d['data']=pd.to_datetime(d['Data da Compra'],dayfirst=True)
    d['loja']=f"Loja {i}"
    allc.append(d)
d=pd.concat(allc)
r={}
r['periodo']=[str(d.data.min().date()),str(d.data.max().date())]
r['lojas']={}
for l,g in d.groupby('loja'):
    r['lojas'][l]=dict(
      faturamento=round(g['Preço'].sum(),2), vendas=int(len(g)),
      ticket=round(g['Preço'].mean(),2), frete=round(g['Frete'].mean(),2),
      avaliacao=round(g['Avaliação da compra'].mean(),3),
      notas={str(k):int(v) for k,v in g['Avaliação da compra'].value_counts().sort_index().items()},
      categorias={k:round(v,2) for k,v in g.groupby('Categoria do Produto')['Preço'].sum().sort_values(ascending=False).items()},
      anual={str(k):round(v,2) for k,v in g.groupby(g.data.dt.year)['Preço'].sum().items()},
      trimestral={f"{k.year}T{k.quarter}":round(v,2) for k,v in g.groupby(g.data.dt.to_period('Q'))['Preço'].sum().items()},
      uf={k:int(v) for k,v in g['Local da compra'].value_counts().items()},
      pagamento={k:int(v) for k,v in g['Tipo de pagamento'].value_counts().items()},
      top=[[k,int(v)] for k,v in g['Produto'].value_counts().head(5).items()],
      flop=[[k,int(v)] for k,v in g['Produto'].value_counts().tail(5).items()],
    )
open(out,'w',encoding='utf-8').write('window.DADOS = '+json.dumps(r,ensure_ascii=False)+';\n')
for l,v in r['lojas'].items(): print(l,v['faturamento'],v['vendas'],v['avaliacao'],v['frete'],list(v['trimestral'].items())[:2], len(v['trimestral']))
print(r['periodo'], list(r['lojas']['Loja 1']['categorias'].keys()))
