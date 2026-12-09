# Tap Sparkles ✨

A tap-anywhere game for toddlers (around 2 years old), with harder modes for bigger kids.

**Play:** https://zacheryfunch.github.io/tap-sparkles/

**On iPhone, as an app:** open the link in Safari → Share → *Add to Home Screen*. It then opens full screen, works offline, and updates itself automatically when a new version is published.

## Game modes
- **✨ Basic** (always opens in this mode): every tap makes sparkles and a happy note. Friends cross the screen (a smiling star, a chicken, a sailing boat, a motorcycle, a police car, a fire truck), each with its own sound. Touch one and it does its own little show, then explodes in its own way: feathers and eggs, a water fountain, a smoke ring with flying wheels, red and blue stars, flames, a rainbow of stars.
- **🧩 More difficult:** friends stop in the middle with a thought bubble. Drag the right icon from the tray onto them: 🥚 egg → chicken, 🌊 wave → boat, ⛑️ helmet → motorcycle, 🛞 wheel → police car, 🔥 fire → fire truck. The star still explodes with one tap.
- **🎸 Music:** Guitar Hero style on a piano. A coloured piano keyboard (C red, D orange, E yellow, F green, G blue, A purple, B pink) sits at the bottom; stars fall onto the key that plays their note, with real grand piano sound. Starts with a picture-only tutorial (watch 3 notes, then play 3 notes that wait for you). 🏆 score, 🔥 combo and multiplier (×2, ×3, ×4). At the end: 🌟 rating, 🔁 play again, or tap any other song's icon. 9 traditional songs: ⭐ Twinkle Twinkle, 🔔 Frère Jacques, 🌙 Au clair de la lune, 🐑 Mary Had a Little Lamb, 🚣 Row Row Row Your Boat, 🐮 Old MacDonald, 🎂 Happy Birthday, 🎄 Jingle Bells, 🌉 London Bridge. Plus 4 original songs written for this app: 🦁 Jungle King March, 🐗 No-Worries Dance, 🧞 Magic Carpet Ride, ❄️ Snow Queen Waltz.

## Settings (hold the ⚙️ button in the top-left for 1 second)
Game mode, song, sparkle amount (few / normal / lots), taps before a friend comes, seconds before a friend comes on its own, break reminders, sound.

**Breaks:** by default a break is suggested after 5 minutes of play (one tap to continue) and a 1-minute break is taken after 10 minutes. All adjustable or Off in settings.

**Grown-ups:** press and hold the top-right corner for 2 seconds to turn the sound on or off.
On iPhone, if there's no sound, check the silent switch on the side of the phone.

Other toddler game ideas are in [IDEAS.md](IDEAS.md).

**Making a new version:** change `APP_VERSION` in `index.html` and the text in `version.txt` to the same new number (e.g. v11). Installed apps reload themselves the next time they come on screen.

## Credits
Piano sound: [Salamander Grand Piano](https://archive.org/details/SalamanderGrandPianoV3) by Alexander Holm, licensed CC-BY 3.0 (MP3 versions via the `tonejs-instrument-piano-mp3` package), trimmed for this app.
