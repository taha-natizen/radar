# Studio
Animated clips drawn in code, 1080x1350, 30 fps.
- `wed.html` flat characters, `cam.html` 1-bit dither. Each defines `DUR` and `draw(t)` on canvas `c`; `lib.js` has easing.
- `python3 film.py NAME 1.2 3.4` saves stills to NAME.jpg; `python3 film.py NAME` renders NAME.v.mp4. `snd.py` synthesises sound.
- Join: `ffmpeg -i NAME.v.mp4 -i NAME.wav -map 0:v -map 1:a -c:v copy -c:a aac -movflags +faststart -shortest out.mp4`
