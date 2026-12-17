# Lava Rápido Bob Esponja — versão 4

## Abrir
1. Extraia o ZIP.
2. Abra a pasta `bob-esponja-site-v4` no VS Code.
3. Abra `index.html` no navegador (ou use Live Server).

## O que mudou
- Direção de arte mais clara, tropical e aquática.
- Título refeito com Lilita One e linhas controladas para evitar quebras estranhas.
- Fundo em canvas com bolhas, flores tropicais, raios de luz e águas-vivas em movimento.
- Animações suaves de entrada, flutuação da fotografia principal e do selo.
- Menu móvel, galeria ampliável e botão de voltar ao topo.

## Fotografias
As três fotografias originais permanecem byte a byte iguais às recebidas. O CSS usa `object-fit: contain` para mostrar a imagem inteira sem cortes.

## Observações
A fonte Lilita One é carregada do Google Fonts; se não houver internet, entram fontes locais de fallback. Endereço, horário e busca/entrega são informações usadas na versão anterior e devem ser confirmadas pelo estabelecimento antes de publicar. A logo SVG é uma proposta visual não oficial.

## Verificações feitas
- Sintaxe JavaScript validada com `node --check`.
- Chaves CSS balanceadas.
- Referências locais de HTML verificadas.
- Hashes das três fotografias comparados com a versão anterior.
- A renderização headless do Chromium não concluiu neste ambiente; por isso, não afirmo que a aparência foi validada visualmente em navegador.


## Acabamento final — paleta azul e amarelo
- O rodapé/contato ganhou contraste reforçado, especialmente o título "UM TAPA NO VISUAL?".
- A identidade cromática foi aplicada ao cabeçalho, cartões, seção de comodidade, galeria, molduras e rodapé.
- As áreas livres dentro das molduras das fotografias agora usam gradientes azul-turquesa-amarelo.
- As fotografias originais não foram editadas e permanecem com `object-fit: contain`, sem cortes.
