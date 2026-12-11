# Documentation Workflow Project Proposal

## 1. Purpose

This project will create a browser-based documentation workflow for users who do not want to edit Markdown or use Git commands.

The workflow will allow authorized editors to:

- Create and edit user manuals, SOPs, field protocols, and client requirement documents
- Apply headings, emphasis, lists, links, and other formatting
- Create tables
- Upload and insert images
- Add public videos
- Preview changes
- Submit changes for review

GitHub will remain the source of truth for version control, change history, pull requests, and approvals. The public website will be generated from the approved GitHub content.

## 2. Scope

### Included

- User manuals
- SOPs
- Field protocols
- Short requirement documents intended for clients
- Public-facing documentation
- Visual browser-based editing
- GitHub authentication and pull requests
- Approval by the project owner
- Automated validation and preview deployments
- Public Docusaurus hosting

### Excluded from this project

- Internal installer guides
- Internal-only documentation
- A private repository
- A private access-protected website
- Client-specific access controls

Installer guides and other internal documentation will remain outside this project for now. They can be addressed later with a separate private repository and private website if required.

## 3. Recommended Technology

The recommended implementation is:

- **Docusaurus** for the public documentation website
- **Decap CMS** for visual browser-based editing
- **GitHub** for authentication, version control, pull requests, and approval
- **GitHub Actions** for validation
- **Cloudflare Pages** for production hosting and pull-request previews
- **YouTube** for public video embedding
- **Google Drive links** as an optional alternative when access-controlled video viewing is required

These tools are open-source or offer free tiers sufficient for an initial implementation. No paid CMS or workflow service is required.

## 4. Architecture

```text
Editor opens /admin/
        |
        | GitHub authentication
        v
Decap CMS visual editor
        |
        | Draft branch or pull request
        v
GitHub repository
        |
        | Approval by project owner
        v
Protected main branch
        |
        | Build and validation
        v
Cloudflare Pages
        |
        v
Public Docusaurus website
```

## 5. Editing Experience

Editors will use a browser interface at:

```text
https://your-site.example/admin/
```

The CMS will generate Docusaurus-compatible Markdown files. Editors will not need to view or edit Markdown.

### Formatting

The editor will support:

- Headings
- Bold and italic text
- Ordered and unordered lists
- Links
- Block quotes
- Inline code and code blocks
- Tables
- Horizontal rules

The initial CMS proof of concept will verify the standard table controls. If they are not sufficiently easy to use, a custom table widget will be added so editors can add rows and columns without writing Markdown table syntax.

### Images

Images will be uploaded through the CMS and stored in the repository under a controlled directory such as:

```text
static/img/docs/
```

Editors will select an image from the media library rather than entering a file path.

### Videos

For public documentation:

- The editor enters a YouTube URL
- A custom Docusaurus component renders the video
- The editor does not enter HTML or iframe code

Google Drive links can be used when the video is intended for a specific authorized audience. Google Drive permissions must be tested carefully because link sharing and embedding behavior can vary. Google Drive should not be used as a public embed when access control is important.

## 6. Content Structure

The initial public repository collections will be:

```text
docs/user-manuals/
docs/sops/
docs/field-protocols/
docs/client-requirements/
```

Each document may include:

- Title
- Description
- Document category
- Document owner
- Review date
- Status
- Sidebar position
- Main content
- Optional video URL
- Optional related documents

The existing Docusaurus tutorial content can remain as developer-managed examples while the new collections are introduced.

## 7. GitHub Approval Workflow

Editors are required to have GitHub accounts.

### Initial roles

| Role | Responsibility |
|---|---|
| Content Editor | Create and edit content, upload images, and submit changes |
| Project Owner/Reviewer | Review content and previews, request changes, and approve |

The project owner will be the sole required reviewer initially.

### Workflow

1. An editor signs into `/admin/`.
2. The editor creates or opens a document.
3. The editor saves a draft.
4. Decap CMS creates or updates a GitHub branch.
5. The editor submits the draft for review.
6. GitHub creates a pull request.
7. GitHub Actions validates the content and builds the site.
8. Cloudflare Pages creates a preview deployment.
9. The project owner reviews:
   - The content diff
   - The rendered preview
   - Images and videos
   - Links and document structure
10. The project owner approves the pull request or requests changes.
11. The approved pull request is merged.
12. The public website updates automatically.

### Branch protection

The `main` branch will be protected with:

