# Imagens

Projeto de fã, acadêmico e sem fins comerciais. Imagens do Johnny Silverhand e de Cyberpunk 2077
pertencem à CD PROJEKT RED. Nenhuma imagem nova entra sem aprovação do autor do projeto, e toda
imagem nova precisa de origem e permissão de uso registradas aqui.

## O que existe (`client/src/assets`)

As imagens atuais continuam em uso: quando uma tela for redesenhada, ela reaproveita a imagem que já tinha,
se for boa. Só se procura imagem nova quando não existe nenhuma adequada. O `AuthLayout` recebe a imagem de
cada página, então login (`rock-in.webp`), cadastro (`rock-concert.webp`) e esqueci a senha (`johnny.webp`)
mantêm as suas.

- `johnny.webp` (1903×1070): Johnny, usado no hero e em "Esqueci a senha". Base do `AuthLayout`.
- `johnny-mobile.webp` (713×1070, 42 kB): recorte vertical do Johnny para o hero no celular (convertido do JPEG original na Etapa 10).
- `Johnny-Silverhand-playing-guitar.webp` (999×526): Johnny tocando, na página de erro e 404.
- `rock-in.webp` (1000×1000): imagem do login.
- `rock-concert.webp` (1920×1080): imagem do cadastro.
- `playing-guitar.webp`, `playing-guitar-2.webp`, `guitar-img-1.webp`, `guitar-img-2.webp` (1920×1280): slides do hero e perfil.
- `cool-guitar.webp` (1280×853): banner do catálogo.
- `silverhand-guitar.webp` (400×400), `other-img.webp` (364×364): blocos da home.
- `emptyCart.webp`: ilustração do carrinho vazio.
- `profile.jpg`: foto padrão de perfil.
- `logo.png`, `logo-white.png`: logotipo.

## O que falta (para as Etapas 7 e 9)

- Redefinir senha: hoje não tem imagem própria. Opção sem imagem nova: reaproveitar `johnny.webp` com outro enquadramento.
- "Escolhas do Johnny" na home: um retrato menor do Johnny (avatar) para acompanhar as falas.
- Estados vazios (busca sem resultado, sem pedidos): ilustrações no estilo de `emptyCart.webp`, ou só tipografia e a fala do Johnny.
- Hero editorial: uma imagem horizontal forte, que pode ser `johnny.webp` ou `playing-guitar.webp`.

Fontes possíveis, sempre com aprovação: o press kit oficial da CD PROJEKT RED (respeitando as regras de
conteúdo de fãs) e bancos de imagem com licença livre (Unsplash, Pexels) para fotos de instrumentos e shows.

## Otimização (quando as páginas adotarem o design system)

- Gerar AVIF e WebP em larguras responsivas (por exemplo 640, 1024, 1600 e 1920) com `srcset` e `sizes`.
- `width`/`height` sempre definidos para evitar mudança de layout; `fetchpriority="high"` só na imagem principal da página.
- Hoje as fotos grandes têm 1920px e até 162 KB; o ganho maior virá dos tamanhos menores no celular.
