# Complexo Turístico Pedra do Cruzeiro

Site de reservas do complexo, em Dom Viçoso (Grama), Ervália, Minas Gerais.

**Situação:** demonstração em teste. Os hóspedes, as reservas e os pagamentos são inventados, e nada fica salvo. Ainda não serve para receber clientes.

## O que já dá para testar

- Reserva de chalés, hotel de barracas e área livre do camping
- Aluguel do campo society por hora
- Pedidos de escolas, conferências e eventos
- Fichas dos hóspedes, entrada e saída
- Painel do dono: agenda, pedidos, preços, regras e normas

## Pastas

| Onde | O que tem |
|---|---|
| `index.html` | O site pronto, que aparece no link. É gerado, não edite direto |
| `site/modelo.html` | O site para editar |
| `site/fotos/` | As fotos usadas |
| `site/montar.py` | Gera o `index.html` a partir do modelo. As fotos continuam em `site/fotos/` |
| `documentos/` | Normas da hotelaria, fluxo de trabalho e decisões |

## Como atualizar o site

Depois de mudar `site/modelo.html`:

```
python site/montar.py
```

Envie a mudança para o GitHub e o link se atualiza em alguns minutos.

## O que falta para virar o site de verdade

- Guardar as reservas num banco de dados
- Senha para o painel do dono
- PIX de verdade
- Avisos pelo WhatsApp
- Fotos de dentro dos chalés e permissão de uso das fotos

## Ideias para depois

- [Vídeos curtos feitos com IA](documentos/ideia-videos.md) a partir das fotos reais
