# Madeira Filho Seguros

Site institucional estático em Astro, com foco principal em Seguro Auto e pronto para GitHub Pages. Não usa backend, banco de dados nem formulário simulado.

## Desenvolvimento local

Requer Node.js 22.12 ou superior.

```powershell
npm install
npm run dev
```

O Astro informa o endereço local no terminal. Para gerar e pré-visualizar os arquivos de produção:

```powershell
npm run build
npm run preview
```

## Publicar no GitHub Pages

O workflow em `.github/workflows/deploy.yml` compila e publica o site ao enviar alterações para `main`. Em **Settings → Pages**, selecione **GitHub Actions** como origem. O Astro calcula o `base` do projeto a partir do repositório informado pelo Actions, então CSS, imagens e links locais funcionam também em URLs com `/nome-do-repositorio/`.

O domínio padrão de GitHub Pages vem do proprietário do repositório no Actions; em um repositório de projeto, o nome do repositório também define o `base` (`/<repo>/`). Para usar domínio próprio, adicione a variável de repositório `SITE_URL` com a origem oficial e `SITE_BASE` com `/`. Sem `SITE_URL`, o build local usa `http://localhost:4321` para os arquivos de desenvolvimento; o workflow do GitHub Actions deriva o domínio público do repositório e falha se não conseguir obter um host público.

Para testar localmente os URLs de produção, defina a origem oficial antes do build. No PowerShell:

```powershell
$env:SITE_URL = Read-Host 'Informe a origem do domínio oficial'
npm run build
Remove-Item Env:SITE_URL
```

Se a branch principal do repositório não for `main`, ajuste o gatilho no workflow.

## Conteúdo

- Dados institucionais e links de contato: `src/data/site.ts`. Cotação abre WhatsApp com a mensagem oficial; telefone e e-mail usam os esquemas `tel:` e `mailto:`.
- Categorias: `solutions` no mesmo arquivo. Edite ou remova categorias que não forem comercializadas.
- Diferenciais e etapas: `differentials` e `steps` em `src/data/site.ts`.
- Textos e estrutura da página: `src/pages/index.astro`.
- Imagens locais: `public/images/`.
- Logotipo e favicon oficiais: `public/images/logo-madeira-filho.webp` e `public/images/favicon-mf.webp`.

As fotos de automóveis foram criadas para este site. Não há endereço, CEP, CNPJ, SUSEP, depoimentos, redes sociais ou horário específico publicados.
