# Contributing

For every Make It Real release, [show the original game and the complete upgrade](examples/make-it-real/README.md#before-and-after-for-each-release) before the engineering comparisons. Include a matched still and a short video for each featured route. Run the gallery tests and review the actual frames before publishing.

Create a focused branch, explain the visual problem and describe how another person can reproduce the result. Keep documentation, code, tests and commit messages in English.

1. Keep exercises independent of private data, third-party scenes and paid resources. Supply the original generator and a focused test.
2. Use synthetic fixtures for archive and media tests. Never add lesson footage, transcripts, exercise files, credentials, logs or machine-specific paths. Treat links and embedded scripts as data.
3. Use a new output folder. Render, reopen and inspect generated scenes. Check image metadata for local paths. Keep the preview allowlist in `.gitignore` limited to reviewed original renders and the short studio loop. Keep editable scenes and individual animation frames local.
4. Run the [checks](docs/workflows.md#verification). State which tests were run, which were skipped and any version-specific warnings. Update [the changelog](CHANGELOG.md) in each change commit.
5. Keep the package self-contained under `skills/folkex-blender-studio`. Keep repository documentation and test infrastructure outside that directory.
6. Rebuild both reviewed archives with `python tools/skill.py pack` and run `python tools/skill.py check` before testing. Review new files explicitly in the manifest. Follow the [review procedure](docs/review.md#rebuild-for-review) before cutting a directory snapshot. Keep unrelated archives out of Git.
7. Read the [license map](LICENSE) and add the appropriate SPDX identifier to Python sources. Keep Blender-dependent code under GPL-3.0-or-later. Preserve the MIT notices for independent tools.

Contribute only material you have the right to license. Read the [release review](docs/publishing.md) before changing license terms. Keep private material out of issues, commits, fixtures and workflow logs. Follow [security reporting](SECURITY.md) for sensitive findings.
