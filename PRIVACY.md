# Privacy and local files

Folkex Studio for Blender · Private preview · Reviewed 27 December 2026

The supplied Python scripts run on the machine or environment where you invoke them. They contain no Folkex telemetry, analytics client, account registration, remote storage or automatic upload. Folkex operates no server for this skill. Installing the local folder does not give Folkex access to your files.

## What the tools handle

| Operation | Inputs | Files left in your environment |
| --- | --- | --- |
| Install or check | Skill source, package, target folder | Installed copy or ZIP, plus local terminal output |
| Inspect a library | Selected folder, archive entries, media headers and project data | Reports with names, paths, checksums, dimensions and dependency details |
| Sample a recording | Selected video and requested times | Still images or short audio excerpts that can include faces, voices and on-screen information |
| Generate a study | Bundled code, chosen settings and output folder | Editable scenes, renders and any frames you request |

There is no automatic expiry for these local files. You choose where to store them and when to remove them. Review backups, sync folders, Blender temporary files and shell history separately. Keep reports and excerpts outside shared repositories.

## What other services may receive

The assistant you choose may process prompts, attached files, commands, tool results and session records under its own settings and contract. Uploading a ZIP to Claude sends the package to that service. A local install does not guarantee that the surrounding assistant runs offline. Check [Claude Code data usage](https://code.claude.com/docs/en/data-usage), [Anthropic privacy](https://www.anthropic.com/legal/privacy) and [OpenAI privacy](https://openai.com/policies/privacy-policy/) for the host you use. A managed workspace can have its own controls. An authorized download also contacts the selected publisher.

For sensitive work, run reviewed scripts directly in an isolated local environment. Share only redacted findings with an assistant. Protect source paths, recordings and licensed material. [Safe inspection](SECURITY.md)

## Support and control

If you choose to open a GitHub issue, the maintainers and anyone with access to that issue can see your account name and what you submit. Use synthetic examples. The maintainers use those messages to respond to reports. GitHub hosts and retains the discussion under its [privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement). Use GitHub's editing and deletion controls or contact the maintainers through the repository for help. For sensitive questions, request a private channel without sharing personal details.

This notice describes the supplied tools. Reassess it before introducing a hosted service, telemetry, a form or an external connector.
