# Release review · 30 December 2026

**Public source preview 0.196.0.** Folkex approved the license split and confirmed that its commercial licenses cover both botanical libraries and the exact editions used. The [distribution table](review.md) distinguishes the personal archive and two platform packages. No directory submission has been made. Folkex authorized public GitHub access separately from listing or submitting to either directory.

[Installation](install.md) · [Test results and listing draft](review.md) · [Release checklist](roadmap.md) · [Privacy](../PRIVACY.md) · [Security](../SECURITY.md)

## Blender Python

The [license map](../LICENSE) assigns each component one license. Every Python file identifies its terms. The source history reviewed for the change lists Folkex as the author. Earlier grants remain valid for those revisions.

- The six Blender programs `coat_test.py`, `meadow.py`, `realize.py`, `scene.py`, `studio.py` and `studio_stage.py`, plus the rangefinder and turntable Blender scripts and repository checks `check_animation.py`, `check_dependencies.py`, `check_scene.py`, `check_studio.py` and the Blender experiments in `tests/motion/` and `tests/probes/`, are distributed under [GPL-3.0-or-later](../skills/folkex-blender-studio/LICENSES/GPL-3.0-or-later.txt). Provide the corresponding source, license and notices when redistributing these programs. See the [Blender Foundation FAQ](https://www.blender.org/support/faq/) and [GNU guidance](https://www.gnu.org/licenses/gpl-howto.html).
- The guides, instructions, independent archive, media and frame planning tools, original JavaScript modules, installer, motion and scene test runners and standalone Python unit tests use [MIT](../skills/folkex-blender-studio/LICENSES/MIT.txt). Keep the required copyright and permission notice. All three archives include the six Blender source files, the license map and both full license texts.
- Blender and other external programs are separate prerequisites. The [Blender Extensions terms](https://extensions.blender.org/terms-of-service/) would require a separate review if Folkex submitted a Blender add-on.

## Botanical render rights

**Use reviewed** — show the finished, flattened seasonal gallery image on the project page. Keep the image separate from the open-source grant. Keep the plant assets, textures, scene, engine, presets and biome data out of the downloads. Do not use the plant products for an icon, watermark or trademark. The plugin icon uses the original Pip character.

| Source verified against the local archive | Contribution to the seasonal composition | Evidence |
| --- | --- | --- |
| Geo-Scatter 5.6.4 | Nine scattering systems | The [engine terms](https://www.geoscatter.com/legal.html) permit commercial use for valid licensees. Separate partner rights still apply. |
| `default library.scatpack` → `scatter_pro_library.blend` | 30 distinct source models including ground cover, leaf litter and pines | The [publisher history](https://www.geoscatter.com/docs-changelogs.html) distinguishes the legacy library from [The Plant Library](https://superhivemarket.com/products/the-plant-library). The owner confirmed coverage of the legacy edition used here. |
| `GardenerPro_v1.scatpack` → `gardener.blend` | Six models from Hydrangea, Lavender and Nerium | [Gardener Pro](https://superhivemarket.com/products/gardener/faq) links the [Superhive Royalty Free license](https://superhivemarket.com/page/royalty-free-license). The owner confirmed coverage of this edition. |

SHA-256 comparison matched both working libraries to their archived originals. Each of the 36 source names in the composition matched exactly one library. The current and earlier seasonal PNGs in Git history are finished renders. The store allows personal, educational and commercial use by the purchaser while restricting redistribution of the products and use in brand marks. This supports the gallery use above under the licenses confirmed by the owner. Neither possession of an archive nor the current product page alone proves a prior purchase. No invoice or individual written clearance from the vendors was reviewed. Retain proof of entitlement privately and recheck any different use or purchase-specific restriction.

Use Folkex Studio as the brand and “for Blender” to describe compatibility. Keep third-party names descriptive and avoid their logos or an implication of endorsement. See the [Blender trademark guidance](https://www.blender.org/news/reinforcing-the-blender-trademark-guidelines/) and [Geo-Scatter terms](https://www.geoscatter.com/legal.html).

The optional [Video Depth Anything implementation](https://github.com/DepthAnything/Video-Depth-Anything#license) and [Small checkpoint](https://huggingface.co/depth-anything/Video-Depth-Anything-Small) are separately obtained under Apache-2.0. Only the Folkex integration and an original North Passage comparison are in this repository. Revisit the upstream licenses and dependency notices before bundling a runtime or changing the checkpoint.

## Privacy and visibility

The [privacy notice](../PRIVACY.md) describes the local scripts, host assistants, user-controlled outputs and support reports. Reassess it before collecting user information or adding a service. Obligations depend on data use and jurisdiction. See the [EU guidance on personal data](https://europa.eu/youreurope/business/governance-and-sustainability/digital-and-data-compliance/data-protection-gdpr/index_en.htm). This is a technical release review, not legal advice.

Before the repository became public, the review covered four remote branches, 959 commits, 2,085 distinct file objects, six ZIPs and one workflow run. The test RAR contains synthetic inputs. A text pattern inside the animated preview was entirely within compressed pixels. There were no issues, releases or workflow artifacts. Pattern checks have limits. Review new contributions and logs before sharing. Keep lessons, recordings, proprietary exercises, client files, receipts and raw test conversations private.

GitHub's [visibility instructions](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/managing-repository-settings/setting-repository-visibility) describe the effects on logs and forks. Copies can survive later visibility changes. Review [GitHub's content terms](https://docs.github.com/en/site-policy/github-terms/github-terms-of-service#d-user-generated-content) before opening the repository. Directory listings have [additional requirements](review.md#directory-submissions).
