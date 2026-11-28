# FORM — browser workout coach

React and JavaScript live webcam version of the squat and push-up coach. Pose estimation runs in the browser with MediaPipe Tasks Vision; webcam frames are not sent to an application server. Form analysis and rep scoring are local JavaScript modules. The interface uses copied shadcn-style JavaScript primitives and Lucide icons.

## Run locally

Install Node.js (18 or newer) with npm, then from this directory:

```sh
npm install
npm run dev
```

Open the Vite URL shown in the terminal. Allow camera access. Webcam access requires localhost or HTTPS. The first session needs internet access to load the MediaPipe WASM files and pose model.

## Core logic tests

```sh
node --test src/core/coaches.test.js
```

The tests cover vector angles, medians, rule penalties, landmark smoothing, rep state transitions, half reps, push-up plank abandonment, and persistent form faults.

## Current scope

- Live webcam input; one visible person. A second detected person pauses counting.
- Squat tracking with lower-body front/side view detection and depth/tempo ratings.
- Floor push-up tracking using arms, hips and legs, with depth/body-line/tempo/extension ratings.
- On-screen rep history and session score summary.
- No voice generation or saved dashboard video.

The browser uses tolerant counting independently of the original Python scoring scripts. Film push-ups from the side.

### Focused tracking and rep ratings

- Squats require hips, knees and ankles. The ankles provide the reference for
  knee bend; face, arms, shoulders, heels and toes do not block tracking.
- Floor push-ups require shoulders, elbows, wrists, hips, knees, ankles and toes.
  Face and heels are not required. Use a side view near floor level, with hands
  and toes on the floor and legs straight. Elevated-feet variations are excluded.
- The camera overlay shows reliable full-body pose landmarks, a fixed positioning guide, and an estimated body box. Full-body visibility is checked before exercise measurements; side-view occlusion can make this check conservative.
- Visibility down to 40% is accepted. Missing required joints pause measurements
  briefly; interruptions longer than 0.8 seconds discard the unfinished movement.
- Initial standing/extended-arm calibration takes about 0.25 seconds. Thresholds
  adapt to that starting angle and body size, with room for ordinary jitter.
- Every completed movement with a meaningful excursion counts, including shallow
  or poor-quality squat reps. Push-ups need at least 40 degrees of elbow travel,
  an elbow angle of 125 degrees or less, visible chest descent, and a return to
  extension. Slight elbow bends, small jitter, walking and incomplete movements
  do not count. A full-depth push-up receives a higher rating than a partial one.
- Scores are grouped into **Best** (85–100), **Good** (60–84), and **Bad** (0–59).
  Squat ratings use knee/hip depth and tempo. Push-up ratings use elbow depth,
  body line, starting extension and tempo. These are movement ratings, not a full assessment
  of posture, back position or all possible form faults.
- The set shows total reps, category totals and the category for each rep.

Tests use synthetic landmark sequences, including missing unrelated landmarks,
brief confidence dips, shallow reps, walking and changes in framing. Real webcam
validation is still needed for different bodies, lighting and camera angles.

Push-up floor checks estimate toe height relative to the hands, straight legs,
body alignment and stationary feet. They do not identify surfaces or prove
physical floor contact. Camera tilt and perspective can affect this estimate.
