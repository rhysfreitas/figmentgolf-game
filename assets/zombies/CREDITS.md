# Zombie look test: asset credits

Everything in this folder is derived from the **Microsoft Rocketbox Avatar Library**
(https://github.com/microsoft/Microsoft-Rocketbox, commit 0943055, 2 October 2022),
© 2020 Microsoft, released under the **MIT License** (`LICENSE-rocketbox.md`, a copy of the
library's own). MIT allows copying, modifying and redistributing in a public repository,
provided the copyright notice and licence travel with the files, which is what that file is.

The originals are realistic rigged humans (3ds Max Biped skeleton, about 7,000–8,300
triangles) and motion-captured clips. Figment Golf's changes, made by the pipeline in
`tools/zombie-look/`: textures repainted as zombies (skin, eyes, blood, wounds, torn and
filthy clothes; see its README), resized to 1024 px or less, a decimated far mesh with baked
vertex colours added, animations trimmed to rotations and the pelvis's position.

| File | Rocketbox source | What it is |
|---|---|---|
| `cast/astronaut.glb` | `Fire_Male_03` | astronaut, with gear of our own |
| `cast/astronaut_orange.glb` | `Fire_Male_03` | astronaut orange, with gear of our own |
| `cast/dock_worker.glb` | `Construction_Male_08` | dock worker |
| `cast/mission_crew.glb` | `Medical_Female_03` | mission crew |
| `cast/scientist.glb` | `Medical_Male_03` | scientist |
| `cast/flight_commander.glb` | `Pilot_Male_03` | flight commander |
| `cast/miner.glb` | `Construction_Male_02` | miner, with gear of our own |
| `cast/conductor.glb` | `Pilot_Male_01` | conductor |
| `cast/ride_mechanic.glb` | `Construction_Male_04` | ride mechanic |
| `cast/park_guard.glb` | `Security_Male_01` | park guard |
| `cast/soldier_cap.glb` | `Military_Male_02` | soldier cap |
| `cast/soldier_helmet.glb` | `Military_Male_04` | soldier helmet |
| `cast/soldier_woman.glb` | `Military_Female_01` | soldier woman |
| `cast/mountain_trooper.glb` | `Military_Male_05` | mountain trooper |
| `cast/army_surgeon.glb` | `Medical_Male_01` | army surgeon |
| `cast/officer.glb` | `Pilot_Male_02` | officer |
| `cast/visitor_man.glb` | `Male_Adult_02` | visitor man |
| `cast/commuter.glb` | `Business_Male_03` | commuter |
| `cast/visitor_woman.glb` | `Female_Adult_08` | visitor woman |
| `anims.glb` | `Assets/Animations/…`: `m_walk_bruised`, `m_walk_drunk`, `f_walk_drunk`, `f_walk_injured`, `m_run_injured`, `f_run_injured`, `m_idle_drunk_01`, `m_try_door_inwards`, `m_knock_door` | motion-captured clips (walk_bruised, walk_drunk, walk_stagger, walk_injured, run_injured, run_hunched, idle_drunk, try_door, knock_door) |
| `anims.json` | measured from the clips' motion-extraction helper | each walk's speed (m/s) and length |

The reaching arms, the lunge's lean, the jaw and the head tilt are added in code
(`src/zombie-look/`), not in the files.

## friends/ (the players beside you in a group game)

`Male_Adult_13`, `Female_Adult_01`, `Male_Adult_01` and the walks, crouch and work clips are Rocketbox too (same licence), textures
resized. The golf swing is from the CMU Graphics Lab Motion Capture Database (mocap.cs.cmu.edu, subject 64), free for any use; the
database was made with funding from NSF EIA-0196217.
