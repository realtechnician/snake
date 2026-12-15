# Noodle Arena

A free, single-file snake arena game for phones and desktop browsers.

- Drag anywhere to steer (or switch to "Point" steering in Settings).
- Hold the boost button to speed up; boosting burns a little length.
- If your head touches another snake you're out, and your body bursts into glowing dots anyone can eat. Bots follow the same rule.
- Easy / Normal / Hard bots, live leaderboard, minimap, best scores saved on your device.
- Play with friends: tap "Play with friends", create a room and share the 4-letter code (or the #room-CODE link). The room creator runs the bots; if they leave, another player takes over automatically. On GitHub Pages, phones talk through free public MQTT relay servers over secure WebSockets (EMQX, HiveMQ, Mosquitto and Eclipse test brokers), so it works on mobile data and behind any router; each phone connects to all of them and sends on two, and automatically also sends on any relay where it hears a friend. Messages are AES-GCM encrypted with a key made from the room code. Since the code is only 4 characters, this keeps out casual snooping, not a determined attacker; don't type anything secret in love notes. Tap the room badge to share an invite link (opens the phone's share sheet).
- Romantic mode (pick "Romantic" as the room type): partners can't crash into each other, staying close gives double growth with a glowing love thread and heart eyes, touching heads is a kiss (+15 each, every 15s), Heart Trap: surround a bot together (your two bodies blocking 70%+ of its escape directions) and when it crashes you both get a bonus of a quarter of its length and it bursts into a heart of extra-rich food, quick or custom typed love notes via the heart button (your last 4 custom notes are saved as one-tap buttons), big initials logos (e.g. C♥B) across the arena, respawn beside your partner, a heart arrow pointing to them when off-screen, a heart-themed arena and food, sweet bot names, a shared couple score with a best record (both phones keep the higher one), and its own romantic ballad soundtrack (piano, strings and flute).
- Skills: take down a big snake (at least 100 long and at least half your size) to earn a skill; smaller takedowns have a 1-in-5 chance. You can also grab one of the 18 glowing skill stars around the arena (shown on the minimap). Each skill you hold gets its own button above boost, with a count (up to 5 of each), so you can see exactly what you have. A skill never fires by itself: tap its button, or on a computer press its key: T Turbo, G Ghost, M Magnet, S Shield, X Double (or 1 to 5). The key letter is shown on each button, so the mouse can stay on steering.
  - Turbo (6s): super speed without burning length.
  - Ghost (5s): your head slips through other snakes, but they still crash into your body. If it runs out while you're inside a snake, it waits until you're clear (up to 1.5s).
  - Magnet (10s): pulls in food from much farther away.
  - Shield (20s): survives one crash (or the arena wall) and gives you a moment of Ghost to escape.
  - Double (10s): food counts twice.
  - Revive (rare): kept in its own dashed slot. When you crash, the game-over card shows a "Revive (R)" button for 8 seconds; tap it or press R to come back at a safe spot (or beside your partner in Romantic mode) with your full length, your other skills and 3 seconds of Ghost. If you don't, it stays unused. You can hold one at a time. One golden Revive star is always somewhere in the arena (bigger on the minimap); other stars and takedowns have a small chance to give one.
  - In rooms, your friends see your Ghost, Shield, Turbo and Magnet effects.
- Rooms: each phone decides when a bot runs into its own snake and tells the host, so bots no longer slip through the joining player's body. Other snakes' movement is predicted along their curve, using each message's send time, so late messages no longer make them jerk backwards.
- Bots respawn out of sight: a new bot only appears where its whole body is beyond every player's screen, and for its first 1.6 seconds it shimmers in and can't hurt anyone or be hurt, so a bot never pops up in your face.
- Original synthesized music and sound effects (boosting plays a soft harp-like twinkle) (toggle in Settings or the pause menu).
- Look: glass cards with a moving aurora background, a light that travels around the card borders, shimmering main buttons, a rolling score counter, and confetti on a new best (inspired by Magic UI / 21st.dev effects, rebuilt in plain CSS so there's no extra download). Respects the phone's reduce-motion setting.

Play: open `index.html` in a browser, or enable GitHub Pages for this repo and open the Pages URL on your phone (use "Add to Home Screen" for full-screen play).
