# Ideia: vídeos curtos feitos com IA

**Situação:** extra, para depois. Primeiro vem o que faz a reserva funcionar: datas, preços, pagamento e painel. Por enquanto, o site só tem o espaço previsto, com uma foto no lugar.

## A ideia

- Abertura do site com um vídeo de uns 5 segundos, sem som e em repetição: névoa passando, nascer do sol ou a câmera se aproximando do chalé.
- Talvez um clipe curto para cada um dos 7 chalés.
- Os mesmos clipes podem virar posts e Reels no Instagram.

## Como fazer

1. O dono envia uma foto real do lugar.
2. O Claude escreve o texto de comando do clipe a partir da foto.
3. O dono gera o clipe pela internet e traz o arquivo.
4. O dono confere o clipe com o Claude antes de publicar.
5. Para juntar clipes, textos, legendas e narração, usar o HyperFrames, que já funciona no PC do dono. Os projetos ficam em `Vídeos\HyperFrames`.

A ferramenta analisada foi o [Wan 2.2](https://github.com/Wan-Video/Wan2.2). Ele não roda no notebook do dono, porque precisa de placa NVIDIA de 24 GB. **Não tentar instalar.** Opções pela internet, nenhuma testada ainda:

- https://huggingface.co/spaces/Wan-AI/Wan-2.2-5B (demonstração)
- https://wan.video (pede conta, conferir preço)

## Regras

- Usar só fotos reais do lugar. A IA pode dar movimento, mas não pode inventar vista, móveis, piscina ou estrutura que não existe.
- Conferir cada clipe com o dono antes de publicar.
- As fotos reais de cada chalé continuam obrigatórias na página de reserva. O vídeo é só um complemento.
- O vídeo precisa ser leve, para abrir bem no celular com internet fraca. Uma foto aparece enquanto ele carrega, ou no lugar dele se não carregar.

## Onde o vídeo entra no site

Guardar os arquivos em `site/videos/` e preencher `VIDEOS` em `site/modelo.html`:

```js
const VIDEOS={abertura:"site/videos/abertura.mp4",chales:{1:"site/videos/chale1.mp4"}};
```

Com o endereço vazio, aparece só a foto. Na abertura, a foto também fica no lugar do vídeo quando o celular está em economia de dados ou com os movimentos reduzidos. O clipe do chalé fica abaixo da foto e só carrega quando a pessoa toca nele.
