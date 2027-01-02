# Senshac Content Repository

TinaCloud writes editorial changes to this repository. Editorial commits remain
here; a content-path workflow dispatches the exact SHA to the deployment
workflow in `senshac-web`.

## Rules

- Keep editorial content and localization source here.
- Route website publication through
  `.github/workflows/dispatch-web-content-deploy.yml` and a repository-scoped
  GitHub App dispatch token.
- Keep source revisions, editorials, and their commits in their owning repos;
  content publication triggers a Pages build without changing `senshac-web`.
- Do not add Astro components, Tina schema, `tina/__generated__`, or `tina/tina-lock.json`.
- Keep Cloudflare API tokens, Tina tokens, R2 keys, and Pages project
  configuration in their owning repositories/platform secrets.
- Use focused branches and pull requests; never edit `main` directly.
- During transition, canonical Seeds/Terrarium state remains in `NacoSolutions/senshac`.

## Media uploads

Use `senshac-media-runner` to process and publish media; keep only `mediaId`
references in this repository. Run `object` (or `images`, `video`, `font`) and
`verify /work/output` in rootless Podman without cloud credentials. Use the
[image guide](https://github.com/NacoSolutions/senshac-media-runner/blob/main/docs/media-runner-image.md)
and [command contract](https://github.com/NacoSolutions/senshac-media-runner/blob/main/docs/media-runner-contract.md)
for mounts and image pinning. For raw R2 objects, follow the runner's
[`process-media.yml`](https://github.com/NacoSolutions/senshac-media-runner/blob/main/.github/workflows/process-media.yml)
workflow.

For an authorized upload, mount only the locally verified output tree. Set
`SENSHAC_MEDIA_RUNNER_IMAGE` to the verified image digest and pass the R2
S3-compatible credentials only at runtime:

```sh
podman run --rm --userns=keep-id \
  -v "$PWD/output:/work/output:ro" \
  -e CLOUDFLARE_ACCOUNT_ID -e R2_ACCESS_KEY_ID -e R2_SECRET_ACCESS_KEY \
  "$SENSHAC_MEDIA_RUNNER_IMAGE" upload /work/output senshac-media-prod
```

With Cloudflare API access instead of S3 credentials, upload only already
processed, locally verified files using `wrangler r2 object put --remote`.
Preserve each relative object key and set its `--content-type` and
`--cache-control` metadata. Verify uploaded objects with the runner's
`verify-r2 /work/output senshac-media-prod` (same runtime credentials and mount
as `upload`) or independently check the expected public CDN URLs before
publishing `mediaId` references.

## Repository tooling

This repository uses the pinned Seeds (`sd`) and Mulch (`ml`) tooling. At the start of a session, run `sd prime` for tracker context, then `sd ready` to inspect unblocked work. Run `ml prime` to load repository expertise before making changes. Before finishing, preserve useful setup or workflow knowledge with `ml record <domain> --type <convention|pattern|failure|decision|reference|guide> --description "..."`.

## Verification

- Run `bun run quality:content` before reporting content changes; it runs `validate:blocks`, `validate:inquiries`, and `bun test`.
- Run `bun run typecheck` to validate `fixtures/editorial-export.json` through `scripts/validate_export.mjs`.
- Name the TinaCMS, localization, export, and review commands by their `package.json` script names in editorial workflow docs.
- Keep `.warren/config.yaml` free of `agentImage`, `defaultProvider`, and `defaultModel`; the Warren instance owns those choices.

## Agent guidance

For focused autonomous changes, follow [Bounded Warren Task](.agents/skills/bounded-warren-task/SKILL.md) and [Senshac Agent Principles](.agents/skills/senshac-agent-principles/SKILL.md). Use positive phrasing and specific instructions; apply defense in depth, gentle coding, direct execution, and token economy. Keep the named objective and files explicit, inspect the smallest relevant surface, preserve adjacent behavior, and verify with one bounded quality gate before committing.

Use these curated role skills for focused work:

- [Terrarium Triage](.agents/skills/terrarium-triage/SKILL.md) for selecting one owned, unblocked Seed from the canonical Senshac graph.
- [Tina Content Migration](.agents/skills/tina-content-migration/SKILL.md) for localized editorial-content migration and export validation.
- [Bun and Web Toolchain](.agents/skills/toolchain-bun-web/SKILL.md) for the pinned Bun setup, content checks, and generated-artifact contract.
- [Security Review](.agents/skills/security-review/SKILL.md) for content, localization, export, and publishing-boundary changes.
- [Terrarium Triage](.agents/skills/terrarium-triage/SKILL.md) for selecting one owned, unblocked Seed from the canonical Senshac graph.

## Portable rules and CLI skills

Load `.agents/rules/` for Caveman ultra, direct execution, positive phrasing,
defense in depth, gentle coding, token economy, and llm-shorthand. Load
`instruction-specificity.md` when authoring agent guidance. Use the local
`seeds-cli`, `mulch-cli`, and `warren-operations` skills for tracker,
expertise, and Warren work; run the gate in Verification before completion.
Load role-specific skills for the implementation surface.

## InDesign-to-media workflow

For project media derived from an owner-provided InDesign document:

1. Fetch the owner-linked `.indd` from the approved SFTP location into a dated
   scratch directory. Keep source documents and generated files out of Git.
2. Convert `.indd` to `.idml` with the `designcraft-cli` command line; use the
   command line rather than the Designcraft GUI. Export a PDF when a visual
   reference helps review the source.
3. Inspect the IDML archive to extract its text, section order, and
   `LinkResourceURI` values. Use those links to locate and download only assets
   linked by the project. Rasterize linked plan PDFs with `pdftoppm` at 300 DPI
   when image media is needed.
4. Stage source assets under stable media IDs, then process the image tree
   with `senshac-media-runner`'s `images` operation and verify the complete
   output. Expect AVIF and WebP variants at widths 320, 480, 640, 768, 1024,
   1280, and 1920. Follow the runner's
   [operations contract](https://github.com/NacoSolutions/senshac-media-runner/blob/main/docs/media-runner-contract.md)
   for pinned runner, mounts, commands, and transfer operations.
5. Upload and check the output with the runner's explicit `upload` and
   `verify-r2` operations against `senshac-media-prod`. Scope R2 credentials to
   transfer operations only; local processing receives no cloud credentials.
   The historical Wrangler profile flow is an owner-authorized fallback: the
   owner refreshed `estercobles` with `wrangler auth create estercobles` before
   use. A parallel `xargs -P 8` upload had one failed object that needed an
   individual retry, so a batch exit status or a few URL spot-checks cannot
   establish completeness.
6. Before merging or auto-merging content, verify every expected output and
   every referenced public media key. If credentials are unavailable, stop
   before merge so content cannot publish broken media URLs. Keep `.indd`,
   `.idml`, source PDFs, and generated variants out of Git. A content merge
   dispatches deployment through the existing workflow; verify the live route
   after deployment.

## Agent skills

### Issue tracker

Issues, specs, and plans are tracked git-natively in Seeds (`sd`, `.seeds/`), analyzed and prioritized across dependency graphs with Terrarium (`tr` / `terrarium`), and paired with Mulch (`ml`, `.mulch/`) for structured expertise, decisions, and outcomes. See `docs/agents/issue-tracker.md`.

### Triage labels

Default five-role triage label vocabulary (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`) applied via `sd label` and ranked with `tr triage` / `tr priority`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context layout (`GLOSSARY.md` + `docs/adr/` at the repo root), paired with Mulch (`ml prime` / `ml query` / `ml record`) for structured conventions and decisions. See `docs/agents/domain.md`.
