# Harry: character design notes

Harry is the character for the airport-themed personal site. Everything here is a mockup; nothing is on the live site yet.

## Chosen design
- **Current pick: `harry-open-shirt-1.png`**, used in `../8-stickers.html` with the SVGs in `stickers/`.
- Adult man, mid twenties. Short, ordinary black haircut (closely trimmed sides, ears, eyebrows and forehead visible). Thin round metal glasses. Easy closed-mouth smile, rested eyes.
- Boxy faded-navy short-sleeve shirt, open over a white T-shirt, dark trousers, plain canvas tote.

## What to keep to
- Casual clothes that don't have to look airport-related. Airport and tech hints are added later as stickers or accessories.
- Shoulders level, clothes not sliding off, no smudges on the face.
- Hair shorter than typical anime hair.

## Images and prompts
| Image | Prompt | Status |
|---|---|---|
| `harry-open-shirt-1.png` | `casual-4-open-shirt.txt` | chosen |
| `harry-open-shirt.png` | `casual-4-open-shirt.txt` | other take, better-drawn tote |
| `harry-tee.png` | `casual-1-tee.txt` | possible second outfit, face differs |
| `harry-casual.png` | `ground-crew-v2-casual.txt` | earlier, bomber jacket |
| `harry.png` | `ground-crew.txt` | first version, ground crew |

The `-original.webp` files are the untouched images with a green background.

## Generating more (image-gen skill, PixAI)
- The chosen images used Tsubaki 3.5 (model id `2084181602237314823`), XL, 3:4, 1 image per run, with the LoRAs "messy art style" and "rough".
- `image-gen.json` may still name Tsubaki 3.5 Flash with 4 images, which costs credits. Check it against the form first.
- Free vouchers were used for Tsubaki 3.5. Check the live price and ask before every generation.
- These LoRAs tend to add hearts, stars and fake signatures, which need cleaning up.

## Known flaws and open questions
- The tote in the chosen image is an odd narrow cone; the stickers mostly hide it.
- The open-shirt and tee versions don't look like the same person. An outfit switcher needs one face regenerated to match.
- Not decided: whether Harry goes on the live site, and where (an intro scene or an About me page).
- `harry.png` and the others stop at the chest or waist. The avatar dashboard mockup needs a full-body figure.
