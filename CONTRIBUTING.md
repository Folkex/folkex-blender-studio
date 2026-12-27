# Contributing

Create a focused branch, explain the visual problem and describe how another person can reproduce the result. Keep documentation, code, tests and commit messages in English.

1. Keep exercises independent of private data, third-party scenes and paid resources. Supply the original generator and a focused test.
2. Use synthetic fixtures for archive and media tests. Never add lesson footage, transcripts, exercise files, credentials, logs or machine-specific paths. Treat links and embedded scripts as data.
3. Use a new output folder. Render, reopen and inspect generated scenes. Check image metadata for local paths. Keep the preview allowlist in `.gitignore` limited to reviewed original renders and the short studio loop. Keep editable scenes and individual animation frames local.
4. Run the [checks](docs/workflows.md#verification). State which tests were run, which were skipped and any version-specific warnings. Update [the changelog](CHANGELOG.md) in each change commit.
5. Keep the package self-contained under `skills/folkex-blender-studio`. Keep repository documentation and test infrastructure outside that directory.
6. When a skill file changes, rebuild the [single-skill ZIP](downloads/folkex-blender-studio.zip) with `python tools/skill.py pack` and run `python tools/skill.py check` before testing. Review new files explicitly in the manifest. Keep unrelated archives out of Git.

Contribute only material you have the right to license. Read the [release review](docs/publishing.md) before changing license terms. Keep the repository private until Folkex approves a public release. Follow [security reporting](SECURITY.md) for sensitive findings.
