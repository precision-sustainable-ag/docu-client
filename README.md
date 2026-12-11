# Documentation Website

This project uses [Docusaurus](https://docusaurus.io/) for the public website and Decap CMS for browser-based documentation editing.

## Documentation Editor

The editor is available at `/admin/`.

Editors authenticate with GitHub and submit changes through pull requests. The CMS is configured to edit the `docs/user-manuals/` collection.

### Local CMS Development

Run the Docusaurus development server:

```bash
npm run start
```

In another terminal, start the local Decap backend:

```bash
npm run cms
```

Open `http://localhost:3000/admin/`. The local editor uses `config.local.yml` and does not require GitHub OAuth.

### GitHub OAuth

The production editor uses Cloudflare Pages Functions in `functions/`.

Configure these Cloudflare Pages environment variables:

- `GITHUB_OAUTH_CLIENT_ID`
- `GITHUB_OAUTH_CLIENT_SECRET`

Create a GitHub OAuth application with:

- Homepage URL: the production site URL
- Authorization callback URL: `<production-site-url>/callback`

The OAuth application must have access to `precision-sustainable-ag/docu-client`.

### CMS Configuration

The production CMS configuration is in `static/admin/config.yml`.

The configured repository is:

```text
precision-sustainable-ag/docu-client
```

The CMS writes user manuals to `docs/user-manuals/` and stores uploaded images in `static/img/docs/`.

## Installation

```bash
npm install
```

**Note**: feel free to use the package manager of your choice.

## Local Development

```bash
npm run start
```

This command starts a local development server and opens up a browser window. Most changes are reflected live without having to restart the server.

## Build

```bash
npm run build
```

This command generates static content into the `build` directory and can be served using any static contents hosting service.

## Deployment

The recommended host is Cloudflare Pages.

Create a Cloudflare Pages project connected to `precision-sustainable-ag/docu-client` and use:

- Build command: `npm run build`
- Build output directory: `build`
- Node.js version: `20`

Cloudflare Pages Functions in `functions/` provide the GitHub OAuth endpoints at `/auth` and `/callback`.

Configure the OAuth environment variables described above in the Cloudflare Pages project. Production deployments should be created from the `main` branch.
