# Publication review

**Decision on 27 December 2026 · Keep this preview private.** The local skill and the single-folder ZIP are ready for testing. The owner still needs to resolve the Blender script license and the rights to show the two plant libraries in public renders. A public GitHub repository, a user-installed skill and a directory listing are separate decisions.

## Blender Python

The current [MIT license](../LICENSE) is unchanged. The [Blender Foundation FAQ](https://www.blender.org/support/faq/) says that shared scripts using its Python API should also be available under the GNU GPL. The [Blender developer article](https://code.blender.org/2019/06/blender-is-free-software/) discusses GPL compatibility. Treat this distinction as a licensing question for the rights holder before external distribution.

**Proposed scope for approval.** Offer the following Blender-dependent files under GPL-3.0-or-later, with the appropriate notices and complete license text, and retain MIT for independently authored guides and standalone tooling. Verify authorship, contributions and the exact license choice first. Then update the repository notices, package manifest and ZIP together. No relicensing has been performed.

- In [scripts](../skills/folkex-blender-studio/scripts), review `coat_test.py`, `meadow.py`, `scene.py`, `studio.py` and `studio_stage.py`.
- In [tests](../tests), review `check_dependencies.py`, `check_scene.py` and `check_studio.py`. These checks are outside the skill ZIP.
- The installer, archive checker and media sampler run separately from Blender. No Blender executable is bundled.

The [Blender Extensions terms](https://extensions.blender.org/terms-of-service/) govern an add-on submission there. This project currently distributes an agent skill with scripts. A new submission route needs a separate review.

## Artwork and identity

- **Seasonal preview.** [Geo-Scatter's legal terms](https://www.geoscatter.com/legal.html) distinguish the engine, scripts, biome data and partner assets. The commercial engine license alone cannot settle every partner's terms. The archive listings for `default library.scatpack` and `GardenerPro_v1.scatpack` identify Scatter Pro and Gardener assets. Neither listing supplied a separate license file. Confirm the terms attached to the purchase for public rendered artwork, required credits and use in a downloadable project page. Retain evidence privately.
- The botanical scene, asset libraries, models, textures and presets are excluded from the skill ZIP. Only finished botanical artwork is shown on GitHub. Review older versions of the seasonal PNG in history too. If permission cannot be confirmed, keep the affected material private. Removing a link alone leaves files in history.
- **Brand.** Use Folkex Studio as the identity and “for Blender” to explain compatibility. Keep product references descriptive and avoid third-party logos or implied endorsement. See the [Blender trademark guidance](https://www.blender.org/news/reinforcing-the-blender-trademark-guidelines/). The existing directory name remains stable for installed users.
- Check that each guide is independently worded and every example can be distributed. Exclude private lesson images, narration, exercise files, client work and paid asset sources. [GitHub's terms on user content](https://docs.github.com/en/site-policy/github-terms/github-terms-of-service#d-user-generated-content) place responsibility for those rights on the uploader.

## Privacy and repository visibility

GitHub's [visibility instructions](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/managing-repository-settings/setting-repository-visibility) do not list a standalone privacy policy as a condition for opening a repository. [Licensing the work](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository) determines what others can reuse. Public forks and outside copies can survive a later change to private.

The [privacy notice](../PRIVACY.md) covers the local scripts, assistant providers and support reports. Revisit the scope if Folkex collects user information or connects an external service. Applicable obligations depend on who processes data and where users are located. For example, see the [EU guidance on personal data](https://europa.eu/youreurope/business/governance-and-sustainability/digital-and-data-compliance/data-protection-gdpr/index_en.htm). This technical review is not a legal opinion.

### Checks completed on the private preview

- Reviewed tracked paths and history for common credential patterns, local paths, contact addresses and unintended material. Checked preview metadata and author emails. This targeted check cannot rule out every secret or ownership issue.
- At review time the remote had one branch, no releases, no workflow runs or artifacts, no issues or pull requests returned, and Pages and the wiki disabled. Recheck all surfaces immediately before any visibility change. Actions logs can become public.
- Verified the 27-file archive against the sources, ran nine offline tests, checked Codex discovery and opened the six gallery studies and portrait garden in Blender 5.3 on Windows. Tested the missing-dependency guard on synthetic files. Local copies were installed for both hosts. Claude Code discovery and hosted execution remain unverified.
- Before public launch, retest the package on another workstation, review [safe reporting](../SECURITY.md), arrange a monitored private contact and obtain the owner's explicit approval. See the [roadmap](roadmap.md).

## Optional directory submissions

| Route | What is still needed |
| --- | --- |
| [Claude directory](https://support.claude.com/en/articles/13145358-anthropic-software-directory-policy) | Verify developer and support contacts, supply three working examples and review access as applicable, and confirm how its restrictions on user files and external resources apply to inspection tools. Data collection or a remote service requires an accessible privacy link. Review the [submission portal](https://claude.com/changelog/claude-directory-submission-portal) before building a listing. |
| [ChatGPT and Codex directory](https://developers.openai.com/plugins/plugin-guidelines) | Provide a published privacy policy covering data, purpose, recipients, retention and controls, plus support details and developer verification. Prepare the separate plugin manifest, approved assets and review cases. Check desktop execution eligibility in the [submission guide](https://developers.openai.com/plugins/deploy/submission). |

No directory submission, hosted upload, account connection or public release has been made. The downloadable folder is a skill package. It does not represent approval by Anthropic, OpenAI or the Blender Foundation.
