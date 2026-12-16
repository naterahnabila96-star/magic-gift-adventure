/* Asset manifest: every picture the game uses.
   Put the generated files in the  assets/  folder with EXACTLY these names.
   Missing files show a labelled placeholder so the game still works. */
(function () {
  const STYLE = "Cute 3D animated-film style render, soft magical Christmas lighting, glowing sparkles, pink, lavender and gold palette, highly detailed fluffy textures";
  const CUT = "isolated single object, full view, centered, on a fully transparent background (PNG with alpha), no shadow on the ground, no text, no frame";
  const BG = "wide landscape 16:9 background scene, 2400x1350, empty foreground with no characters and no text, soft depth of field";
  const LUMI = "the same adorable little female reindeer as the reference image (fluffy brown and cream fur, big brown eyes with lashes, rosy cheeks, small antlers, red Santa hat with holly, red snowflake scarf, golden star pendant), full body";

  const A = {};
  const add = (key, file, kind, prompt) => (A[key] = { file: "assets/" + file.replace(/\.png$/, ".webp"), kind, prompt });

  // Backgrounds
  add("bg_title", "bg_title.jpg", "bg", `${STYLE}. ${BG}. A magical night sky over a snowy Christmas valley with aurora in pink and lavender, a glowing castle far away, falling snow.`);
  add("bg_map", "bg_map.jpg", "bg", `${STYLE}. ${BG}. A storybook adventure map seen from above, snowy land with a winding golden path linking five places: a snowy village, an enchanted forest, Santa's workshop, a pink princess castle and a golden Christmas castle on a hill. Leave the five places as small distant scenery.`);
  add("bg_map_tall", "bg_map_tall.jpg", "bg", `${STYLE}. Tall portrait 9:16 storybook adventure map seen from above.`);
  add("bg_village", "bg_village.jpg", "bg", `${STYLE}. ${BG}. A snowy Christmas village square with wooden cottages, warm window lights, wreaths, snowy pine trees and lanterns. Open snowy ground in the middle and right side for characters.`);
  add("bg_forest", "bg_forest.jpg", "bg", `${STYLE}. ${BG}. An enchanted snowy forest at twilight with glowing blue and pink trees, magical mushrooms, fireflies and a snowy clearing in the middle.`);
  add("bg_workshop", "bg_workshop.jpg", "bg", `${STYLE}. ${BG}. Inside Santa's cosy wooden toy workshop, shelves, workbenches, ribbons, a big window with snow, warm lamps. Shelves are empty (toys are added separately).`);
  add("bg_kingdom", "bg_kingdom.jpg", "bg", `${STYLE}. ${BG}. A pink and lavender fairytale princess castle with towers, a heated sparkling swimming pool with steps in front, a small playground, snowy gardens.`);
  add("bg_castle", "bg_castle.jpg", "bg", `${STYLE}. ${BG}. A grand golden Christmas treasure room inside a castle, golden pillars, floating stars, a huge locked golden door at the back, a giant Christmas tree.`);

  // Lumi animation frames (same size, same position for every frame)
  const lf = "Use the same canvas size, scale and foot position for every Lumi frame so they line up.";
  add("lumi_idle", "lumi_idle.png", "lumi", `${STYLE}. ${LUMI}, standing, smiling with mouth closed, facing the viewer. ${CUT}. ${lf}`);
  add("lumi_blink", "lumi_blink.png", "lumi", `${STYLE}. ${LUMI}, exactly the same pose as lumi_idle but with both eyes gently closed. ${CUT}. ${lf}`);
  add("lumi_talk", "lumi_talk.png", "lumi", `${STYLE}. ${LUMI}, exactly the same pose as lumi_idle but mouth open as if talking. ${CUT}. ${lf}`);
  add("lumi_happy", "lumi_happy.png", "lumi", `${STYLE}. ${LUMI}, jumping with joy, all hooves off the ground, eyes happily closed, big open smile. ${CUT}. ${lf}`);
  add("lumi_sad", "lumi_sad.png", "lumi", `${STYLE}. ${LUMI}, gentle sympathetic expression, ears slightly down, small encouraging smile. ${CUT}. ${lf}`);
  add("lumi_point", "lumi_point.png", "lumi", `${STYLE}. ${LUMI}, pointing to the right with one front hoof, excited face. ${CUT}. ${lf}`);

  ["gift", "cheer", "think", "sleep"].forEach(k => add("lumi_" + k, "lumi_" + k + ".png", "lumi", `${STYLE}. ${LUMI}, ${k} pose. ${CUT}`));
  // Player princesses (cartoon avatars — do NOT use real photos of the girls)
  add("princess_sabel", "princess_sabel.jpg", "sprite", `${STYLE}. A sweet 5-year-old cartoon princess girl with a purple and pink ball gown, small golden tiara, holding drumsticks, cheerful. ${CUT}`);
  add("princess_sarah", "princess_sarah.jpg", "sprite", `${STYLE}. A sweet 7-year-old cartoon princess girl with a rainbow-coloured ball gown, small golden tiara, holding a paintbrush, cheerful. ${CUT}`);

  // Chapter 1
  add("snowman_sad", "snowman_sad.png", "sprite", `${STYLE}. A cute small snowman with a sad face, coal eyes, no hat, no scarf, no carrot nose, stick arms drooping. ${CUT}`);
  add("snowman_happy", "snowman_happy.png", "sprite", `${STYLE}. The same cute snowman, very happy, arms raised, wearing a red knitted hat, a pink scarf and a carrot nose. ${CUT}`);
  add("deco_hat", "deco_hat.png", "sprite", `${STYLE}. A small red knitted winter hat with a white pompom. ${CUT}`);
  add("deco_scarf", "deco_scarf.png", "sprite", `${STYLE}. A pink knitted scarf, short, curved as if wrapped around a neck, seen from the front. ${CUT}`);
  add("deco_carrot", "deco_carrot.png", "sprite", `${STYLE}. A small orange carrot pointing to the right, like a snowman nose. ${CUT}`);
  ["rabbit", "penguin", "fox", "owl"].forEach(a =>
    add("animal_" + a, "animal_" + a + ".png", "sprite", `${STYLE}. A cute baby ${a} wearing a tiny Christmas scarf, peeking and waving. ${CUT}`));
  add("snowbush", "snowbush.png", "sprite", `${STYLE}. A round snow-covered bush with a few red berries. ${CUT}`);
  add("crystal_colour", "crystal_colour.png", "sprite", `${STYLE}. A magical rainbow-coloured crystal gem glowing brightly. ${CUT}`);

  // Chapter 2
  add("pip_sad", "pip_sad.png", "sprite", `${STYLE}. A tiny baby reindeer fawn with no antlers, a plain brown nose, big eyes, looking hungry and lost. ${CUT}`);
  add("pip_happy", "pip_happy.png", "sprite", `${STYLE}. The same tiny baby reindeer fawn, happy and bouncing. ${CUT}`);
  add("pip_home", "pip_home.png", "sprite", `${STYLE}. A cosy little wooden reindeer barn with a glowing lantern and snowy roof. ${CUT}`);
  add("basket", "basket.png", "sprite", `${STYLE}. A wicker picnic basket, empty, with a red ribbon. ${CUT}`);
  ["spaghetti", "udon", "fruits", "friedchicken", "candy", "kiamchai", "vegetables", "cookie"].forEach(f =>
    add("food_" + f, "food_" + f + ".png", "sprite", `${STYLE}. A cute bowl or plate of ${({ friedchicken: "fried chicken", kiamchai: "kiam chai (salted mustard green) soup", fruits: "colourful fresh fruits", vegetables: "green vegetables", candy: "colourful candies", cookie: "Christmas cookies" })[f] || f}. ${CUT}`));
  add("footprint", "footprint.png", "sprite", `${STYLE}. A single glowing golden hoof print in snow, seen from above. ${CUT}`);
  add("compass", "compass.png", "sprite", `${STYLE}. A magical golden compass with a glowing pink needle. ${CUT}`);
  add("tree_glow", "tree_glow.png", "sprite", `${STYLE}. A small snowy glowing magical pine tree. ${CUT}`);

  // Chapter 3
  ["bear", "rabbu", "babydoll", "soldier", "train", "robot", "ball"].forEach(t =>
    add("toy_" + t, "toy_" + t + ".png", "sprite", `${STYLE}. A ${({ bear: "fluffy white teddy bear", rabbu: "soft white plush bunny toy", babydoll: "baby doll in a pink dress", soldier: "wooden toy soldier", train: "red wooden toy train", robot: "cute tin robot toy", ball: "striped toy ball" })[t]}. ${CUT}`));
  add("drum", "drum.png", "sprite", `${STYLE}. A small red and gold toy drum with two drumsticks. ${CUT}`);
  add("present_white", "present_white.png", "sprite", `${STYLE}. A plain WHITE gift box with a WHITE ribbon and bow, front view, light grey shading only (it will be coloured in by the game). ${CUT}`);
  ["star", "bell", "candy"].forEach(o =>
    add("orn_" + o, "orn_" + o + ".png", "sprite", `${STYLE}. A Christmas tree ornament shaped like a ${o === "candy" ? "candy cane" : o}. ${CUT}`));
  add("golden_bell", "golden_bell.png", "sprite", `${STYLE}. A magical golden bell with a red ribbon, glowing. ${CUT}`);

  // Chapter 4
  ["purple", "pink", "rainbow", "blue", "green", "gold"].forEach(c =>
    add("princess_" + c, "princess_" + c + ".png", "sprite", `${STYLE}. An original cartoon fairytale princess (not resembling any existing film character) in a ${c === "rainbow" ? "rainbow-coloured" : c} ball gown, waving. ${CUT}`));
  add("pool_crystal", "pool_crystal.png", "sprite", `${STYLE}. A small sparkling pink crystal shard. ${CUT}`);
  add("starlight", "starlight.png", "sprite", `${STYLE}. A magical starlight crystal shaped like a star, glowing lavender light. ${CUT}`);

  // Chapter 5
  ["1", "2", "3"].forEach(n =>
    add("squishy_" + n, "squishy_" + n + ".png", "sprite", `${STYLE}. A cute kawaii squishy toy shaped like a ${["strawberry cake", "bunny", "peach"][n - 1]} with a happy face. ${CUT}`));
  add("arcade", "arcade.png", "sprite", `${STYLE}. A cute pink retro arcade game machine with a big empty glowing screen. ${CUT}`);
  add("heart_box", "heart_box.png", "sprite", `${STYLE}. A big open heart-shaped pink treasure box glowing inside. ${CUT}`);
  add("happy_mummy", "happy_mummy.png", "sprite", `${STYLE}. A golden heart-shaped photo frame with the word MUMMY engraved, glowing. ${CUT}`);
  add("happy_toys", "happy_toys.png", "sprite", `${STYLE}. A small pile of cute plush toys. ${CUT}`);
  add("happy_food", "happy_food.png", "sprite", `${STYLE}. A bowl of noodles with a smiley face. ${CUT}`);
  add("pedestal", "pedestal.png", "sprite", `${STYLE}. A small round marble and gold pedestal, empty top. ${CUT}`);
  add("castle_door", "castle_door.png", "sprite", `${STYLE}. A big closed golden castle door with a star lock. ${CUT}`);
  add("royal_surprise", "royal_surprise.png", "sprite", `${STYLE}. A royal golden crown on a pink velvet cushion with sparkles. ${CUT}`);
  add("gift_box", "gift_box.png", "sprite", `${STYLE}. A big shiny pink present with a gold ribbon and bow. ${CUT}`);

  // ---- Rainbow Christmas revision ----
  const N = (k, d) => add(k, k + ".png", "sprite", `${STYLE}. ${d}. ${CUT}`);
  ["purple", "pink", "rainbow", "gold", "blue"].forEach(c => N("present_" + c, "tinted present"));
  ["deco_hat_pink","deco_hat_purple","deco_hat_blue","deco_scarf_rainbow_worn","deco_scarf_pink_worn","deco_scarf_blue_worn","deco_scarf_purple_worn","deco_nose_carrot","deco_nose_coal","deco_nose_berry"].forEach(k => N(k, "snowman accessory"));
  ["dress_hat_red","dress_hat_pink","dress_hat_purple","dress_hat_blue","dress_hat_beret","dress_hat_top","dress_scarf_rainbow","dress_scarf_pink","dress_scarf_blue","dress_scarf_purple","dress_nose_carrot","dress_nose_coal","dress_nose_berry"].forEach(k => N(k, "snowman dress-up item"));
  N("snowbush_plain", "snowy berry bush");
  ["dacc_bow_pink","dacc_bow_purple","dacc_bow_rainbow","dacc_band_pink","dacc_band_purple","dacc_tiara"].forEach(k => N(k, "doll accessory"));
  N("snowman_plain_happy", "the same cute snowman, very happy, arms raised, NO hat, NO scarf, NO nose");
  [["doll_base", "plain white dress"], ["doll_pink", "pink princess ball gown"], ["doll_purple", "purple princess ball gown"], ["doll_rainbow", "rainbow party dress"], ["doll_casual", "T-shirt and denim skirt"], ["doll_pyjamas", "cosy Christmas pyjamas"]].forEach(([k, d]) => N(k, "the same chibi baby doll with two brown pigtails, identical pose, wearing a " + d));
  [["acc_bow_pink", "pink satin hair bow"], ["acc_bow_purple", "purple hair bow"], ["acc_bow_rainbow", "rainbow hair bow"], ["acc_band_pink", "pink heart headband"], ["acc_band_purple", "purple star headband"], ["acc_tiara", "small golden tiara"], ["acc_shoes_pink", "pair of pink ballet shoes"], ["acc_shoes_purple", "pair of purple sparkly shoes"], ["acc_necklace", "pearl necklace"]].forEach(([k, d]) => N(k, d));
  [["food_hamburger", "hamburger"], ["food_sosrice", "plate of rice with savoury sauce"], ["food_yoghurt", "glass of strawberry yoghurt drink"], ["food_gummies", "bowl of gummy bears"], ["food_jelly", "wobbly rainbow jelly"], ["food_icecream", "cup of cookies-and-cream ice cream"], ["food_rice", "bowl of white rice"], ["food_soup", "bowl of chicken soup"], ["food_lollipop", "bunch of swirly lollipops"]].forEach(([k, d]) => N(k, d));
  [["elephant_happy", "happy baby elephant with a big pink ribbon on its head"], ["elephant_sad", "the same baby elephant, sad, no ribbon"], ["rabbit_sad", "sad baby rabbit without a scarf"], ["ribbon_big", "big pink hair ribbon"], ["blanket", "soft cosy blanket"], ["warm_milk", "mug of warm milk"], ["plaster", "heart-shaped plaster"], ["rainbow_heart", "big glossy rainbow crystal heart"], ["kindness_heart", "small glowing pink heart gem"]].forEach(([k, d]) => N(k, d));
  [["deco_tophat", "black top hat"], ["deco_earmuffs", "purple earmuffs"], ["deco_scarf_rainbow", "rainbow knitted scarf"], ["deco_buttons", "three shiny purple buttons in a row"], ["stk_star", "gold star sticker"], ["stk_heart", "pink heart sticker"], ["park_slide", "rainbow water slide"], ["park_ring", "inflatable swim ring"], ["park_blocks", "tower of colourful toy building blocks"]].forEach(([k, d]) => N(k, d));
  ["purple", "pink", "rainbow", "blue", "green", "yellow"].forEach(c => N("outfit_" + c, "the same princess girl in a " + c + " gown"));
  add("colouring_page", "colouring_page.png", "sprite", "Black-and-white colouring page: Christmas tree with star, presents and a snowman. Thick clean outlines, white inside, no shading, square.");
  window.ASSETS = A;
})();
