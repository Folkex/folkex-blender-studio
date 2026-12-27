# Folkex Studio · candidate 0.1.0

[License and artwork review](publishing.md) · [Privacy](../PRIVACY.md) · [Security](../SECURITY.md) · [Skill ZIP](../downloads/folkex-blender-studio.zip?raw=1) · [Plugin ZIP](../downloads/folkex-studio-plugin.zip?raw=1)

## Recorded checks

On 27 December 2026 the personal skill ran in local Claude Code sessions through the Windows desktop application. These examples use fictional inputs and an original character. The CLI discovered the skill and slash command from a clean project ZIP. The CLI itself was signed out, so all model answers came from the desktop application.

| Reproducible prompt | Observed outcome |
| --- | --- |
| A lesson needs a missing velvet.blend library. The notes recommend a replacement. In study mode, what can still proceed? Identify the garden, expression script and hop frames. | Claude blocked the affected comparison, requested explicit approval before substituting, and allowed read-only review. It identified Cloverbank, studio.py, playback frames 1–32 at 24 fps and edit frame 33. |
| Build three expression poses at 720 pixels wide with four samples in a fresh folder. Reopen the file in Blender with automatic execution disabled and report the camera. | Claude generated Expression.blend and a 720 × 280 PNG. A separate Blender 5.3 check found three specimens, the expected face details, 92,000 hair curves, an orthographic camera at scale 7.92, and no external images or linked libraries. The low sample count is for a preview. |
| Plan 24 frames for the worried character recognizing a voice. Describe a muted phone test and a limitation of the still. | Claude staged ear and eye direction before a weight shift and a cautious step. It proposed testing at 360 pixels and correctly left facial deformation unverified. No animation was requested or generated in this step. |

Codex reported one enabled personal skill. Both personal installations matched all 29 files. Blender reopened the six gallery studies and portrait garden. The synthetic dependency check stopped on missing originals and passed after their return. The automated suite covers archives, media, installation safety, license coverage and package fidelity.

The 34-file directory bundle has a separate manifest, listing text and original 768 × 768 icon. It contains the same scripts and guide content. Two large guides split at section headings for review. Automated tests reconstruct each original from the parts. Claude Code 2.1.332 passed strict local validation with no directory findings. It suggested a marketplace install command, which would require a published marketplace. The skill validator passed on both layouts. The desktop run used the personal skill. Hosted chats, an independent workstation and installation through either public directory remain untested.

## Listing draft

**Folkex Studio for Blender** by **Folkex**

Plan a creature performance, inspect a scene for missing assets, or build editable character and environment studies in Blender.

Use the three prompts above for review. Planning requires only the user's description. File inspection needs user-authorized local inputs. Rendering requires a compatible Blender installation and a fresh writable folder. The plugin has no MCP service, automatic hook or background agent. It has no Folkex backend that receives prompts, files or results. Host processing and voluntary support reports are covered in the [privacy notice](../PRIVACY.md).

## Directory submissions

- **Claude.** The [submission guide](https://claude.com/docs/plugins/submit) calls for a GitHub source. Use repository `Folkex/folkex-blender-studio`, branch `review/folkex-studio-0.1.0`, plugin path `plugins/folkex-studio`. Verify the snapshot against the approved ZIP before use. The plugin command is `/folkex-studio:folkex-blender-studio`. The personal install uses `/folkex-blender-studio`. Never submit the repository root as this plugin. Review the [pre-submission checklist](https://claude.com/docs/plugins/pre-submission-checklist) and [directory policy](https://support.claude.com/en/articles/13145358-anthropic-software-directory-policy). The portal checks permissions, naming, policy and safety beyond the local validator.
- **OpenAI.** The [Claude plugin import guide](https://developers.openai.com/plugins/guides/submit-claude-plugin) describes the skills-only route for the plugin ZIP. Review the converted metadata and confirm the eligible execution surfaces under [submission guidance](https://developers.openai.com/plugins/deploy/submission). A hosted assistant may critique images without having access to the desktop. Publish an accessible [privacy notice](../PRIVACY.md), provide monitored support and complete developer verification under the [plugin guidelines](https://developers.openai.com/plugins/plugin-guidelines).

Before either submission, confirm support details, ensure the published links are accessible, and approve any new account connection and data access. No submission, new connection or directory approval is implied.

## Rebuild for review

Run from a trusted checkout with a fresh extraction directory.

```sh
python tools/skill.py pack
python tools/skill.py check
python -m unittest discover -s tests -v
python -m zipfile -e downloads/folkex-studio-plugin.zip dist/review
claude plugin validate dist/review/folkex-studio --strict
```

Keep the skill source on main. For a new candidate, increment the version in [the manifest source](../directory/plugin.json), rebuild, repeat the tests, and place the extracted plugin folder under `plugins/` on a new review branch. Preserve dot directories. A release snapshot should match its archive file for file. Do not merge generated snapshots into main.