- No direct pushes
- At least one required approval
- A required build check
- No force pushes
- Dismissal of stale approvals after changes

The initial `CODEOWNERS` file will assign documentation review to the project owner's GitHub username. A GitHub team can replace that individual later.

Example:

```text
docs/user-manuals/ @YOUR_GITHUB_USERNAME
docs/sops/ @YOUR_GITHUB_USERNAME
docs/field-protocols/ @YOUR_GITHUB_USERNAME
docs/client-requirements/ @YOUR_GITHUB_USERNAME
```

## 8. Hosting and Deployment

Cloudflare Pages is recommended over GitHub Pages because it supports:

- Pull-request preview deployments
- Custom domains
- Automatic production deployment
- Free-tier hosting for the initial project

The production site will deploy only after:

- The pull request is approved
- Automated checks pass
- The change is merged into `main`

GitHub Pages remains an alternative for production hosting, but it does not provide the same pull-request preview workflow.

## 9. Automated Validation

Every pull request will run:

- `npm ci`
- `npm run build`
- Broken-link validation
- Markdown linting
- Image-reference validation
- Optional spelling checks
- Optional accessibility checks

These checks prevent a change from reaching the public site if the Docusaurus build fails.

## 10. Authentication and Security

The proposed setup uses:

- GitHub authentication
- GitHub OAuth
- Server-side OAuth credentials
- Protected branches
- Required approvals
- No direct editing of the production branch

OAuth credentials will be stored on the server or in the hosting provider. They will not be placed in browser code or committed to the repository.

Editors receive repository write access but no administrator access. They use GitHub accounts but do not need Git or command-line knowledge.

## 11. Implementation Plan

### Phase 1: Repository and Approval Setup

- Replace current Docusaurus placeholder values
- Define the public documentation structure
- Configure branch protection
- Add `CODEOWNERS` with the project owner's GitHub username
- Add GitHub Actions validation

### Phase 2: CMS Proof of Concept

- Add Decap CMS to the existing Docusaurus project
- Configure GitHub authentication
- Create a test user-manual collection
- Verify:
  - New document creation
  - Rich-text formatting
  - Tables
  - Image upload
  - Video URL entry
  - Draft saving
  - Pull-request creation
  - Preview deployment

### Phase 3: Public Collections

- Add user manual, SOP, field protocol, and client requirement collections
- Configure document fields and validation
- Add custom video handling
- Add public navigation

### Phase 4: Pilot

- Move a small number of documents into the CMS
- Have one editor create and submit a change
- Have the project owner review and approve it
- Verify the preview and production deployment
- Resolve workflow or usability problems before wider rollout

### Phase 5: Rollout

- Train additional editors
- Migrate the remaining public documentation
- Preserve existing document slugs and URLs
- Add redirects where required
- Monitor build and review failures

## 12. Acceptance Criteria

The project will be considered successful when:

- An editor can create a document without seeing Markdown
- An editor can format text and create tables
- An editor can upload and insert images
- An editor can add a YouTube video URL
- Saving creates a GitHub branch or pull request
- The project owner can review a rendered preview
- The project owner can approve or request changes
- Direct changes to `main` are blocked
- Approved changes deploy automatically
- Public documentation is available on the public website
- Existing documentation URLs remain valid
- No paid CMS or workflow license is required

## 13. Risks and Mitigations

| Risk | Mitigation |
|---|---|
| The standard CMS table editor is insufficient | Test it during the proof of concept and add a custom table widget if necessary |
| Editors accidentally change the wrong content type | Separate collections and validate collection-specific fields |
| Large media files inflate the repository | Enforce image-size limits and use external video hosting |
| Google Drive permissions prevent video access | Test access behavior and use YouTube for public videos |
| OAuth setup is complex | Use a minimal server-side OAuth proxy and test it before migration |
| Existing URLs change during migration | Preserve existing slugs and add redirects when needed |
| Editors do not understand pull requests | Provide short training and a simple review checklist |
| A reviewer becomes unavailable | Add a GitHub team later when additional reviewers are available |

## 14. Recommended Starting Point

Start with a proof of concept for one public user-manual collection.

Use:

- The existing Docusaurus project
- Decap CMS
- GitHub pull requests
- The project owner's GitHub account as the initial reviewer
- Cloudflare Pages previews
- One editor and one reviewer

After the proof of concept succeeds, add the remaining public collections and migrate the existing documentation.

Internal installer guides and internal documentation are intentionally outside this project's current scope and will require a separate proposal if they are added later.
