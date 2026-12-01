# Spanish studio source media follow-up

## Embedded assets recovered from the InDesign source

`designcraft-cli run --in /tmp/WEB_CONOCENOS.indd --cmd 'file.open={"path":"/tmp/WEB_CONOCENOS.indd"}' --cmd 'links.copyTo={"dir":"/tmp/conocenos-extract"}' --cmd 'file.exportIdml={"path":"/tmp/WEB_CONOCENOS-extract.idml","embedImages":true}'` opened and extracted the source. `links.list` reports the original Windows paths as missing and `storage: embedded`; the extracted copies are available under `/tmp/conocenos-extract` on the source machine.

| InDesign asset | Embedded type and original size | Source location | Intended use and blocker |
| --- | --- | --- | --- |
| `Monochrome Shop Interior Sketch.png` (asset 53) | PNG, 1430 × 1100; extracted copy is JPEG | `D:/Documents/00_SENS ' HAC/B. REDES I WEB I ESTRATEGIA/1_WEB/Monochrome Shop Interior Sketch.png` | Mission sketch; visually matches the already published `reference-intake/editorial/monochrome-shop-interior-sketch` media. Spanish content now references this stable ID using the supported `media`/`full` block. |
| `juan-miguel-agudo-NhwnmZ-vddo-unsplash.jpg` (asset 89) | JPEG, 4016 × 6016; extracted copy is 1004 × 1504 | `D:/Documents/00_SENS ' HAC/03. Gráfico sens hac/01_BRANDING/04_fotografies/juan-miguel-agudo-NhwnmZ-vddo-unsplash.jpg` | Source photo in the trajectory region. It is not the beige crushed-stone photo seen in the PDF, so it remains unmapped pending owner confirmation of its intended role. |
| `image` (asset 83) | Embedded BMP, 1898 × 259 | Embedded in the InDesign document; no external source path | Wide wordmark graphic in the source. It may be the divider treatment, but its exact role and approval are unconfirmed. |
| `image 2` (asset 87) | Embedded BMP, 236 × 63 | Embedded in the InDesign document; no external source path | Smaller wordmark graphic in the source. Its exact role and approval as the divider remain ambiguous. |
| `4.jpg` (asset 71) | JPEG, 6667 × 3750; extracted copy is 801 × 450 | `D:/Documents/00_SENS ' HAC/01. PROYECTOS/PORTFOLIO/01_La Trobada/RENDERS/4.jpg` | La Trobada render; the already published `reference-intake/conocenos/la-trobada` URL returns HTTP 200, so its existing stable ID is retained. |
| `crushed-rock` (historical uploaded asset) | Processed web image; historical source differs in bytes/dimensions from PDF extraction | Historical media pipeline record | The beige cracked-stone photo in the PDF visually matches the already published `reference-intake/editorial/crushed-rock` media. Spanish content now references this stable ID using the supported `media`/`full` block. |

Other extracted embedded/referenced assets are `Asset 1.png` (PNG 208 × 39, `D:/Documents/00_SENS ' HAC/03. Gráfico sens hac/01_BRANDING/02_logotip + simbol/1x/Asset 1.png`), `logotip-senshac.png` (PNG metadata 3377 × 625, same branding folder; extracted bytes identify as TIFF), `ester.jpg` (JPEG 1130 × 1303, `D:/Documents/00_SENS ' HAC/B. REDES I WEB I ESTRATEGIA/1_WEB/ester.jpg`), `simbol-senshac.png` (PNG 732 × 732, same branding folder), and `Gemini_Generated_Image_bbuhzgbbuhzgbbuh.jpg` (JPEG 1696 × 2528, `D:/Downloads/Gemini_Generated_Image_bbuhzgbbuhzgbbuh.jpg`). The two BMP wordmark assets have no filesystem source path. These other images were not mapped to the three requested placements.

## Supported publication path and required owner action

Content stores `mediaId` references only; no local media directory or checked-in asset resolver exists. The web consumer turns an ID into `https://media.senshac.com/images/<id>/<width>.webp` (or AVIF). The media-runner owner documents the producer path in `NacoSolutions/senshac-media-runner/docs/media-runner-contract.md` and `NacoSolutions/senshac-media-runner/.github/workflows/process-media.yml`. No duplicate upload was needed: the historical mission sketch, crushed-rock photo, and La Trobada media URLs were verified to return HTTP 200 at their public 1280.webp variants.

The remaining media action is owner confirmation of the correct Sens*Hac divider candidate and whether asset 89 belongs in the trajectory section. The existing generic `media`/`full` block supports placing a divider image without new contract fields, but the approved bitmap and alt treatment should be confirmed before referencing either embedded BMP. This repository does not upload objects, establish R2 keys, or change Tina/Astro configuration.

No assets were uploaded or referenced speculatively. The existing CODIC wording and “Premios Extraordinarios” row remain unchanged. Live visual inspection at `https://senshac.com/es/studio` currently displays a generic hero page rather than the studio editorial blocks, so it cannot validate this content mapping.
