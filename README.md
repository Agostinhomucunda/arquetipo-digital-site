# Arquétipo Digital — website institucional

Primeira versão da apresentação institucional da Arquétipo Digital, construída em Vite e JavaScript vanilla. O site apresenta serviços, públicos, projetos, contexto da agência e contacto comercial.

## Desenvolvimento

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

O resultado de produção fica em `dist/`. Os assets públicos utilizados nesta primeira apresentação estão documentados em [`public/assets/README.md`](public/assets/README.md) e devem ser substituídos por materiais aprovados pela organização antes da publicação comercial final.

## GitHub Pages

O workflow em `.github/workflows/deploy.yml` prepara o build e publica `dist/` no GitHub Pages quando o repositório tiver Pages configurado para GitHub Actions.
