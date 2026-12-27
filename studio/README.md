# Studio
Animated clips drawn in code, 1080x1350, 30 fps.
- `wed.html` flat characters, `cam.html` 1-bit dither. Each defines `DUR` and `draw(t)` on canvas `c`; `lib.js` has easing.
- `python3 film.py NAME 1.2 3.4` saves stills to NAME.jpg; `python3 film.py NAME` renders NAME.v.mp4. `snd.py` synthesises sound.
- Join: `ffmpeg -i NAME.v.mp4 -i NAME.wav -map 0:v -map 1:a -c:v copy -c:a aac -movflags +faststart -shortest out.mp4`

## cat2: the house style
Early-2000s game cats: real fur texture, wide flat head, low ears, black eyes, small body, dark rooms with one lamp. Silent, short captions only.
- `cat2.src.js` has `cat(coat)` (coats: sand, ginger, grey, black, white, brown) with `arm`, `leg`, `tail`, `eyes`, `blink`, and three sample scenes. Copy it, keep the cat, write new scenes and captions.
- Bundle: `npm i three esbuild && npx esbuild cat2.src.js --bundle --minify --format=iife --outfile=cat2.js`, then `python3 film.py cat2`. Textures are already in `txs.js`.
- Fur photo: scikit-image `chelsea`, CC0 by Stefan van der Walt. Brick, gravel, grass and wood also come from scikit-image sample data.
