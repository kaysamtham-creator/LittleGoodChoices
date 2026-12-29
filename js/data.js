/* Story text follows Part 1 of the supplied voice script. */
const VALUES = {
  "kindness": {
    "name": "Kindness",
    "icon": "💖",
    "tip": "You helped someone in need."
  },
  "teamwork": {
    "name": "Teamwork",
    "icon": "🤝",
    "tip": "Everyone did their part."
  },
  "nature": {
    "name": "Nature Care",
    "icon": "🌱",
    "tip": "You spotted what hurts the garden."
  },
  "thinking": {
    "name": "Careful Thinking",
    "icon": "🔎",
    "tip": "You used your clues to guess."
  },
  "explorer": {
    "name": "Brave Explorer",
    "icon": "🧭",
    "tip": "You chose your own adventure."
  },
  "perseverance": {
    "name": "Perseverance",
    "icon": "💪",
    "tip": "You solved the puzzle."
  },
  "empathy": {
    "name": "Empathy",
    "icon": "🫶",
    "tip": "You listened and understood."
  },
  "goodheart": {
    "name": "Good Heart",
    "icon": "🌟",
    "tip": "You learned the biggest lesson of all."
  }
};
const CHAPTERS = [
  {
    "n": 1,
    "title": "The Problem",
    "bgm": "assets/audio/Plot_1_The_Problem/01_Background_Music/Page02_01_BGM_Plot1_Rainbowville_Mystery_LOOP.mp3"
  },
  {
    "n": 2,
    "title": "The Adventure Begins",
    "bgm": "assets/audio/Plot_2_The_Adventure_Begins/01_Background_Music/Page04_01_BGM_Plot2_Whispering_Forest_LOOP.mp3"
  },
  {
    "n": 3,
    "title": "Discovering the Clues",
    "bgm": "assets/audio/Plot_3_Discovering_the_Clues/01_Background_Music/Page07_01_BGM_Plot3_Discovering_Clues_LOOP.mp3"
  },
  {
    "n": 4,
    "title": "Interactive Exploration",
    "bgm": "assets/audio/Plot_4_Interactive_Exploration/01_Background_Music/Page10_01_BGM_Plot4_Interactive_Exploration_LOOP.mp3"
  },
  {
    "n": 5,
    "title": "The Truth Revealed",
    "bgm": "assets/audio/Plot_5_The_Truth_Revealed/01_Background_Music/Page12_01_BGM_Plot5_Truth_Revealed_LOOP.mp3"
  },
  {
    "n": 6,
    "title": "The Happy Ending",
    "bgm": "assets/audio/Plot_6_The_Happy_Ending/01_Background_Music/Page15_01_BGM_Plot6_Happy_Ending_LOOP.mp3"
  }
];
const COVER_BGM = "assets/audio/Plot_1_The_Problem/01_Background_Music/Page01_01_BGM_Cover_Main_Theme_LOOP.mp3";
const SCRIPT_LINES = [
  {
    "id": 1,
    "at": "Cover Button",
    "speaker": "Narrator",
    "line": "Tap the Start Adventure button whenever you're ready to explore!",
    "file": "L001_Narrator_Cover_Button.mp3"
  },
  {
    "id": 2,
    "at": "Quiz Fallback",
    "speaker": "Narrator",
    "line": "Ooh, not quite that one! Give it another try—you've totally got this!",
    "file": "L002_Narrator_Quiz_Fallback.mp3"
  },
  {
    "id": 3,
    "at": "Quiz Success",
    "speaker": "Narrator",
    "line": "Woohoo! Spot on, detective! Let's keep going!",
    "file": "L003_Narrator_Quiz_Success.mp3"
  },
  {
    "id": 4,
    "at": "Page 1",
    "speaker": "Narrator",
    "line": "Welcome, explorers! Get ready for... The Mystery of the Missing Colours! Meet Mia, Leo, and a tiny magical friend named Pip. Look! Behind bright, cheerful Rainbowville lies a mysterious grey forest... Let's turn the page and jump right into the adventure!",
    "file": "L004_Narrator_Page_1.mp3"
  },
  {
    "id": 5,
    "at": "Page 2",
    "speaker": "Narrator",
    "line": "Whoa, hold on! Look at Rainbowville! All the bright red flowers, the tall green trees, even the colourful houses... they're turning completely grey!",
    "file": "L005_Narrator_Page_2.mp3"
  },
  {
    "id": 6,
    "at": "Page 2",
    "speaker": "Mia",
    "line": "Huh?! Wait... why is everything turning grey?!",
    "file": "L006_Mia_Page_2.mp3"
  },
  {
    "id": 7,
    "at": "Page 2",
    "speaker": "Leo",
    "line": "Oh no! Something must have happened to the Rainbow Crystal!",
    "file": "L007_Leo_Page_2.mp3"
  },
  {
    "id": 8,
    "at": "Page 2",
    "speaker": "Narrator",
    "line": "Story Lesson: Always appreciate the wonderful beauty of everything around us!",
    "file": "L008_Narrator_Page_2.mp3"
  },
  {
    "id": 9,
    "at": "Page 3",
    "speaker": "Narrator",
    "line": "Mia and Leo race straight to the town square! The Mayor looks super worried—the Rainbow Crystal has vanished into thin air!",
    "file": "L009_Narrator_Page_3.mp3"
  },
  {
    "id": 10,
    "at": "Page 3",
    "speaker": "Mayor",
    "line": "Oh dear! The Rainbow Crystal is gone, and without it, our village is fading! Mia, Leo—please, will you help us find it?",
    "file": "L010_Mayor_Page_3.mp3"
  },
  {
    "id": 11,
    "at": "Page 3",
    "speaker": "Mia",
    "line": "Don't worry, Mayor! We're on the case! Let's investigate right now!",
    "file": "L011_Mia_Page_3.mp3"
  },
  {
    "id": 12,
    "at": "Page 3",
    "speaker": "Leo",
    "line": "Hey, look down here! Mysterious footprints... and they lead straight into the forest!",
    "file": "L012_Leo_Page_3.mp3"
  },
  {
    "id": 13,
    "at": "Page 3",
    "speaker": "Narrator",
    "line": "Story Lesson: Stepping up with responsibility and helping others is what true heroes do!",
    "file": "L013_Narrator_Page_3.mp3"
  },
  {
    "id": 14,
    "at": "Page 4",
    "speaker": "Narrator",
    "line": "Deep into the Whispering Forest they go, following those mysterious footprints. Strange noises echo through the trees! Mia and Leo gulp, feeling a tiny bit scared... when suddenly—out pops Pip, a tiny glowing magical creature!",
    "file": "L014_Narrator_Page_4.mp3"
  },
  {
    "id": 15,
    "at": "Page 4",
    "speaker": "Narrator",
    "line": "Story Lesson: Even when things seem spooky, courage and curiosity help you keep exploring!",
    "file": "L015_Narrator_Page_4.mp3"
  },
  {
    "id": 16,
    "at": "Page 5",
    "speaker": "Narrator",
    "line": "Uh-oh! Little Pip is trying to cross a rushing stream, and he's slipping and splashing! Mia spots him right away!",
    "file": "L016_Narrator_Page_5.mp3"
  },
  {
    "id": 17,
    "at": "Page 5 (Q1)",
    "speaker": "Narrator",
    "line": "Quick! What would you do? Pip is struggling in the stream! What should the children do? A: Help Pip! B: Ignore Pip. Or C: Laugh at Pip.",
    "file": "L017_Narrator_Page_5_Q1.mp3"
  },
  {
    "id": 18,
    "at": "Page 5 (Q1)",
    "speaker": "Narrator",
    "line": "Yes! Help Pip! Kindness and empathy always win the day!",
    "file": "L018_Narrator_Page_5_Q1.mp3"
  },
  {
    "id": 19,
    "at": "Page 5 (Q1)",
    "speaker": "Narrator",
    "line": "Hmm, would a good friend leave little Pip stuck in the water? Think about kindness and try again!",
    "file": "L019_Narrator_Page_5_Q1.mp3"
  },
  {
    "id": 20,
    "at": "Page 5",
    "speaker": "Pip",
    "line": "Whew! Thank you so much, Mia and Leo! You saved me! Tell you what—I know every secret trail here. I'll guide you through the forest!",
    "file": "L020_Pip_Page_5.mp3"
  },
  {
    "id": 21,
    "at": "Page 6",
    "speaker": "Narrator",
    "line": "Together, the trio reaches an old wooden bridge... and oh no! It's completely broken! Good thing everyone has a bright idea!",
    "file": "L021_Narrator_Page_6.mp3"
  },
  {
    "id": 22,
    "at": "Page 6",
    "speaker": "Mia",
    "line": "Look! We can gather sturdy wooden planks from over there!",
    "file": "L022_Mia_Page_6.mp3"
  },
  {
    "id": 23,
    "at": "Page 6",
    "speaker": "Leo",
    "line": "Awesome! If we line them up side by side just like this, the bridge will hold!",
    "file": "L023_Leo_Page_6.mp3"
  },
  {
    "id": 24,
    "at": "Page 6",
    "speaker": "Pip",
    "line": "And I'll carry all the small branches to tie it tight! Go team!",
    "file": "L024_Pip_Page_6.mp3"
  },
  {
    "id": 25,
    "at": "Page 6 (Q2)",
    "speaker": "Narrator",
    "line": "Teamwork Challenge! How should they solve this broken bridge problem? A: Work together! B: Let Mia do everything. Or C: Give up.",
    "file": "L025_Narrator_Page_6_Q2.mp3"
  },
  {
    "id": 26,
    "at": "Page 6 (Q2)",
    "speaker": "Narrator",
    "line": "Boom! Work together! Teamwork and cooperation make big problems easy!",
    "file": "L026_Narrator_Page_6_Q2.mp3"
  },
  {
    "id": 27,
    "at": "Page 7",
    "speaker": "Narrator",
    "line": "High up on a mossy branch, the children meet a Wise Old Owl—and guess what? He knows a secret about the missing crystal!",
    "file": "L027_Narrator_Page_7.mp3"
  },
  {
    "id": 28,
    "at": "Page 7",
    "speaker": "Wise Owl",
    "line": "Hoo-hooo! Listen closely, young adventurers. Someone has been collecting magical objects in these woods. I spotted a small figure near the old forgotten garden!",
    "file": "L028_Wise_Owl_Page_7.mp3"
  },
  {
    "id": 29,
    "at": "Page 7",
    "speaker": "Narrator",
    "line": "Story Lesson: Listening carefully to others gives you the very best clues!",
    "file": "L029_Narrator_Page_7.mp3"
  },
  {
    "id": 30,
    "at": "Page 8",
    "speaker": "Narrator",
    "line": "Following the owl's tip, they arrive at the Forgotten Garden... and oh dear. The flowers are drooping and wilting, and rubbish is scattered all around the trees. The forest hasn't been cared for at all!",
    "file": "L030_Narrator_Page_8.mp3"
  },
  {
    "id": 31,
    "at": "Page 8 (Q3)",
    "speaker": "Narrator",
    "line": "Detective eyes ready! Look closely at the garden and tap THREE things that are harming it!",
    "file": "L031_Narrator_Page_8_Q3.mp3"
  },
  {
    "id": 32,
    "at": "Page 8 (Q3)",
    "speaker": "Narrator",
    "line": "Amazing spotting! Taking care of our environment keeps every tree, flower, and creature happy!",
    "file": "L032_Narrator_Page_8_Q3.mp3"
  },
  {
    "id": 33,
    "at": "Page 9",
    "speaker": "Narrator",
    "line": "Wait—what's shining behind that bush?! Leo bends down and picks up a glowing purple feather!",
    "file": "L033_Narrator_Page_9.mp3"
  },
  {
    "id": 34,
    "at": "Page 9",
    "speaker": "Pip",
    "line": "Whoa! Look at that sparkle! I recognize that magical energy—it belongs to a Forest Guardian! And look ahead... there are two paths!",
    "file": "L034_Pip_Page_9.mp3"
  },
  {
    "id": 35,
    "at": "Page 9 (Q4)",
    "speaker": "Narrator",
    "line": "Guess the Mystery! Who might have left this glowing purple feather behind? A: A forest guardian! B: The village mayor. Or C: A talking fish!",
    "file": "L035_Narrator_Page_9_Q4.mp3"
  },
  {
    "id": 36,
    "at": "Page 9 (Q4)",
    "speaker": "Narrator",
    "line": "Haha, definitely not a talking fish! You nailed it—A: A forest guardian! Super observation!",
    "file": "L036_Narrator_Page_9_Q4.mp3"
  },
  {
    "id": 37,
    "at": "Page 10",
    "speaker": "Narrator",
    "line": "The team reaches a glowing crossroads! Left or right—YOU get to choose the adventure!",
    "file": "L037_Narrator_Page_10.mp3"
  },
  {
    "id": 38,
    "at": "Page 10 (Q5)",
    "speaker": "Narrator",
    "line": "Choose your path! Path A: Follow the glowing lights into a mysterious cave! Or Path B: Follow the footprints toward a secret hidden garden! Which way should they go?",
    "file": "L038_Narrator_Page_10_Q5.mp3"
  },
  {
    "id": 39,
    "at": "Page 10 (Path A)",
    "speaker": "Narrator",
    "line": "Ooh, brave choice! You follow the glowing lights into the echoing cave... Look! Sparkling crystal dust on the cave walls points deeper inside!",
    "file": "L039_Narrator_Page_10_Path_A.mp3"
  },
  {
    "id": 40,
    "at": "Page 10 (Path B)",
    "speaker": "Narrator",
    "line": "Awesome choice! You follow the fresh footprints toward the hidden garden... Look! Tiny glowing petals lead right to a secret stone doorway!",
    "file": "L040_Narrator_Page_10_Path_B.mp3"
  },
  {
    "id": 41,
    "at": "Page 11",
    "speaker": "Narrator",
    "line": "Whoa! Both paths meet right in front of an ancient magical puzzle! To open the secret passage, they must arrange the coloured crystals in the exact right pattern—and look! There's a message carved in stone about protecting the forest!",
    "file": "L041_Narrator_Page_11.mp3"
  },
  {
    "id": 42,
    "at": "Page 11 (Q6)",
    "speaker": "Narrator",
    "line": "Solve the Colour Puzzle! Look at the crystal sequence: Red... Blue... Red... Blue... What colour crystal comes NEXT? A: Red! B: Yellow! Or C: Green!",
    "file": "L042_Narrator_Page_11_Q6.mp3"
  },
  {
    "id": 43,
    "at": "Page 11 (Q6)",
    "speaker": "Narrator",
    "line": "Click-clack, whoosh! Red is right! The secret passage swings wide open! Perseverance and problem-solving unlocked the way!",
    "file": "L043_Narrator_Page_11_Q6.mp3"
  },
  {
    "id": 44,
    "at": "Page 11",
    "speaker": "Narrator",
    "line": "What did we learn? Stay persistent, think carefully—clever choices open secret doors!",
    "file": "L044_Narrator_Page_11.mp3"
  },
  {
    "id": 45,
    "at": "Page 12",
    "speaker": "Narrator",
    "line": "Inside the secret chamber, there she is! Lumi, the Forest Guardian—holding the glowing Rainbow Crystal right in her hands!",
    "file": "L045_Narrator_Page_12.mp3"
  },
  {
    "id": 46,
    "at": "Page 12",
    "speaker": "Mia",
    "line": "There it is! Lumi, why did you take our Rainbow Crystal?!",
    "file": "L046_Mia_Page_12.mp3"
  },
  {
    "id": 47,
    "at": "Page 12",
    "speaker": "Narrator",
    "line": "Lumi gasps and hugs the crystal tight, trembling with fright. Wait... why did she really take it?",
    "file": "L047_Narrator_Page_12.mp3"
  },
  {
    "id": 48,
    "at": "Page 13",
    "speaker": "Lumi",
    "line": "Please don't be angry... I only took the crystal because the villagers forgot all about the forest. Nobody takes care of the trees, the flowers, or the animals anymore... I felt so lonely and forgotten.",
    "file": "L048_Lumi_Page_13.mp3"
  },
  {
    "id": 49,
    "at": "Page 13 (Q7)",
    "speaker": "Narrator",
    "line": "Pause and think with your heart! What should the children do now? A: Listen to Lumi and understand her feelings. B: Immediately blame her. Or C: Leave without listening.",
    "file": "L049_Narrator_Page_13_Q7.mp3"
  },
  {
    "id": 50,
    "at": "Page 13 (Q7)",
    "speaker": "Narrator",
    "line": "You chose empathy and understanding! Listening to how others feel helps us solve problems kindly.",
    "file": "L050_Narrator_Page_13_Q7.mp3"
  },
  {
    "id": 51,
    "at": "Page 14",
    "speaker": "Narrator",
    "line": "Mia, Leo, and Pip nod gently—and come up with a wonderful plan!",
    "file": "L051_Narrator_Page_14.mp3"
  },
  {
    "id": 52,
    "at": "Page 14",
    "speaker": "Mia",
    "line": "Lumi, we're really sorry we neglected the forest! We promise to organize a big village forest-cleaning day and take care of nature from now on!",
    "file": "L052_Mia_Page_14.mp3"
  },
  {
    "id": 53,
    "at": "Page 14",
    "speaker": "Lumi",
    "line": "Really? You'd do that? I know taking the crystal wasn't the right thing to do either. I'm sorry... Let's return it together!",
    "file": "L053_Lumi_Page_14.mp3"
  },
  {
    "id": 54,
    "at": "Page 14",
    "speaker": "Narrator",
    "line": "Story Lesson: Responsibility, forgiveness, and owning up to our actions bring everyone back together!",
    "file": "L054_Narrator_Page_14.mp3"
  },
  {
    "id": 55,
    "at": "Page 14",
    "speaker": "Narrator",
    "line": "What did we learn? Listen and understand others, forgive, and keep your promises!",
    "file": "L055_Narrator_Page_14.mp3"
  },
  {
    "id": 56,
    "at": "Page 15",
    "speaker": "Narrator",
    "line": "Lumi places the Rainbow Crystal back in the heart of Rainbowville—whoosh! Brilliant reds, blues, yellows, and greens burst back across the sky! Villagers and forest creatures team up to clean the woods, plant fresh flowers, and welcome Lumi as a beloved friend!",
    "file": "L056_Narrator_Page_15.mp3"
  },
  {
    "id": 57,
    "at": "Page 15",
    "speaker": "Narrator",
    "line": "Story Lesson: When communities unite to protect our planet, amazing things happen!",
    "file": "L057_Narrator_Page_15.mp3"
  },
  {
    "id": 58,
    "at": "Page 16",
    "speaker": "Narrator",
    "line": "Hooray! Rainbowville is brighter than ever, and everyone celebrates together!",
    "file": "L058_Narrator_Page_16.mp3"
  },
  {
    "id": 59,
    "at": "Page 16",
    "speaker": "Mia",
    "line": "Now we know that every little act of kindness makes a difference!",
    "file": "L059_Mia_Page_16.mp3"
  },
  {
    "id": 60,
    "at": "Page 16",
    "speaker": "Narrator",
    "line": "A beautiful world is not created by colours alone, but by kindness, teamwork, and caring hearts!",
    "file": "L060_Narrator_Page_16.mp3"
  },
  {
    "id": 61,
    "at": "Page 16 (Q8)",
    "speaker": "Narrator",
    "line": "Final Reflection! What is the most important lesson you learned from this story? A: Always help others. B: Work together. C: Appreciate and protect nature. Or D: All of the above!",
    "file": "L061_Narrator_Page_16_Q8.mp3"
  },
  {
    "id": 62,
    "at": "Page 16 (Q8)",
    "speaker": "Narrator",
    "line": "D—All of the above! Congratulations, Colour Detective! You completed The Mystery of the Missing Colours!",
    "file": "L062_Narrator_Page_16_Q8.mp3"
  }
];
const PAGES = [
  {
    "n": 1,
    "chapter": 1,
    "kind": "story",
    "img": "assets/img/PAGE/page01.jpg",
    "sprites": [
      {
        "c": "MIA",
        "p": "NORMAL",
        "x": 40,
        "y": 66,
        "w": 17
      },
      {
        "c": "LEO",
        "p": "NORMAL",
        "x": 53,
        "y": 68,
        "w": 17
      },
      {
        "c": "PIP",
        "p": "SMILE",
        "x": 77,
        "y": 82,
        "w": 13
      }
    ],
    "story": [
      4
    ],
    "lesson": [],
    "sfx": [
      "assets/audio/Plot_1_The_Problem/02_Sound_Effects/Page01_02_SFX_Cover_Magic_Sparkle.mp3"
    ]
  },
  {
    "n": 2,
    "chapter": 1,
    "kind": "story",
    "img": "assets/img/PAGE/page02.jpg",
    "sprites": [
      {
        "c": "MIA",
        "p": "SAD",
        "x": 14,
        "y": 58,
        "w": 19
      },
      {
        "c": "LEO",
        "p": "SAD",
        "x": 28,
        "y": 60,
        "w": 19
      }
    ],
    "story": [
      5,
      6,
      7
    ],
    "lesson": [
      8
    ],
    "sfx": [
      "assets/audio/Plot_1_The_Problem/02_Sound_Effects/Page02_02_SFX_Colours_Turning_Grey.mp3"
    ]
  },
  {
    "n": 3,
    "chapter": 1,
    "kind": "story",
    "img": "assets/img/PAGE/page03.jpg",
    "sprites": [
      {
        "c": "MIA",
        "p": "SUGGEST",
        "x": 40,
        "y": 72,
        "w": 15
      },
      {
        "c": "LEO",
        "p": "NOTICE",
        "x": 52,
        "y": 74,
        "w": 15
      },
      {
        "c": "PIP",
        "p": "SMILE",
        "x": 63,
        "y": 80,
        "w": 12
      },
      {
        "c": "MAYOR",
        "p": "NORMAL",
        "x": 79,
        "y": 60,
        "w": 17
      }
    ],
    "story": [
      9,
      10,
      11,
      12
    ],
    "lesson": [
      13
    ],
    "sfx": [
      "assets/audio/Plot_1_The_Problem/02_Sound_Effects/Page03_01_SFX_Mysterious_Footprints.mp3"
    ]
  },
  {
    "n": 4,
    "chapter": 2,
    "kind": "story",
    "img": "assets/img/PAGE/page04.jpg",
    "sprites": [
      {
        "c": "MIA",
        "p": "NORMAL",
        "x": 27,
        "y": 60,
        "w": 16
      },
      {
        "c": "LEO",
        "p": "NORMAL",
        "x": 38,
        "y": 64,
        "w": 16
      },
      {
        "c": "PIP",
        "p": "SMILE",
        "x": 80,
        "y": 78,
        "w": 13
      }
    ],
    "story": [
      14
    ],
    "lesson": [
      15
    ],
    "sfx": [
      "assets/audio/Plot_2_The_Adventure_Begins/02_Sound_Effects/Page04_02_SFX_Forest_Wind_And_Twig_Snap.mp3"
    ],
    "sfxLine": 0
  },
  {
    "n": 5,
    "chapter": 2,
    "kind": "question",
    "img": "assets/img/PAGE/page05.jpg",
    "sprites": [
      {
        "c": "MIA",
        "p": "NOTICE",
        "x": 34,
        "y": 62,
        "w": 15
      },
      {
        "c": "LEO",
        "p": "TALK",
        "x": 46,
        "y": 64,
        "w": 15
      },
      {
        "c": "PIP",
        "p": "SAD",
        "x": 79,
        "y": 76,
        "w": 14
      }
    ],
    "story": [
      16
    ],
    "lesson": [],
    "quiz": {
      "q": 17,
      "success": [
        18,
        20
      ],
      "wrong": 19,
      "whatIf": { "B": 201, "C": 202 },
      "labels": [
        "Help Pip!",
        "Ignore Pip.",
        "Laugh at Pip."
      ],
      "value": "kindness"
    },
    "optionSfx": [
      "assets/audio/Plot_2_The_Adventure_Begins/02_Sound_Effects/Page05_01_SFX_Stream_Splash_And_Rescue.mp3"
    ]
  },
  {
    "n": 6,
    "chapter": 2,
    "kind": "question",
    "img": "assets/img/PAGE/page06.jpg",
    "sprites": [
      {
        "c": "MIA",
        "p": "SUGGEST",
        "x": 22,
        "y": 58,
        "w": 16
      },
      {
        "c": "PIP",
        "p": "SMILE",
        "x": 40,
        "y": 74,
        "w": 13
      },
      {
        "c": "LEO",
        "p": "TALK",
        "x": 58,
        "y": 58,
        "w": 16
      }
    ],
    "story": [
      21
    ],
    "lesson": [],
    "quiz": {
      "q": 25,
      "success": [
        22, 23, 24, 26
      ],
      "labels": [
        "Work together!",
        "Let Mia do everything.",
        "Give up."
      ],
      "whatIf": { "B": 203, "C": 204 },
      "value": "teamwork"
    },
    "optionSfx": [
      "assets/audio/Plot_2_The_Adventure_Begins/02_Sound_Effects/Page06_01_SFX_Bridge_Planks_And_Fix.mp3"
    ]
  },
  {
    "n": 7,
    "chapter": 3,
    "kind": "story",
    "img": "assets/img/PAGE/page07.jpg",
    "sprites": [
      {
        "c": "MIA",
        "p": "NORMAL",
        "x": 36,
        "y": 66,
        "w": 14
      },
      {
        "c": "LEO",
        "p": "NOTICE",
        "x": 48,
        "y": 68,
        "w": 14
      },
      {
        "c": "PIP",
        "p": "SMILE",
        "x": 62,
        "y": 76,
        "w": 12
      },
      {
        "c": "OWL",
        "p": "NORMAL",
        "x": 80,
        "y": 28,
        "w": 15
      }
    ],
    "story": [
      27,
      28
    ],
    "lesson": [
      29
    ],
    "sfx": [
      "assets/audio/Plot_3_Discovering_the_Clues/02_Sound_Effects/Page07_02_SFX_Wise_Owl_Hoot_Wings.mp3"
    ]
  },
  {
    "n": 8,
    "chapter": 3,
    "kind": "spot",
    "img": "assets/img/PAGE/page08.jpg",
    "sprites": [
      {
        "c": "MIA",
        "p": "NOTICE",
        "x": 38,
        "y": 62,
        "w": 15
      },
      {
        "c": "LEO",
        "p": "NOTICE",
        "x": 50,
        "y": 64,
        "w": 15
      },
      {
        "c": "PIP",
        "p": "SAD",
        "x": 79,
        "y": 78,
        "w": 12
      }
    ],
    "story": [
      30
    ],
    "lesson": [],
    "quiz": {
      "q": 31,
      "success": [
        32
      ],
      "value": "nature"
    },
    "spot": {
      "findSfx": "assets/audio/Plot_3_Discovering_the_Clues/02_Sound_Effects/Page08_02_SFX_Spot_Problem_Clue_Found.mp3",
      "doneSfx": [
        "assets/audio/Global_UI_Controls/02_Sound_Effects/UI_10_SFX_Activity_Complete_Fanfare.mp3"
      ],
      "targets": [
        {
          "x": 62,
          "y": 55
        },
        {
          "x": 67,
          "y": 52
        },
        {
          "x": 72,
          "y": 50
        }
      ]
    }
  },
  {
    "n": 9,
    "chapter": 3,
    "kind": "question",
    "img": "assets/img/PAGE/page09.jpg",
    "sprites": [
      {
        "c": "LEO",
        "p": "NOTICE",
        "x": 30,
        "y": 56,
        "w": 16
      },
      {
        "c": "MIA",
        "p": "NORMAL",
        "x": 45,
        "y": 66,
        "w": 14
      },
      {
        "c": "PIP",
        "p": "SMILE",
        "x": 62,
        "y": 74,
        "w": 13
      }
    ],
    "story": [
      33,
      34
    ],
    "lesson": [],
    "quiz": {
      "q": 35,
      "success": [
        36
      ],
      "labels": [
        "A forest guardian!",
        "The village mayor.",
        "A talking fish!"
      ],
      "whatIf": { "B": 205, "C": 206 },
      "value": "thinking"
    },
    "optionSfx": []
  },
  {
    "n": 10,
    "chapter": 4,
    "kind": "branch",
    "img": "assets/img/PAGE/page10.jpg",
    "sprites": [
      {
        "c": "MIA",
        "p": "NORMAL",
        "x": 38,
        "y": 66,
        "w": 14
      },
      {
        "c": "LEO",
        "p": "NORMAL",
        "x": 50,
        "y": 68,
        "w": 14
      },
      {
        "c": "PIP",
        "p": "SMILE",
        "x": 62,
        "y": 76,
        "w": 12
      }
    ],
    "story": [
      37
    ],
    "lesson": [],
    "sfx": [
      "assets/audio/Plot_4_Interactive_Exploration/02_Sound_Effects/Page10_02_SFX_Crossroads_Fork_Shimmer.mp3"
    ],
    "quiz": {
      "q": 38,
      "branches": [
        39,
        40
      ],
      "labels": [
        "Follow the glowing lights into a mysterious cave!",
        "Follow the footprints toward a secret hidden garden!"
      ],
      "value": "explorer"
    },
    "optionSfx": []
  },
  {
    "n": 11,
    "chapter": 4,
    "kind": "puzzle",
    "img": "assets/img/PAGE/page11.jpg",
    "sprites": [
      {
        "c": "MIA",
        "p": "TALK",
        "x": 38,
        "y": 64,
        "w": 14
      },
      {
        "c": "LEO",
        "p": "TALK",
        "x": 50,
        "y": 66,
        "w": 14
      },
      {
        "c": "PIP",
        "p": "SMILE",
        "x": 62,
        "y": 74,
        "w": 12
      }
    ],
    "story": [
      41
    ],
    "lesson": [
      44
    ],
    "quiz": {
      "q": 42,
      "success": [
        43
      ],
      "value": "perseverance"
    },
    "puzzle": {
      "seq": [
        "red",
        "blue",
        "red",
        "blue"
      ],
      "answer": "red",
      "palette": [
        "red",
        "yellow",
        "green"
      ],
      "tapSfx": "assets/audio/Plot_4_Interactive_Exploration/02_Sound_Effects/Page11_01_SFX_Crystal_Tile_Tap.mp3",
      "winSfx": [
        "assets/audio/Plot_4_Interactive_Exploration/02_Sound_Effects/Page11_02_SFX_Secret_Passage_Open.mp3",
        "assets/audio/Global_UI_Controls/02_Sound_Effects/UI_10_SFX_Activity_Complete_Fanfare.mp3"
      ]
    }
  },
  {
    "n": 12,
    "chapter": 5,
    "kind": "story",
    "img": "assets/img/PAGE/page12.jpg",
    "sprites": [
      {
        "c": "LEO",
        "p": "NOTICE",
        "x": 19,
        "y": 64,
        "w": 15
      },
      {
        "c": "MIA",
        "p": "TALK",
        "x": 33,
        "y": 64,
        "w": 15
      },
      {
        "c": "LUMI",
        "p": "NORMAL",
        "x": 86,
        "y": 60,
        "w": 15
      }
    ],
    "story": [
      45,
      46,
      47
    ],
    "lesson": [],
    "sfx": [
      "assets/audio/Plot_5_The_Truth_Revealed/02_Sound_Effects/Page12_02_SFX_Crystal_Glow_Startled_Flutter.mp3"
    ]
  },
  {
    "n": 13,
    "chapter": 5,
    "kind": "question",
    "img": "assets/img/PAGE/page13.jpg",
    "sprites": [
      {
        "c": "LEO",
        "p": "NORMAL",
        "x": 19,
        "y": 64,
        "w": 15
      },
      {
        "c": "MIA",
        "p": "NOTICE",
        "x": 33,
        "y": 62,
        "w": 15
      },
      {
        "c": "LUMI",
        "p": "TALK",
        "x": 86,
        "y": 60,
        "w": 15
      }
    ],
    "story": [
      48
    ],
    "lesson": [],
    "quiz": {
      "q": 49,
      "success": [
        50
      ],
      "labels": [
        "Listen to Lumi and understand her feelings.",
        "Immediately blame her.",
        "Leave without listening."
      ],
      "whatIf": { "B": 207, "C": 208 },
      "value": "empathy"
    },
    "optionSfx": []
  },
  {
    "n": 14,
    "chapter": 5,
    "kind": "story",
    "img": "assets/img/PAGE/page14.jpg",
    "sprites": [
      {
        "c": "LEO",
        "p": "SMILE",
        "x": 19,
        "y": 64,
        "w": 15
      },
      {
        "c": "MIA",
        "p": "SUGGEST",
        "x": 33,
        "y": 64,
        "w": 15
      },
      {
        "c": "LUMI",
        "p": "RETURN",
        "x": 86,
        "y": 58,
        "w": 15
      }
    ],
    "story": [
      51,
      52,
      53
    ],
    "lesson": [
      54
    ],
    "sfx": [
      "assets/audio/Plot_5_The_Truth_Revealed/02_Sound_Effects/Page14_01_SFX_Promise_Warm_Chime.mp3"
    ]
  },
  {
    "n": 15,
    "chapter": 6,
    "kind": "story",
    "img": "assets/img/PAGE/page15.jpg",
    "sprites": [
      {
        "c": "LEO",
        "p": "SMILE",
        "x": 19,
        "y": 64,
        "w": 15
      },
      {
        "c": "MIA",
        "p": "SMILE",
        "x": 33,
        "y": 64,
        "w": 15
      },
      {
        "c": "LUMI",
        "p": "RETURN",
        "x": 86,
        "y": 60,
        "w": 15
      }
    ],
    "story": [
      56
    ],
    "lesson": [
      57
    ],
    "sfx": [
      "assets/audio/Plot_6_The_Happy_Ending/02_Sound_Effects/Page15_02_SFX_Rainbow_Crystal_Restore.mp3"
    ]
  },
  {
    "n": 16,
    "chapter": 6,
    "kind": "question",
    "img": "assets/img/PAGE/page16.jpg",
    "sprites": [
      {
        "c": "OWL",
        "p": "NORMAL",
        "x": 16,
        "y": 66,
        "w": 13
      },
      {
        "c": "LUMI",
        "p": "NORMAL",
        "x": 30,
        "y": 80,
        "w": 14
      },
      {
        "c": "MIA",
        "p": "TALK",
        "x": 45,
        "y": 64,
        "w": 14
      },
      {
        "c": "PIP",
        "p": "SMILE",
        "x": 55,
        "y": 82,
        "w": 12
      },
      {
        "c": "LEO",
        "p": "SMILE",
        "x": 62,
        "y": 64,
        "w": 14
      },
      {
        "c": "MAYOR",
        "p": "NORMAL",
        "x": 80,
        "y": 60,
        "w": 16
      }
    ],
    "story": [
      58,
      59,
      60
    ],
    "lesson": [],
    "quiz": {
      "q": 61,
      "success": [
        62
      ],
      "labels": [
        "Always help others.",
        "Work together.",
        "Appreciate and protect nature.",
        "All of the above!"
      ],
      "value": "goodheart",
      "correct": "D"
    },
    "optionSfx": [
      "assets/audio/Plot_6_The_Happy_Ending/02_Sound_Effects/Page16_01_SFX_Celebration_Poppers_Fanfare.mp3",
      "assets/audio/Global_UI_Controls/02_Sound_Effects/UI_10_SFX_Activity_Complete_Fanfare.mp3"
    ]
  }
];
const PAGE = n => PAGES.find(p => p.n === n);
// Short shouts said together. They are extra to the script, so they have their own list.
const EXTRA_LINES = [
  { id: 101, speaker: 'Mia & Leo', line: 'Oh wow!' },
  { id: 102, speaker: 'Mia, Leo & Pip', line: 'We did it!' },
  { id: 103, speaker: 'Mia & Leo', line: "Let's go!" },
  { id: 104, speaker: 'Mia & Leo', line: 'Great job!' },
  // Added scenes: what happens after other choices, the cave, the garden and the gift.
  { id: 201, speaker: 'Narrator', line: "Mia and Leo walk away... and poor Pip drifts further down the stream, cold and all alone. Look, even the colours are fading!" },
  { id: 202, speaker: 'Narrator', line: "They laugh... and little Pip feels hurt and too sad to call for help. Look, even the colours are fading!" },
  { id: 203, speaker: 'Narrator', line: "Mia tries to lift every plank by herself. Oof! Soon she is worn out, and the bridge is still broken." },
  { id: 204, speaker: 'Narrator', line: "They turn around and go home... and the Rainbow Crystal stays lost. Rainbowville would be grey forever!" },
  { id: 205, speaker: 'Narrator', line: "The Mayor? He shakes his head. He has no feathers, and he has been in the village all day!" },
  { id: 206, speaker: 'Narrator', line: "Splash! A fish pops up to say hello... but it has shiny scales, not feathers!" },
  { id: 207, speaker: 'Narrator', line: "They shout at Lumi. She backs away, shaking, and holds the crystal even tighter. Now nobody feels better." },
  { id: 208, speaker: 'Narrator', line: "They walk off without listening. Lumi is all alone again, and nobody knows why she took the crystal." },
  { id: 211, speaker: 'Narrator', line: "Inside the cave, it is very dark... but something is sparkling on the walls!" },
  { id: 212, speaker: 'Narrator', line: "Light up the cave! Tap the THREE crystals to show the way." },
  { id: 213, speaker: 'Narrator', line: "Wow, the whole cave is glowing! The friends keep one little crystal light, and follow the tunnel to an ancient puzzle!" },
  { id: 214, speaker: 'Narrator', line: "Behind the bushes hides a secret garden... but the flowers are droopy and fast asleep." },
  { id: 215, speaker: 'Narrator', line: "Wake up the garden! Tap the THREE sleepy flowers to help them bloom." },
  { id: 216, speaker: 'Narrator', line: "The flowers bloom, and the stone door opens! The friends keep one magic flower, and step through to an ancient puzzle!" },
  { id: 217, speaker: 'Narrator', line: "Mia gives Lumi the little crystal light from the cave, so she never has to feel alone in the dark." },
  { id: 218, speaker: 'Narrator', line: "Mia gives Lumi the magic flower from the secret garden: the first flower of the new forest!" }
];
const LINE = id => SCRIPT_LINES.find(l => l.id === id) || EXTRA_LINES.find(l => l.id === id);
// Page 10 leads to one of these two places. What the friends find there
// comes back on pages 11, 14 and 16 and on the certificate.
const PATHS = {
  A: { key: 'cave', n: 10, chapter: 4, kind: 'spot', name: 'The Glowing Cave', keepsake: 'a little crystal light',
    story: [211], lesson: [], quiz: { q: 212, success: [213] },
    spot: { label: 'Crystal', prompt: 'Tap 3 crystals first', findSfx: 'assets/audio/Plot_4_Interactive_Exploration/02_Sound_Effects/Page11_01_SFX_Crystal_Tile_Tap.mp3', doneSfx: ['assets/audio/Global_UI_Controls/02_Sound_Effects/UI_10_SFX_Activity_Complete_Fanfare.mp3'],
      targets: [{ x: 10, y: 38 }, { x: 70, y: 22 }, { x: 89, y: 52 }] } },
  B: { key: 'garden', n: 10, chapter: 4, kind: 'spot', name: 'The Secret Garden', keepsake: 'a magic flower',
    story: [214], lesson: [], quiz: { q: 215, success: [216] },
    spot: { label: 'Sleepy flower', prompt: 'Tap 3 flowers first', findSfx: 'assets/audio/Plot_3_Discovering_the_Clues/02_Sound_Effects/Page08_02_SFX_Spot_Problem_Clue_Found.mp3', doneSfx: ['assets/audio/Global_UI_Controls/02_Sound_Effects/UI_10_SFX_Activity_Complete_Fanfare.mp3'],
      targets: [{ x: 66, y: 71 }, { x: 80, y: 86 }, { x: 93, y: 74 }] } }
};
