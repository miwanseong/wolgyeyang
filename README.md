# 잔류 · static web game

This game lives separately from the repository's original dashboard. The published gh-pages files were restored at commit0981fbc954041a72420c9192be0e5d0373053b83 after the uncommitted game directory was absent in a refreshed workspace.

Run `PORT=4175 node game/serve.mjs` from the repository root. Validate with `node game/game.test.mjs`. Package with `python game/package-web.py`; deploy with `python game/deploy-pages.py` using an isolated Git index (does not replace or commit the main dashboard).

All published modules and assets are retained. Source imports are normalized; packaging adds a coherent cache version. Build helpers and tests are included with the published tree so future workspace recovery retains them.

## Grounding and recovery review

- Washer interior reuses unchanged `washer-animation.png` frames4–7. No free-floating face overlay while closed.
- Player crawl and Jeongwoo use measured native atlas crops, stable contact baseline and attached contact shadows; no vertical crawl bob.
- `thread-wrapping.png`: upper row is arm recovery with intact legs; lower row has **no lower body, thighs, knees or feet in any frame** and wraps the empty coat hem at floor level. Only successful completion restores the leg state.
- T still channels2.8 seconds; movement or opening the phone cancels without spending stock. Stow held light with R before wrapping so the held light is not suspended during the animation.
- New scene and geometry regression checks pass. Browser review uses seeded saves, fixed camera/lighting for visual inspection, and pauses the channel solely to inspect each sprite frame before resuming completion. It is not a full uninterrupted playthrough.

## Washer recoil staging
The washer release includes Seoha's startled line, a continuous collision-checked backward route while facing the threat, and a camera framing both positions. Injured legs retain the crawl pose and slower recoil speed. The fallen head stays in the scene during the final reaction dialogue; only closing that dialogue starts the single hunter, with existing catch grace. The drop and spawned hunter share one landing point. Regression checks cover reachable investigation approaches (including the narrow strip behind washers), all sampled route segments and start/end continuity. PC browser QA uses actual E input with no movement keys for front, crawl and rear approaches, verifies separation above144px, waits in dialogue without attack, and starts pursuit via Escape.

## Arm-powered crawling and mouth flashlight
-`crawl-arms.png` and `crawl-arms-side.png` carry distinct reach/support/pull phases. Front/rear return phases mirror the appropriate arm; profile reach phases distinguish near/far hands. A separate `crawl-single-arm.png` retains only one arm for mixed losses. No lower limbs are introduced.
-`crawl-animation.js` tracks actual traveled distance without modifying save data. Its cycle freezes when stopped, ignores teleports, and modulates crawling speed across reach/pull phases. Fixed source pixel scale and floor baseline avoid size pulsing/bobbing.
-Mouth attachments are measured per source frame; flashlight casing and beam share the attachment. No finger overlay is drawn at the mouth. Rear-view light is drawn before the opaque head so it is occluded rather than hovering above the hair. R stows/reholds; stowing removes the beam. A mouth-carried light frees the remaining arm for pickup, while standing one-arm handling still requires stowing. Wrapping still requires setting the light aside.
-Regression tests cover all support frames/directions and both arm states, mouth stability, true travel synchronization, existing saved injuries, and pickup rules. Browser QA seeds valid saves and exercises actual movement/Shift/R controls with live body/beam rendering; lighting/camera are overridden only for enlarged art review.

## Original walking sprites with arm loss
Standing arm injuries use native-pixel masks on the original four-frame directional and eight-frame profile walking crops. Only lost-arm pixels are cleared; remaining RGBA pixels, leg gait, proportions and source geometry stay unchanged. Both arms remain absent in mirrors, phone presentation and arm recovery until completion. The flashlight follows the surviving original hand. Regenerated one-arm artwork is no longer loaded. Fourteen regression checks and desktop browser QA include eighty exact-pixel comparisons, actual walking, eight directions, armless phone and single-arm recovery.

## Shadow route, chapter handoffs and endings
The original wall is solid. A separate courtyard stair reaches the retired equipment room, where electrical separation and a manual latch expose a carbon handover record. Its23:44 receiver number is matched to chapter-two hidden rows and the restored call. Full export requires all three source records, the file index, erasure history, original voice and its reaction; raw tape collection cannot skip these steps. A final in-world telephone answer precedes departure through the yard. Accepted responsibility, unanswered responsibility and selective export have distinct endings. Old completed endings remain intact.

NPC introductions and follow-ups depend on the actual evidence. Ordinary dialogue pages turn on click/E/Enter; a single continuation is not displayed as a choice. Multiple consequential responses remain buttons. Locked reaction/cinematic sequences retain their controls. The tester needs a conversation, wiring diagram and fault sheet, then a timed return-signal test on actual connections. Manual handle selection compares the inspected valve socket and specification ledger, replacing arbitrary ABC boxes.

