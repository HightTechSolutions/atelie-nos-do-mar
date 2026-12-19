# Photo treatment (studio beige)

Tool: `materiais/ferramentas/tratamento-fotos/treat3.py` (git-ignored, venv `.venv-photo`, rembg `isnet-general-use`). One photo per run: the PC has 8 GB.

- Mask the whole photo, then `--crop` for a close-up: the model fails on a crop alone (drops the bag body).
- The model drops pieces: colored yarn back with `--sat N` (wall is near-neutral), black yarn with `--dark N`, a keychain/gloss with `--add box,hmax,smin`, metal rings with `--keep box`.
- Warm wall shadow: `--warm-shadow` only for non-warm bags (Alga). It eats black yarn (dark = warm hue) and dark orange: for black bags use `--deshadow h0,h1,smax,vmax,vmin` with vmin ~70.
- Holes after shadow removal are refilled when not connected to the outside, up to `--refill-max` (default 0.2% of the image). The inside of a strap loop is an enclosed hole too: keep the limit low for black bags, raise it (0.05) when a detail is lost (the Alga's orange flower). `--fill-holes` closes small stitch gaps only.
- A light glare along a black strap and the shadow of a cord on a red bag (same hue as the yarn): `--cut-rim`, or a feathered `--erase` box beside the cord.
- Gray wall next to saturated yarn (Cerejinha, Moranguete): `--erase-neutral box,smax`. Long light glare along a black strap: `--cut-rim V`.
- Hand holding the strap: crop just below it; a rectangular `--erase` leaves a visible square step.
- A tilted bag: `--rotate` (negative = clockwise) + `--top-cut` so the cut strap ends sit on the top edge.
- Same bag in several photos: keep accessories in all of them (the Castanha gloss) and `--match` the color to the approved photo.
