# Music Visualiser

Three music toys that run in the browser. No build step and no server code: plain HTML, CSS and JavaScript.

- `site/board/` is the Loop Board: loops, cables, effects, a timeline that builds loops from samples, and 52 pictures.
  - `index.html` is the board itself.
  - `pictures.js` holds the pictures.
  - `samples.js` holds the ready-made samples for the timeline.
- `site/pocket/` is Pocket Loop, the phone version: one small screen and sixteen pads. Four groups of sixteen sounds, each group with its own patterns of 1 to 16 bars, scenes chained into a song, a fader with recorded movement, swing, undo and hold-down effects. It borrows `pictures.js` from the board.
- `site/visualiser/` is the play-along visualiser: keys and drum pads with a simple loop recorder.
- `site/index.html` is the front page linking to all three.

## Run it on your own computer

Open `site/index.html` in a browser. Or serve the folder:

    npx serve site

## Deploy

The `Dockerfile` copies `site/` into a small Caddy web server. Railway picks the Dockerfile up by itself and sets the `PORT` it should listen on.

## Notes

- Sound only starts after a click or key press. Browsers require that.
- Tunes are saved in the browser they were made in.
- Some pictures flash.
