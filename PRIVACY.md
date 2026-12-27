# Privacy and local files

Folkex Studio for Blender · Reviewed 27 December 2026

The supplied Python scripts run on the machine or environment where you invoke them. They contain no Folkex telemetry, analytics client, account registration, remote storage or automatic upload. Folkex operates no server for this skill. Installing the local folder does not give Folkex access to your files.

## What the tools handle

| Operation | Inputs | Files left in your environment |
| --- | --- | --- |
| Install or check | Skill source, package, target folder | Installed copy or ZIP, plus local terminal output |
| Inspect a library | Selected folder, archive entries, media headers and project data | Reports with names, paths, checksums, dimensions and dependency details |
| Sample a recording | Selected video and requested times | Still images or short audio excerpts that can include faces, voices and on-screen information |
| Generate a study | Bundled code, chosen settings and output folder | Editable scenes, renders and any frames you request |
| Make It Real | A selected still, clip, depth plate, panorama, Blender file or Three.js scene | Local previews, a working copy, material names or shot statistics. Encoded videos can carry original audio. The Three.js layers work in the host scene's memory. The optional flight demo embeds a selected HDR file in its local HTML. Keep that build private unless redistribution is authorized. |
| Automatic video depth and atmosphere | The selected video and a trusted local Video Depth Anything Small installation | Frames pass to the local model. Temporary predictions, intermediate effect movies and the job description use the output volume and are cleaned up on normal exit. A crash may leave files there. Optional camera tracking writes local motion estimates, feature counts and residuals. Its optional diagnostic overlay shows the source footage and tracked points. Automatic exposure writes local frame times, metered luminance and exposure values to a CSV. Keep the resulting movie and reports private if the source is sensitive. The optional `--remember` flag stores only the installation path in `~/.config/folkex/video-depth.json`. Remove that file to forget it. Inference needs no upload or account. |

The supplied archive and media scripts pass only the locale setting and, on Windows, the system directory to their reader subprocesses. The host process and other tools can have their own settings.

There is no automatic expiry for these local files. You choose where to store them and when to remove them. Review backups, sync folders, Blender temporary files and shell history separately. Keep reports and excerpts outside shared repositories.

## What other services may receive

The assistant you choose may process prompts, attached files, commands, tool results and session records under its own settings and contract. Uploading a ZIP to Claude sends the package to that service. A local install does not guarantee that the surrounding assistant runs offline. Check [Claude Code data usage](https://code.claude.com/docs/en/data-usage), [Anthropic privacy](https://www.anthropic.com/legal/privacy) and [OpenAI privacy](https://openai.com/policies/privacy-policy/) for the host you use. A managed workspace can have its own controls. An authorized download also contacts the selected publisher.

For sensitive work, run reviewed scripts directly in an isolated local environment. Share only redacted findings with an assistant. Protect source paths, recordings and licensed material. [Safe inspection](SECURITY.md)

## Support and control

Use [Folkex support](https://folkex.com/contact) for help, corrections or privacy requests. Identify the product as Folkex Studio for Blender. Include the version, the operating system and a synthetic example. Omit credentials, client files, personal paths and licensed materials.

When you contact us, Folkex receives the details you provide, such as your name, email, company and message. The site also handles limited operational and security data. Folkex uses these details to answer your question and protect the service. Hosting, communications and other service providers may process them. The [website privacy policy](https://folkex.com/privacy) explains international processing, disclosures and your rights. Correspondence is kept as reasonably necessary to handle the request, maintain records or satisfy legal duties. Ask through the same channel to access, correct or delete your information. Identity verification may be required.

If you choose to open a GitHub issue, the maintainers and anyone with access to that issue can see your account name and what you submit. A public issue can be copied and indexed. Use synthetic examples. The maintainers use those messages to respond to reports. GitHub hosts and retains the discussion under its [privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement). Use GitHub's editing and deletion controls or contact the maintainers for help.

Removing the skill leaves the files you generated in place. Use the controls of your assistant or workspace to manage its copy, chat history and attachments. Folkex cannot delete data held in your local folders or assistant account.
