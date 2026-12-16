/* =====================================================================
   SABEL & SARAH: THE MAGICAL RAINBOW CHRISTMAS ADVENTURE
   EDITABLE CONFIGURATION — names, favourites, words, messages, codes, audio.
   Keep text inside the quotes. Save, then refresh the game.
   NOTE: GitHub Pages is public. Keep private family details out of this file.
   ===================================================================== */
window.CONFIG = {

  year: 2026,
  from: "Aunty Nabila",
  gameTitle: "The Magical Rainbow Christmas",

  players: {
    sabel: {
      name: "Sabel",
      callName: "Sabel darling",          // how Lumi greets her
      nick: "Mei",
      age: 5,
      title: "Princess of Joy and Kindness",
      companion: "rabbit",                 // rabbit or elephant
      companionName: "Bunny",
      picnic: ["spaghetti", "hamburger", "udon", "fruits", "gummies", "jelly"],
      route: "sabel",                      // Chapter 3: toy phone, present wrapping, letter matching
      letterWords: [                       // picture + word, one letter missing (index of missing letter)
        { word: "HAT", pic: "deco_hat", miss: 2 },
        { word: "TOY", pic: "toy_train", miss: 2 },
        { word: "CUP", pic: "warm_milk", miss: 1 }
      ],
      dreamLine: "You want to grow up to be just like Mummy: loving, caring and kind. Mummy is so proud of you!",
      lumiFinal: "Sabel darling, your laughter, playful spirit and caring heart make the world a happier place. Never stop being your wonderful little self.",
      codes: ["2512", "4826", "7315", "9624", "5831"]
    },
    sarah: {
      name: "Sarah",
      callName: "Baobei Sarah",
      nick: "Baobei",
      age: 7,
      title: "Princess of Compassion and Love",
      companion: "elephant",
      companionName: "Ellie",
      picnic: ["friedchicken", "rice", "soup", "candy", "lollipop"],
      route: "sarah",                      // Chapter 3: doll boutique, classroom, art
      teachWords: ["DOLL", "CAKE", "ELSA", "RUMI", "RAINBOW"],
      dreamLine: "You want to become a teacher. With your kind and patient heart, you will be a wonderful one!",
      lumiFinal: "Baobei Sarah, your gentle heart, kindness and understanding bring happiness to everyone around you. One day, you might become a wonderful teacher who helps little children learn, grow and believe in themselves. Never stop sharing your beautiful heart.",
      codes: ["3148", "6275", "8492", "1563", "7946"]
    }
  },

  /* Labels for picture items */
  foods: { spaghetti: "Spaghetti", hamburger: "Hamburger", udon: "Udon", fruits: "Fruits", gummies: "Gummies", jelly: "Jelly",
           friedchicken: "Fried chicken", rice: "Rice", soup: "Soup", candy: "Candy", lollipop: "Lollipops" },

  /* ---------------- Messages for the ending (editable) ---------------- */
  mummyMessage: [
    "My precious little girls,",
    "Mummy will always love you, no matter what.",
    "You are my greatest blessings.",
    "You can always come home to Mummy.",
    "Never stop being kind, loving and compassionate.",
    "Always love, protect and support each other.",
    "May you grow up loving God and knowing Jesus.",
    "May you always be healthy, happy, confident and courageous enough to follow your dreams.",
    "No matter how big you grow, you will forever be Mummy's little girls.",
    "With all my love,",
    "Mummy"
  ],
  mummyAudio: "",        // e.g. "mummy.mp3" if Mummy records her own message
  daddyMessage: [],      // Daddy's real words go here, one line per item. Left empty = no Daddy page.
  daddyAudio: "",
  sisterhood: ["Two little princesses.", "Two beautiful hearts.", "One magical sisterhood."],
  certificateText: "For completing a magical Christmas adventure with kindness, courage and a beautiful heart.",


  /* ---------------- New Lumi recordings ----------------
     Each line: [start second, end second, "the exact sentence"].
     The game finds the recording by matching the sentence it is about to show.
     Cues were matched automatically from the pauses; adjust a number if a line is cut off. */
  voiceFiles: {
    "voice/lumi_1_start.mp3": [
      [0, 7.21, "The Magical Rainbow Christmas! A Christmas adventure for Sabel and Sarah, from Aunty Nabila!"],
      [7.7, 10.5, "Who is playing today? Tap your picture!"],
      [11.02, 15.1, "Welcome back, princess! Shall we carry on our adventure?"],
      [15.57, 22.96, "Oh no! The Christmas rainbow has disappeared, and all the colours and magic are fading away!"],
      [23.19, 31.7, "We need to find five magical treasures to bring the magic back before Christmas Day. Will you come on an adventure with me?"],
      [32.06, 35.11, "Hooray! Let's look at our magic map!"],
      [35.5, 38.63, "Tap the glowing circle to start our adventure!"],
      [38.99, 41.6, "Yay! You're amazing!"],
      [41.83, 44.22, "Wonderful! You did it!"],
      [44.56, 46.68, "Oopsie! Let's try again!"],
      [47.03, 49.33, "Take your time. I'm right here!"],
      [49.68, 53.58, "Hooray! You've discovered a magical treasure!"],
      [53.91, 60.03, "Surprise! Aunty Nabila has a real Christmas present for you! Go and find it!"],
      [60.43, 64.22, "Open your present and look for the magic clue card inside!"],
      [64.51, 67.92, "Solve your card, then enter your secret code!"],
      [68.42, 72.38, "Hmm, let's check that code again! You can do it!"],
      [72.64, 78.38, "The magic lock is open! Wonderful! Let's go on our next adventure!"],
      [78.82, 84.44, "This is the grand present! Open it and find your very last clue card!"],
      [84.87, 86.77, "The Crystal of Colour!"],
      [87.16, 89.66, "The Magical Heart of Kindness!"],
      [90.0, 91.61, "The Golden Bell!"],
      [92.0, 93.98, "The Starlight Crystal!"],
      [94.35, 96.44, "The Heart of Christmas!"]
    ]
  },

  /* ---------------- Voice ----------------
     common.mp3 cues were auto-aligned from the pauses in the audio. Lines whose words
     no longer fit the story are simply not used.
     intro_s / intro_r / s.mp3 / r.mp3 are OFF until their words are checked
     (they may mention old favourites).                                         */
  playOldPersonalAudio: false,
  deviceVoice: false,    // true = Lumi's lines without a recording are read by the phone's own voice (free)
  commonFile: "common.mp3",
  common: [
    [0.00, 5.62], [5.99, 10.71], [11.04, 16.50], [16.91, 22.31], [22.68, 28.17], [28.37, 30.82],
    [31.09, 33.17], [33.47, 35.57], [35.88, 39.59], [39.90, 44.04], [44.27, 47.56], [47.78, 50.12],
    [50.48, 52.83], [53.09, 56.42], [56.70, 61.62], [61.87, 65.19], [65.45, 70.12], [70.35, 75.90]
  ],
  personalCues: { sabel: {}, sarah: {} }
};
