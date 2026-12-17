# Crucible

An ongoing series of real-time graphics studies.

Each piece takes one narrow technical question — how cloth settles, how a splat
cloud resolves, how type behaves as a cast object — and follows it far enough to
learn something. These are studies, not products. They're built to be looked at,
pulled apart, and abandoned when the question runs out.

Live at the repo's GitHub Pages URL. Or clone it and open `index.html` — it works
the same either way.

---

## The studies

| No. | Piece | | |
|:--|:--|:--|:--|
| 03 | **Mercury** | — | _pending rebuild_ |
| 04 | **Torsion** | — | _pending rebuild_ |
| 05 | **Torsion 2.0** | — | _pending rebuild_ |
| 06 | **Weft** | Real-time cloth study — four scenes, three woven fabrics, drop-in image printing | [`/weft/`](./weft/) |
| 07 | **Cast** | Kinetic typography as a cast, lit, physical object | [`/cast/`](./cast/) |
| 08 | **Solve** | GPU compute fluid — pressure solve in WebGPU | [`/solve/`](./solve/) |
| 09 | **Torsion Pineapple** | Imported mesh driven through a torsion field | [`/torsion-pineapple/`](./torsion-pineapple/) |
| 10 | **Anneal** | Gaussian splats resolving out of disorder | [`/anneal/`](./anneal/) |
| 11 | **Living Bokeh** | Flocking motes blurred by a real thin-lens rack focus | [`/living-bokeh/`](./living-bokeh/) |
| 12 | **Glyph** | A flat SVG mark given per-shape dimensional form | [`/glyph/`](./glyph/) |
| 13 | **Cockle** | Two mirrored craft-paper panels peel open on a fixed top-down camera | [`/cockle/`](./cockle/) |
| 14 | **Armature** | A raymarched SDF creature with no mesh and no rig — a smooth-min skeleton animated frame by frame, watching the cursor | [`/armature/`](./armature/) |
| 15 | **Telecine** | Live playback of exported keyframe animation data — a canvas engine that interpolates a hand-authored JSON schema at any point on the timeline, fully scrubbable | [`/telecine/`](./telecine/) |
| 16 | **Intaglio** | A carved height field decides where one image dissolves through another, and dwell builds visible relief | [`/intaglio/`](./intaglio/) |
| 17 | **Riser** | Molten metal poured into a mold and solidified — a real-time WebGPU MPM phase-change study | [`/riser/`](./riser/) |
| 18 | **Repoussé** | A wordmark that reads as flat, printed type at rest and gains real extruded depth, letter by letter, the longer the cursor dwells | [`/repousse/`](./repousse/) |
| 19 | **Sprocket** | A raymarched camera flythrough locked to a from-scratch virtual-scroll engine — real scroll eases into a virtual value that alone drives the camera, a rotating sprocket gear, and every set-piece | [`/sprocket/`](./sprocket/) |
| 20 | **Rosette** | A genuine four-plate halftone screen — angled C/M/Y/K dot grids sampled per-pixel from real scene luminance — over a raymarched automotive metallic-flake material with Fresnel flip-flop color shift and angle-driven sparkle | [`/rosette/`](./rosette/) |
| 21 | **Flock** | A plush octopus as a position-based soft body — a shape-matched head cloud and eight tethered arm chains — under 64 instanced shells of fur with a paintable groom map, fur-lag springs and Kajiya-Kay strand lighting; arms reach for and coil around a stick | [`/flock/`](./flock/) |
| 22 | **Grommet** | Plush athletes playing against you — standing position-based soft bodies under shell fur, in a cloth kit with no fur beneath it: a leopard returns your serve with a wooden racquet (string-plane contact, forehand or backhand, a bonk on the head), a polar bear goalkeeper dives for your shot and hauls himself back up | [`/grommet/`](./grommet/) |
| 23 | **Bolster** | A Street Fighter–style plush fighting game — Grommet's and Flock's soft-body plush (a polar-bear boxer, a capoeira octopus whose tentacles are Flock's pull, a tennis leopard, a sumo panda, a giraffe whose neck stretches out of shot) on a deterministic, integer, rollback-ready 60 Hz sim, against a CPU at three difficulties | [`/bolster/`](./bolster/) |
| 24 | **Tusche** | A real-time sumi-e watercolour — ink and water soak through simulated paper fibre as a porous medium on the GPU: fronts that break where a fibre wicks, blooms that grow the longer the brush rests, backruns, wet-in-wet sumi, vermilion and gold, crisp dried rims and a gold-leaf sheen | [`/tusche/`](./tusche/) |
| 25 | **Meniscus** | A 24–70mm zoom lens modelled entirely in code from its service schematic — lathe-turned barrels, ribbed grips, spherical-surface glass in four moving groups, a nine-blade iris — rendered three ways from one model (hyper-real studio glass, tinted schematic, black-and-white line art) with back-face-hatched section cuts, an exploded view and leader-line callouts | [`/meniscus/`](./meniscus/) |
| 26 | **Quillon** | An original energy-blade hilt kitbashed from imaginary donor parts (doorknob pommel, handlebar grip, lens-hood crystal chamber) by a seeded part generator — ignition with a fresnel-glow blade, bloom, blade-light spill and a synth hum, five finishes with wear, and the same three renders, hatched section cuts and exploded parts view as Meniscus | [`/quillon/`](./quillon/) |

Studies 03–05 were lost to a storage failure and are being rebuilt. They'll be
added here as they land. Numbering follows build order, not merit — it starts at
03 because the first two experiments weren't kept.

---

## Motion tools

[Type Under Tension](./type-under-tension/index.html) turns text or an outlined SVG into
brushed steel slats. Drag the crease, save two poses, and export a 1080p
transparent PNG still or a numbered PNG sequence at 24 or 30 fps.

---

## Tech

Built on [Three.js](https://threejs.org/), dropping to raw **WebGL** and
**WebGPU** where a study calls for it. Solve is pure WebGPU compute with no
Three.js at all.

**Single-file architecture.** Every study is one self-contained HTML file with
its shaders, geometry, fonts and textures inlined. There is no build step, no
package install, and no server required to view one — open the file in a browser
and it runs. The `src/` trees they were authored from live outside this repo;
what's committed here is the built artifact, which is the thing meant to be read
and shared.

This makes the files large (Cast is ~1 MB, Torsion Pineapple ~1.6 MB) and that's
the deliberate trade: a study you can email to someone, or open in five years,
beats a study that needs a working toolchain.

A modern browser with WebGL2 is required; Solve additionally requires WebGPU
(Chrome 113+, Edge 113+, or Safari 18+).

### Controls

Each piece carries its own panel and shares a common set of keys:

| Key | |
|:--|:--|
| `C` | toggle the control panel |
| `space` | pause / resume |
| `R` | reset |
| `← →` | scrub the timeline |
| drag | orbit the camera |

Individual studies add their own — Anneal cycles backdrops with `B`, Torsion
Pineapple replays with `G`.

Every study also carries a small index link in the top-left corner (`No. NN`)
that opens the series index and links across to the other pieces.

---

## Attribution

Studies **09 (Torsion Pineapple)** and **10 (Anneal)** are built from the
"Pineapple" mesh by **Rainbow** — <https://sketchfab.com/encoded01> — used under
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

If you reuse either study, or the mesh data extracted into them, that
attribution has to travel with it.

---

## Archive

`/archive/` holds a handful of older, unrelated prototypes — ad-intelligence
dashboards, a 3D racket configurator, a field-morph sketch. They predate this
series, share none of its design language, and are kept only so their links
don't rot. Nothing in there is part of the series.
