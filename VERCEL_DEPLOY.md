# Deploy Storybook no Vercel

## Pré-requisitos
- Conta no [Vercel](https://vercel.com)
- GitHub com o repositório `poc-storybook`
- Git configurado localmente

## Passo 1: Prepare o repositório localmente

1. Certifique-se de que o projeto está limpo e commitado:
```powershell
# Na raiz do projeto poc-storybook
git status
git add .
git commit -m "Configure Storybook with Tailwind CSS for Vercel deploy"
```

2. Valide que o build funciona localmente:
```powershell
npm run build:css
npm run build-storybook
# Se tudo der certo, você verá: "Storybook build completed successfully"
# Saída estará em ./storybook-static/
```

## Passo 2: Push para GitHub

```powershell
# Se o repositório remoto não existir ainda, crie no GitHub
# Depois, configure o remoto:
git remote add origin https://github.com/SEU_USUARIO/poc-storybook.git
git branch -M main
git push -u origin main
```

## Passo 3: Conectar no Vercel

1. Acesse [Vercel Dashboard](https://vercel.com/dashboard)
2. Clique em **"Add New..."** → **"Project"**
3. Selecione **"Import Git Repository"**
4. Conecte sua conta GitHub (se pedido)
5. Encontre e selecione `poc-storybook`

## Passo 4: Configure o Build

Na tela de importação do projeto no Vercel:

**Build Command:**
```
npm run build:css && npm run build-storybook
```

**Output Directory:**
```
storybook-static
```

**Install Command:** (deixe como padrão)
```
npm install
```

Deixe outras opções com o padrão. Clique em **"Deploy"**.

## Passo 5: Confirme o Deploy

Após clicar "Deploy", o Vercel:
1. Clonará seu repositório
2. Rodará `npm install`
3. Rodará o Build Command (`npm run build:css && npm run build-storybook`)
4. Publicará o conteúdo de `storybook-static/`

Quando terminar, você verá uma URL como:
```
https://poc-storybook.vercel.app
```

## Próximas vezes (CI/CD automático)

Cada vez que você fazer `git push` para `main`, o Vercel:
- Detectará a mudança automaticamente
- Rodará o build novamente
- Publicará a nova versão

Você pode acompanhar os deploys em: `https://vercel.com/seu-usuario/poc-storybook/deployments`

## Troubleshooting

**Build falha com erro de tailwindcss?**
- Certifique-se de que rodou `npm install` localmente
- Verifique que `scripts/build-tailwind.cjs` existe e é válido
- No Vercel, em "Settings" → "Environment Variables", você pode adicionar `NODE_ENV=production` se necessário

**CSS não aparece no Storybook?**
- Valide localmente: `npm run build:css && npm run storybook:dev`
- Confirme que `public/tailwind.css` foi gerado
- Verifique que `storybook-static/tailwind.css` contém o CSS compilado

**Quer apenas ver preview antes de fazer deploy permanente?**
```powershell
# Gere a versão de produção localmente
npm run build:css
npm run build-storybook

# Use Vercel CLI para fazer preview
npm i -g vercel
vercel --prod
```

## Resumo dos Comandos Essenciais

```powershell
# Desenvolvimento local
npm install
npm run build:css          # Gera public/tailwind.css
npm run storybook:dev      # Abre Storybook em http://localhost:6006

# Build para produção (o que Vercel roda)
npm run build:css          # Gera public/tailwind.css
npm run build-storybook    # Gera storybook-static/

# Deploy manual (Vercel CLI)
npm i -g vercel
vercel --prod
```

---

**Pronto!** Agora você tem um Storybook publicado e atualizado automaticamente toda vez que você fazer push para main no GitHub.
