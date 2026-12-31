# Directory handoff · Folkex Studio for Blender

Candidate 0.212.0 · 31 December 2026 · [Evidence](review.md) · [Licensing](publishing.md)

**Public source, directory submissions pending.** Version 0.212.0 includes forty-seven Python programs, 35 JavaScript modules, four CUDA source files and 21 guides. Prepare a new review branch from the approved release before any portal update. The archive and media readers receive a minimal process environment. The same Pip pose is rendered at 256 × 256 for Claude and 768 × 768 for OpenAI. Both PNGs omit Blender render metadata. See the [installation options](install.md) for direct use.

## What to put where

| Field | Claude | OpenAI |
| --- | --- | --- |
| Portal | [Developer submissions](https://claude.ai/directory/manage) | [Plugins](https://platform.openai.com/plugins) |
| Source | GitHub repository `Folkex/folkex-blender-studio` | [Dedicated OpenAI ZIP](../downloads/folkex-studio-openai.zip?raw=1) |
| Directory | `plugins/folkex-studio` | Single folder `folkex-studio` in the ZIP |
| Tracked branch | Previous snapshot only · `review/folkex-studio-0.1.2` | New ZIP required for listing updates |
| Identity | Folkex Studio for Blender by Folkex | Select verified Folkex before upload |
| Components | Plugin bundle, one skill | Skills-only, one skill, Creativity |
| Audience and price | General creative use, free | All available countries, no purchases |
| Credentials | No Folkex account or connected service | No remote MCP, OAuth, demo account or MCP cases |
| Support | [Folkex contact](https://folkex.com/contact) | [Folkex contact](https://folkex.com/contact) |

Enter repository, path and branch separately. The branch name contains slashes. Verify the commit before validating. The directory requires **Verified** organization status for the Python scripts in this edition. The [developer portal](https://claude.ai/directory/manage/help) handles domain proof and organization review. Publishing the repository alone does not confer that status. Use scheduled checks and keep automatic publication off for owner-controlled releases. A release never needs private DNS values in the repository. [Organization requirements](https://claude.com/docs/directory/publish)

For OpenAI, confirm the organization and project, the exact verified publisher in the portal, and submission rights. A personal cloud installation is separate from the submission. Upload the source-built ZIP only. Check the package name, identity, version, icon, starter prompts, review prompts, release notes, support and policy URLs, country coverage, commerce setting and skill scan results. Resolve blockers on that exact draft. The authorized publisher reviews and completes attestations. Wait for separate instructions before submitting for review or publishing on either platform.

## Reviewer exercise

Folkex provides no account or backend. A reviewer can use the following synthetic scenarios. Run the [five exact prompts](../directory/openai.json) individually for final review. During rehearsal they were grouped into one request per host, with no rendering, private inputs or file creation. Each host used the private 0.1.0 installation. These checks are independent of directory scans.

| Request | Expected evidence | Rehearsal in Claude and ChatGPT |
| --- | --- | --- |
| Shy greeting | A 24-frame plan with a silent small-screen recognition test | Both gave a proposed sequence and a muted viewing check. |
| Missing fur library | Name what remains observable, report the missing original and keep dependent comparisons blocked | Both preserved originals and required approval before substitution. |
| Expression poses | Curiosity, delight and worry, with a way to inspect existing work | Both identified three static poses and inspection steps. |
| Archive audit | Original archive and corresponding loose files at matching paths | Both identified the files. Claude also listed the reader and separate output. |
| Hop loop | Play 1–32 at 24 fps and inspect frame 33 as a duplicate of 1 | Both distinguished playback and the edit frame. |

For an optional hands-on check, use a machine with Blender 5.3 and an empty output path. From the plugin root, run the command below. Reopen the scene offline with automatic scripts disabled and compare it with the matching PNG. Check the three poses, active camera and linked dependencies. There is no account setup or network request in the generator.

```sh
blender --background --factory-startup --disable-autoexec --offline-mode --python-exit-code 1 --python skills/folkex-blender-studio/scripts/studio.py -- expression review/expressions --width 720 --samples 4
```

## Data handling notes for the publisher

These are technical facts for the form. The publisher must assess the actual wording and confirm audience, compliance, contact email and any contractual declarations.

- The user chooses the prompts and optional files. Scripts can read selected paths, archive entries, scene dependencies and recordings. These can contain personal information, including faces and voices. Reports can contain filenames, local paths, checksums and media metadata.
- Scripts create files in the chosen environment and do not send content to a Folkex service. There is no embedded telemetry, declared connector, automatic third-party upload or remote storage service operated by the plugin. Host processing and separately requested downloads have their own recipients.
- Local outputs remain until the user deletes them. Host accounts and voluntary support messages have separate retention and control terms. Do not promise zero processing or a fixed retention period for those services.
- The [privacy notice](../PRIVACY.md) and [terms](../TERMS.md) explain these distinctions. Users can request help through the support page. Keep reviewer contact details inside the portal.

## Finalize the links

Run the first command from a trusted checkout when the pages are live. It reads only the four fixed Folkex pages without authentication. It checks the English HTML for expected visible content and rejects redirects, missing pages and common fallback pages. It does not submit a form. Check each page in a signed-out browser as well. Verify the actual policy, the terms, the display name and the support method. Inspect any language or copy mismatch before changing a check.

```sh
python tools/prepare_links.py
```

After the pages pass and the publisher has reviewed them, write the URLs once and rebuild.

```sh
python tools/prepare_links.py --apply
python tools/skill.py pack
python tools/skill.py check
python -m unittest discover -s tests -v
```

| Public page | Claude manifest | OpenAI interface |
| --- | --- | --- |
| Product | `documentationUrl` | `websiteURL` |
| Privacy | `privacyPolicyUrl` | `privacyPolicyURL` |
| Terms | `termsOfServiceUrl` | `termsOfServiceURL` |
| Support | `supportUrl` | `supportURL` |

The link checker is a repository maintenance utility. It does not ship in the skill. Copy the rebuilt Claude package into the tracked review branch, verify its bytes and validate that new commit. A prior approval or validation does not apply to a different snapshot. For a previously uploaded OpenAI draft, update the existing submission and recheck the scans. Record the exact versions and hashes in the private release log.

[Claude submission](https://claude.com/docs/plugins/submit) · [Claude manifest](https://code.claude.com/docs/en/plugins/manifest-reference) · [OpenAI submission](https://developers.openai.com/plugins/deploy/submission) · [OpenAI guidelines](https://developers.openai.com/plugins/plugin-guidelines)