Optional keepsakes have dedicated fixtures separate from tools/equipment/key containers. Hidden frame and preservation-room interactions are absent from main objectives. Discovery records reveal secret names only after finding them; memory rewards remain finite, and two optional personal records add an epilogue. Inventory tabs separate consumables, keys/evidence and keepsakes. Equipment has four independent visible slots and one-click equip/unequip.

Validation: `node game/game.test.mjs` and `node game/story-route.test.mjs`. Browser QA uses a valid chapter-one checkpoint, actual E/dialogue/puzzle/ending controls and verified reachable interaction approaches. Tests relocate between fixture approaches to cover the story graph; they are not a four-hour uninterrupted playthrough.

## Crawl proportions and achievement presentation
Crawl sprites share a uniform .074 native-pixel scale: the measured198px front head renders at14.65 world pixels, compared to15.42 for the45px head in the standing178px crop. Floor contact stays at y+5; shadows and temporary-light hand offsets use the smaller geometry. Source art and the distance-driven arm cycle are unchanged.

Achievements use seven distinct vector badges, queued bottom-right unlock cards, locked/earned library cards and a completion meter. Unlocks are stored separately from save slots so rolling back a save does not repeat a notification. Previously earned saved flags import silently. Secret badge details remain hidden until earned. Notifications do not intercept mouse/touch input and respect reduced motion. The browser ledger is local to this browser; this is an in-game presentation, not a Steam SDK integration.

## Outdoor wall material
Outdoor opaque boundary cells render through the same orthogonal masonry wall geometry as service walls. The former dark-green line grid is removed. The entire4×4 wall atlas is cached at128×128 in grayscale, retaining real joints and texture variations instead of repeating a tiny32px source corner. Map cells, collision, door placement and game progress are unchanged.

## Corridor shadow doorway staging
`shadow-entry.js` follows travel direction and travelled distance through approach, a stationary handle reach, continuous hinge opening, entry behind the jamb and closing after occlusion. Foot baseline is calculated from the drawn door threshold; the reach targets its handle height. Door and handle effects fire once at their corresponding phase. Visual opening does not make the bricked-up historical entrance a player shortcut; the courtyard route and original evidence remain intact. Approaching the side corridor triggers two knocks and the shadow sequence. Walking into the ajar threshold takes the player to the playable 봉인기록 · 두 번째 폐쇄 route. Case progress stays with the current save slot and the archive has its own return door. To verify the 00:19 recording, read the equipment notes, switch the archive-only line on, and play back the intercom. The investigation has original floor tiles, an exhibit atlas, a room soundscape, and separate reconstruction and ending illustrations. The original November 4 call evidence remains available through Mi-jeong’s duty record in Chapter 2.
Validate with `node game/shadow-entry.test.mjs` plus the existing body/story tests. Browser QA uses actual saved-game intro playback, logs live frames and effect calls, and captures walking/reach/open/occlusion/closing on PC and mobile.

Bathroom fixtures attach to their room wall with proportional booth art and separate floor collision. Cached fixture crops remove only exterior-connected dark matte; enclosed recesses remain opaque. Ghost visual ownership prevents scripted shadows, ambient echoes and enemy actors drawing together; background visitors remain NPCs. Verify with `node --test game/fixture-rendering.test.mjs`.

The title now uses three original pixel-art scene backgrounds (corridor, holding cell and relay station), scoped horror menu styling, reduced-motion support and a three-slot load panel. `title-memory.js` persists the most recently completed ending or chapter-two arrival per browser, independently of saves. Existing ending history migrates on first visit; unseen endings remain undisclosed. Surrender selects the cell, chapter two the station, unresolved endings the haunted corridor, and submitted-record endings dawn treatment. The title recalls the last completed main ending independently of the optional November 3 case. Verify routing with `node game/title-memory.test.mjs`.

### 폐쇄 설비 전실 배치

입구의 봉인 작업대는 퇴실 동선 옆에 두고, 중앙 점검 통로에서 기록 인계실·열람실·원본 서고·통신 조작실로 갈라진다. 철제 서가와 파일장은 벽에 붙이고, 증거 대조 작업대와 조작 장비는 읽고 조작하는 면 앞에 통로를 남겼다. 모든 조사 대상은 그 접근면에서 선택되고, 장식용 서가와 유도등은 조사 목록에 들어가지 않는다.

- 서고와 별도 작업 공간의 구분은 [미국 국립문서기록관리청 기록 보관 기준](https://www.archives.gov/records-mgmt/storage-standards-toolkit) 및 [36 CFR Part 1234](https://www.ecfr.gov/current/title-36/chapter-XII/subchapter-B/part-1234)를 참고했다.
- 문 앞의 움직일 공간과 연속 통로는 [2010 ADA 설계 기준 §403–404의 도면](https://www.ada.gov/law-and-regs/design-standards/2010-stds/)을 참고했다.
- 받침대와 조작면의 구분은 [OSHA 워크스테이션 책상 지침](https://www.osha.gov/etools/computer-workstations/components/desks)의 작업면 개념을 적용했다.
