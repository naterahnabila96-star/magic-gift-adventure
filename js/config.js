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
      mummyLine: "I love you forever, Sabel darling. Mummy is proud of everything about you.",
      mummyLineAudio: { file: "voice/lumi_mummy_letter.mp3", cue: [43.52, 50.47] },   // e.g. "voice/mummy_sabel.m4a"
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
      mummyLine: "I love you forever, Baobei Sarah. Mummy is proud of everything about you.",
      mummyLineAudio: { file: "voice/lumi_mummy_letter.mp3", cue: [50.97, 58.04] },   // e.g. "voice/mummy_sarah.m4a"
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
  mummyAudio: { file: "voice/lumi_mummy_letter.mp3", cue: [0, 42.95] },        // e.g. "voice/mummy_letter.m4a" when Mummy records her own message
  daddyMessage: [],      // Daddy's real words go here, one line per item. Left empty = no Daddy page.
  daddyAudio: "",
  sisterhood: ["Two little princesses.", "Two beautiful hearts.", "One magical sisterhood."],
  certificateText: "For completing a magical Christmas adventure with kindness, courage and a beautiful heart.",


  /* ---------------- New Lumi recordings ----------------
     Each line: [start second, end second, "the exact sentence"].
     The game finds the recording by matching the sentence it is about to show.
     Cues were matched automatically from the pauses; adjust a number if a line is cut off. */
  voiceFiles: {
    "voice/lumi_mummy_letter.mp3": [
      [0, 3.76, "Mummy wrote you a special letter. Let me read it to you!"],
      [4.28, 6.41, "My precious little girls,"],
      [6.76, 10.17, "Mummy will always love you, no matter what."],
      [10.55, 13.03, "You are my greatest blessings."],
      [13.31, 15.45, "You can always come home to Mummy."],
      [15.87, 19.9, "Never stop being kind, loving and compassionate."],
      [20.45, 23.93, "Always love, protect and support each other."],
      [24.37, 27.92, "May you grow up loving God and knowing Jesus."],
      [28.22, 34.99, "May you always be healthy, happy, confident and courageous enough to follow your dreams."],
      [35.32, 40.28, "No matter how big you grow, you will forever be Mummy's little girls."],
      [40.57, 42.95, "With all my love, Mummy."],
      [43.52, 50.47, "Mummy says: I love you forever, Sabel darling. Mummy is proud of everything about you."],
      [50.97, 58.04, "Mummy says: I love you forever, Baobei Sarah. Mummy is proud of everything about you."]
    ],
    "voice/friends_sabel_fix.mp3": [
      [0, 6.6, "Hello, Princess Sabel! Will you be my friend? I lost my favourite scarf in the snow..."],
      [7.08, 14.03, "Yay! My scarf! Thank you, Sabel darling! I'll hop along with you all the way!"]
    ],
    "voice/lumi_sabel_fix.mp3": [
      [0, 7.56, "The Magical Rainbow Christmas! A Christmas adventure for Sabel and Sarah, from Aunty Nabila!"],
      [7.84, 12.78, "Hello, Sabel darling! I'm Lumi, the little Christmas reindeer!"],
      [13.06, 20.17, "Look, Sabel! A little rabbit is hopping over. Hello, little Bunny! You look a bit sad..."],
      [20.54, 29.53, "Hello, Sabel darling! Hehehe! I heard you love toy phones. Press the number buttons... I'll make funny faces!"],
      [29.75, 39.67, "Sabel darling, let's colour a magical Christmas picture! Pick a colour, then tap a space to fill it. You can use any colours you like!"],
      [40.08, 48.42, "But first, every princess needs a beautiful outfit! Sabel darling, let's get you dressed for the royal party!"],
      [48.69, 59.27, "Sabel darling, your laughter, playful spirit and caring heart make the world a happier place. Never stop being your wonderful little self."],
      [59.76, 64.04, "Princess Sabel, the Princess of Joy and Kindness!"],
      [64.3, 74.92, "Sabel and Sarah: two sisters, best friends forever. You share, you protect each other, and you always make up with a big hug!"]
    ],
    "voice/friends.mp3": [
      [0, 6.79, "Oh dear... the Christmas rainbow has disappeared, and my whole village has turned grey!"],
      [7.2, 15.81, "I'm the most colourful snowman in the whole village! Thank you, little princess! Please take the Crystal of Colour."],
      [16.42, 23.23, "Hello, Princess Sabel! Will you be my friend? I lost my favourite scarf in the snow..."],
      [23.67, 30.63, "Yay! My scarf! Thank you, Sabel darling! I'll hop along with you all the way!"],
      [31.11, 38.05, "Hello, Princess Sarah! Will you be my friend? I lost my favourite pink ribbon in the snow..."],
      [38.43, 45.5, "Yay! My ribbon! Thank you, Baobei Sarah! I'll come with you on the whole adventure!"],
      [45.92, 52.96, "Grrrumble! Oh, excuse me! We forest animals haven't eaten all day..."],
      [53.3, 55.08, "Nom nom nom! Yummy!"],
      [55.34, 63.4, "That was the best Christmas picnic ever! You have such a kind heart, little princess!"],
      [63.75, 70.4, "Ta-da! I love my outfit! Thank you, Sarah! Can I come to your class too?"],
      [70.8, 73.62, "Teacher Sarah, how do we spell this word?"],
      [74.07, 76.8, "Yay! Thank you, Teacher Sarah!"],
      [77.07, 85.31, "Our kingdom is shining with rainbow light again! Thank you, little princess. Please take the Starlight Crystal!"],
      [85.76, 91.85, "Brrr... I'm cold, and I bumped my knee... and I feel a bit lonely..."],
      [92.34, 97.41, "I feel so much better now! You're so kind, little princess!"]
    ],
    "voice/lumi_sarah.mp3": [
      [0, 4.68, "Hello, Baobei Sarah! I'm Lumi, the little Christmas reindeer!"],
      [5.0, 12.69, "Look, Sarah! A little baby elephant is waving her trunk. Hello, Ellie! You look a bit sad..."],
      [13.22, 20.32, "The colours are back! Now let's find Ellie's ribbon. Tap the snowy bushes to look behind them!"],
      [20.68, 31.11, "Baobei Sarah, welcome to the Magical Doll Boutique! This little doll is going to a Christmas party, but she needs an outfit. Can you dress her up?"],
      [31.4, 39.16, "Baobei Sarah, I heard you want to become a teacher! Your little students are waiting for you. Can you help them learn?"],
      [39.41, 43.92, "Well done, Teacher Sarah! Your students are so happy!"],
      [44.25, 52.55, "Art time! Teacher Sarah, colour the Christmas picture for your class. Pick a colour, then tap a space to fill it!"],
      [52.77, 60.39, "Beautiful! Now give each of your students a magic star for working so hard. Tap each one!"],
      [60.66, 69.1, "But first, every princess needs a beautiful outfit! Baobei Sarah, let's get you dressed for the royal party!"],
      [69.33, 77.98, "Welcome to the Rainbow Waterpark and Playground! Ellie wants to play. Tap the slide, the swim ring and the blocks!"],
      [78.1, 84.9, "You want to become a teacher. With your kind and patient heart, you will be a wonderful one!"],
      [85.24, 104.43, "Baobei Sarah, your gentle heart, kindness and understanding bring happiness to everyone around you. One day, you might become a wonderful teacher who helps little children learn, grow and believe in themselves. Never stop sharing your beautiful heart."],
      [104.72, 109.17, "Princess Sarah, the Princess of Compassion and Love!"]
    ],
    "voice/lumi_sabel.mp3": [
      [0, 4.94, "Hello, Sabel darling! I'm Lumi, the little Christmas reindeer!"],
      [5.33, 11.91, "Look, Sabel! A little rabbit is hopping over. Hello, little Bunny! You look a bit sad..."],
      [12.4, 19.1, "The colours are back! Now let's find Bunny's scarf. Tap the snowy bushes to look behind them!"],
      [19.54, 27.04, "Ooh, what's that sound? Ring ring! A magical toy phone! I wonder who's calling?"],
      [27.47, 36.4, "Hello, Sabel darling! Hehehe! I heard you love toy phones. Press the number buttons... I'll make funny faces!"],
      [36.73, 48.31, "Hello again, my little princess! I have a secret mission for you: help me wrap a magical present! Hang up and let's go!"],
      [48.66, 51.41, "Bye-bye! Talk to you soon!"],
      [51.76, 58.72, "Let's wrap a present for Santa's sleigh! Pick a paper colour, a bow and some stickers. Mix them any way you like!"],
      [58.97, 66.31, "Last one! Look at the picture and the word. One letter is missing. Find the same letter and put it in the empty box!"],
      [66.52, 69.36, "Well done! Here's the next word!"],
      [69.62, 78.03, "But first, every princess needs a beautiful outfit! Sabel darling, let's get you dressed for the royal party!"],
      [78.42, 87.38, "Welcome to the Rainbow Waterpark and Playground! Bunny wants to play. Tap the slide, the swim ring and the blocks!"],
      [87.72, 95.88, "You want to grow up to be just like Mummy: loving, caring and kind. Mummy is so proud of you!"],
      [96.25, 107.21, "Sabel darling, your laughter, playful spirit and caring heart make the world a happier place. Never stop being your wonderful little self."],
      [107.76, 112.27, "Princess Sabel, the Princess of Joy and Kindness!"]
    ],
    "voice/lumi_3_story.mp3": [
      [0, 6.92, "Oh no! The princess kingdom has lost its magical light! Let's make it sparkle again!"],
      [7.14, 14.33, "The magic crystals are floating in the water! Catch six of them to bring back the kingdom's rainbow light!"],
      [14.63, 19.61, "We've reached the Castle of Love! One last adventure awaits!"],
      [19.86, 27.17, "Aunty Nabila says the greatest Christmas magic of all comes from kindness, love and family."],
      [27.57, 37.49, "Oh, poor little one! Let's take care of the little fawn. Give her a blanket, a warm drink and a plaster, and pat her gently."],
      [37.9, 49.04, "Look! A magical heart is broken into five pieces: Love, Kindness, Sharing, Courage and Family. Put it back together!"],
      [49.36, 59.93, "Sabel and Sarah: two sisters, best friends forever. You share, you protect each other, and you always make up with a big hug!"],
      [60.24, 67.33, "Now the most important magic! Put each treasure into its place in the castle's magic lock."],
      [67.53, 77.69, "Hehe! Aunty Nabila's squishies came out to celebrate! She's busy playing her computer games... but she made this whole adventure just for you!"],
      [77.99, 82.83, "You've restored Christmas magic! Your final surprise is waiting!"],
      [83.16, 89.74, "Two little princesses. Two beautiful hearts. One magical sisterhood."],
      [90.15, 94.35, "Different hearts, equally special, equally loved."],
      [94.64, 98.04, "But wait! Mummy has a special message for you!"],
      [98.27, 103.15, "Congratulations! You're officially a Christmas Magic Hero!"],
      [103.37, 108.93, "Merry Christmas, little princess! Sending you the biggest magical hug!"]
    ],
    "voice/lumi_2_story.mp3": [
      [0, 5.54, "Oh no! The snowman has lost his magical colours! Let's help him!"],
      [5.82, 10.22, "Let's bring back the rainbow first. Then we'll help our new friend!"],
      [10.61, 16.38, "You found it! Now give it back to your friend. Drag it, or just tap it!"],
      [16.76, 25.52, "Now let's dress up the snowman! Tap anything you like to put it on him. Tap again to swap. There's no wrong way!"],
      [26.01, 32.14, "Welcome to the enchanted forest! Listen... can you hear tummies rumbling?"],
      [32.49, 40.93, "Let's make a magical Christmas picnic and share it with everyone! First, find the yummy food hiding in the forest."],
      [41.24, 47.51, "Now let's pack our picnic basket! Drag each food into the basket, or just tap it."],
      [47.92, 55.28, "Here come our hungry friends! Tap a food, then tap an animal to share it. Everyone gets a treat!"],
      [55.53, 63.75, "When we share, everyone's tummy and heart feels warm. Look! Your kindness made a magical treasure!"],
      [64.17, 71.52, "Welcome to Santa's magical toy workshop! Every toy here is waiting for a special princess."],
      [71.74, 76.93, "What a wonderful time in the workshop! Santa left you something shiny..."]
    ],
    "voice/lumi_1_start.mp3": [
      [0, 7.5, "The Magical Rainbow Christmas! A Christmas adventure for Sabel and Sarah, from Aunty Nabila!"],
      [7.87, 10.81, "Who is playing today? Tap your picture!"],
      [11.07, 15.24, "Welcome back, princess! Shall we carry on our adventure?"],
      [15.6, 22.66, "Oh no! The Christmas rainbow has disappeared, and all the colours and magic are fading away!"],
      [22.97, 31.5, "We need to find five magical treasures to bring the magic back before Christmas Day. Will you come on an adventure with me?"],
      [31.76, 34.98, "Hooray! Let's look at our magic map!"],
      [35.22, 38.46, "Tap the glowing circle to start our adventure!"],
      [38.72, 41.21, "Yay! You're amazing!"],
      [41.29, 43.68, "Wonderful! You did it!"],
      [43.87, 46.06, "Oopsie! Let's try again!"],
      [46.32, 48.53, "Take your time. I'm right here!"],
      [48.74, 52.44, "Hooray! You've discovered a magical treasure!"],
      [52.67, 58.55, "Surprise! Aunty Nabila has a real Christmas present for you! Go and find it!"],
      [58.73, 62.52, "Open your present and look for the magic clue card inside!"],
      [62.69, 66.02, "Solve your card, then enter your secret code!"],
      [66.3, 70.5, "Hmm, let's check that code again! You can do it!"],
      [70.3, 75.57, "The magic lock is open! Wonderful! Let's go on our next adventure!"],
      [75.85, 81.25, "This is the grand present! Open it and find your very last clue card!"],
      [81.52, 83.2, "The Crystal of Colour!"],
      [83.46, 85.94, "The Magical Heart of Kindness!"],
      [86.17, 87.54, "The Golden Bell!"],
      [87.84, 89.59, "The Starlight Crystal!"],
      [89.84, 91.79, "The Heart of Christmas!"]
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
