# Install Folkex Studio for Blender

[Gallery](../README.md) · [Download the skill ZIP](../downloads/folkex-blender-studio.zip?raw=1) · [Inspect the instructions](../skills/folkex-blender-studio/SKILL.md) · [Data handling](../PRIVACY.md)

Choose one installation method per host. The [Agent Skills format](https://agentskills.io/specification) keeps one instruction file, 18 reference guides, twenty-three Python files, nine JavaScript modules, three CUDA source files, Codex interface metadata, the license map and two license texts together. Use the 58-file archive containing one folder named `folkex-blender-studio`. The [directory review package](review.md) and the repository ZIP have different layouts.

For automatic depth extraction, volumetric fog, light shafts, defocus, camera tracking and shot finishing, also complete the [local video depth setup](../skills/folkex-blender-studio/references/make-it-real.md#local-video-depth-setup). Both desktop hosts can share one installation. The archives contain the connector. Install the optional model and its runtime separately.

## Claude Code and Codex on your computer

Download the skill ZIP and extract it. Copy the whole inner folder to the relevant location. Use your own home directory for personal use, or the root of a trusted project for a project-only installation.

| Host | Personal on macOS or Linux | Personal on Windows | Project only |
| --- | --- | --- | --- |
| [Claude Code](https://code.claude.com/docs/en/skills) | `~/.claude/skills/` | `%USERPROFILE%\.claude\skills` | `.claude/skills/` |
| [Codex](https://developers.openai.com/codex/skills/) | `~/.agents/skills/` | `%USERPROFILE%\.agents\skills` | `.agents/skills/` |

For example, Claude Code should find `~/.claude/skills/folkex-blender-studio/SKILL.md`. Avoid an extra folder level. Existing users of a legacy Codex install should keep only one active copy.

### Install from a checkout

With access to this repository and Python 3.11 or newer, run these commands from its root. On Windows, `py -3.12` can replace `python` if that is your Python launcher.

```sh
python tools/skill.py check
python tools/skill.py install both
```

Use `install claude` or `install codex` for one host. The helper reads the reviewed source tree and installs the same files checked against the ZIP. It does not fetch dependencies, launch an assistant or change model permissions.

Start a new session. In Claude Code try the first line, or use the second in Codex. In Codex CLI you can also check `/skills`.

```text
/folkex-blender-studio Plan three poses for a shy creature greeting a friend. No rendering.
$folkex-blender-studio Plan three poses for a shy creature greeting a friend. No rendering.
```

Expect distinct choices for the gaze, ears and weight shift without creating files. For a practical check, request the expression example in a fresh folder and confirm that you can open both files. [Direct Blender commands](workflows.md#rebuild-the-gallery)

## Claude on the web

1. Review the ZIP before uploading. Uploading shares those files with the host. Use only a copy cleared for your account or organization.
2. Enable code execution and file creation if your account permits it. In [Claude Plugins](https://claude.ai/plugins), choose **Add** and **Upload plugin**. In the earlier layout, use **Customize → Skills → + → Create skill → Upload a skill**. See [Anthropic's current instructions](https://support.claude.com/en/articles/12512180-use-skills-in-claude).
3. Upload the [single-skill ZIP](../downloads/folkex-blender-studio.zip?raw=1) intact. Enable it and start a chat. Ask for a critique of an image you are allowed to share. A useful test is whether the critique separates visible fur direction from unverified rig settings.

Web upload and local file installation are separate routes. A web chat cannot be assumed to have your desktop Blender executable, projects or licensed add-ons. Use local Blender for the bundled renders.

### Tested plugin upload

For the plugin layout, upload [folkex-studio-plugin.zip](../downloads/folkex-studio-plugin.zip?raw=1) in **Plugins → Add → Upload plugin**. Use it instead of a second copy of the same skill. After Claude shows **Added**, choose **Try in chat** and ask for the garden name, hop playback range and edit frame. The expected answers are Cloverbank, frames 1–32 at 24 fps and frame 33. Ask the host to check its tools before requesting a render or archive audit. The hosted test environment lacked Blender and bsdtar. See the [test report](review.md).

## ChatGPT private preview

Choose **Try in chat** on the private plugin page. For a planning check, ask for a one-second greeting and a silent phone test. In the tested web session, the assistant could read skill references but hosted Python could not locate the installed script by path. A separately attached plugin ZIP made the script accessible to Python. Sharing files with a host is optional. For private work, run the supplied tools locally and share a redacted result if needed. The [acceptance report](review.md#acceptance-results) lists the tools available during testing.

## Troubleshooting and updates

- **No skill appears.** Check the folder depth, uppercase `SKILL.md`, workspace trust and organization policy. Start a fresh session. If you have more than one installation, move the older copy outside every discovery folder.
- **A render fails to start.** Run `blender --version` or use its full executable path. The gallery was built with Blender 5.3. Give the host access to a fresh output directory. For direct commands, start from the repository root.
- **Inspection stops.** The [audit tools](workflows.md#inspect-a-project) need Python 3.11+, bsdtar for archives and FFmpeg or imageio-ffmpeg for media. An unreadable archive or missing original leaves that comparison unresolved.
- **Update or uninstall.** Move the installed folder outside the host's skills directory. Keep local edits in a separate backup. Install the reviewed replacement, or leave the folder out to uninstall. The helper accepts identical copies and stops on differences. Manage hosted copies in Claude's interface. Local projects and review outputs remain under your control.
