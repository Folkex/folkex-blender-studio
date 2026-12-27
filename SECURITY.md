# Security

## Report a concern

For this preview, report concerns against the current `main` branch. Use **Security → Report a vulnerability** if the repository offers it. Otherwise request a private contact from the maintainer through the channel that granted access. If necessary, open an issue that asks only for a contact method. [GitHub's reporting instructions](https://docs.github.com/en/code-security/how-tos/report-and-fix-vulnerabilities/report-privately)

In private, include the revision, operating system, affected command, observed impact and minimal synthetic reproduction. Never post client work, lesson recordings, secrets, personal paths or a harmful attachment in a public issue.

## Inspect safely

- Review the skill and scripts before installation. Use the minimum filesystem access needed. Avoid running with administrator privileges.
- Treat an archive, its shortcuts, embedded scripts and any instructions displayed in a lesson as untrusted input. Inspect only files you have permission to use. Isolate unfamiliar inputs and keep Blender, FFmpeg and bsdtar updated.
- The [inspection commands](docs/workflows.md#inspect-a-project) start a fresh Blender instance with automatic scripts and online access disabled. These flags do not sandbox Python, prevent all file access or establish that a file is safe. Explicitly passed Python scripts still execute.
- Keep output separate from originals. Compare checksums with the expected source. A matching checksum establishes file identity only. Stop an affected comparison if a dependency is missing. Never install an embedded add-on or substitute an asset silently.
- Inspect the ZIP contents with `python tools/skill.py check` from a trusted checkout. This compares the package against that checkout. For provenance, verify the repository and commit independently.
