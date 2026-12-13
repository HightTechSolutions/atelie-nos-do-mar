# Photo treatment (studio beige)

Tool: `materiais/tratadas/_tool/treat3.py` (git-ignored, venv `.venv-photo`, rembg `isnet-general-use`). One photo per run: the PC has 8 GB.

- Mask the whole photo, then `--crop` for a close-up: the model fails on a crop alone (drops the bag body).
- The model drops pieces: colored yarn back with `--sat N` (wall is near-neutral), black yarn with `--dark N`, a keychain/gloss with `--add box,hmax,smin`, metal rings with `--keep box`.
- Warm wall shadow: `--warm-shadow` only for non-warm bags (Alga). It eats black yarn (dark = warm hue) and dark orange: for black bags use `--deshadow h0,h1,smax,vmax,vmin` with vmin ~70.
- Holes after shadow removal are refilled when not connected to the outside; `--fill-holes` closes small stitch gaps only (big ones are real wall).
- Gray wall next to saturated yarn (Cerejinha, Moranguete): `--erase-neutral box,smax`. Long light glare along a black strap: `--cut-rim V`.
- Hand holding the strap: crop just below it; a rectangular `--erase` leaves a visible square step.
- A tilted bag: `--rotate` (negative = clockwise) + `--top-cut` so the cut strap ends sit on the top edge.
- Same bag in several photos: keep accessories in all of them (the Castanha gloss) and `--match` the color to the approved photo.
