# Prime Placas — PWA

## O que foi preparado
- Manifesto instalável (`manifest.webmanifest`).
- Ícone vetorial em `img/pwa-icon.svg`.
- Service Worker com cache do app shell e suporte a abertura offline após a primeira visita.
- Registro do Service Worker no `index.html`.

## Publicação
Publique a pasta na raiz do domínio (HTTPS obrigatório para instalação e Service Worker; localhost funciona para testes).
No Vercel, mantenha os arquivos na raiz do projeto e faça um novo deploy.

## Teste no Android
1. Abra o endereço publicado no Chrome.
2. Aguarde o carregamento inicial com internet.
3. Menu ⋮ > Instalar app ou Adicionar à tela inicial.
4. Abra o app instalado e teste novamente sem conexão.

## Observações
O cache offline inclui os arquivos locais e imagens listadas no Service Worker. Fontes, Animate.css e imagens externas continuam dependendo de internet. O WhatsApp também precisa de conexão.
