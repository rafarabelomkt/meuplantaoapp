# Meu Plantão

Calendário de plantões que roda no celular como aplicativo: escala por ciclo, vários locais com cores,
permutas, plantões extras e remarcados. Sem anúncios. Os dados ficam guardados só no aparelho de cada pessoa.

## Como publicar no GitHub Pages (grátis)

1. Entre em [github.com](https://github.com) e crie um repositório **público** chamado `meu-plantao`.
2. Na página do repositório, clique em **Add file → Upload files**, selecione **todos os arquivos** (são 9, sem nenhuma pasta)
   e arraste de uma vez. Clique em **Commit changes**.
3. Vá em **Settings → Pages**. Em **Source**, escolha **Deploy from a branch**, branch **main**, pasta **/ (root)**, e salve.
4. Em um ou dois minutos o app fica no ar em `https://SEU-USUARIO.github.io/meu-plantao/`.

## Como instalar no celular

- **iPhone:** abra o link no Safari, toque em Compartilhar e depois em **Adicionar à Tela de Início**.
  O próprio app mostra esse passo a passo na primeira vez.
- **Android:** abra no Chrome e toque em **Instalar** quando o aviso aparecer.

## Como publicar uma versão nova

Troque os arquivos no repositório e mude o número em `sw.js` (por exemplo, de `meu-plantao-v1` para `meu-plantao-v2`).
Quem já tem o app instalado recebe a versão nova na próxima vez que abrir.

## Arquivos

- `index.html`: o aplicativo inteiro.
- `manifest.webmanifest`: nome, cores e ícones usados na instalação.
- `sw.js`: guarda o app no celular para funcionar sem internet.
- `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` (Android), `apple-touch-icon.png`, `favicon-32.png`, `icon.svg`: ícones da tela inicial.
