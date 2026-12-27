/* ============ data.js - story, audio map, character overlays ============ */
const PLOT_DIR = {1:'Plot_1_The_Problem',2:'Plot_2_The_Adventure_Begins',3:'Plot_3_Discovering_the_Clues',4:'Plot_4_Interactive_Exploration',5:'Plot_5_The_Truth_Revealed',6:'Plot_6_The_Happy_Ending'};
const V = (p,f) => 'assets/audio/' + PLOT_DIR[p] + '/03_Voice_Lines/' + f;
const S = (p,f) => 'assets/audio/' + PLOT_DIR[p] + '/02_Sound_Effects/' + f;
const B = (p,f) => 'assets/audio/' + PLOT_DIR[p] + '/01_Background_Music/' + f;
const UI = f => 'assets/audio/Global_UI_Controls/02_Sound_Effects/' + f;
const UV = f => 'assets/audio/Global_UI_Controls/03_Voice_Lines/' + f;
const CHAR = (c,p) => 'assets/img/CHARACTER/' + c + '-' + p + '.png';
const IMG = n => 'assets/img/PAGE/page' + String(n).padStart(2,'0') + '.jpg';

const VALUES = {
  kindness:   {name:'Kindness',       icon:'💖', tip:'You helped someone in need.'},
  teamwork:   {name:'Teamwork',       icon:'🤝', tip:'Everyone did their part.'},
  nature:     {name:'Nature Care',    icon:'🌱', tip:'You spotted what hurts the garden.'},
  thinking:   {name:'Careful Thinking',icon:'🔎', tip:'You used your clues to guess.'},
  explorer:   {name:'Brave Explorer', icon:'🧭', tip:'You chose your own adventure.'},
  perseverance:{name:'Perseverance',  icon:'💪', tip:'You solved the puzzle.'},
  empathy:    {name:'Empathy',        icon:'🫶', tip:'You listened and understood.'},
  goodheart:  {name:'Good Heart',     icon:'🌟', tip:'You learned the biggest lesson of all.'}
};

const CHAPTERS = [
  {n:1,title:'The Problem',desc:'Rainbowville is turning grey...',moral:'Appreciate the beauty of things around us - and be willing to help others.',bgm:B(1,'Page02_01_BGM_Plot1_Rainbowville_Mystery_LOOP.mp3')},
 {n:2,title:'The Adventure Begins',desc:'Kindness and teamwork open the way.',moral:'Courage and curiosity - be brave, and be kind.',bgm:B(2,'Page04_01_BGM_Plot2_Whispering_Forest_LOOP.mp3')},
  {n:3,title:'Discovering the Clues',desc:'Look closely, listen carefully, care for nature.',moral:'Listen carefully to others, observe well, and take care of nature.',bgm:B(3,'Page07_01_BGM_Plot3_Discovering_Clues_LOOP.mp3')},
  {n:4,title:'Choose Your Adventure',desc:'Your choice, your path, your puzzle.',moral:'What did we learn? Stay persistent, think carefully - clever choices open secret doors!',bgm:B(4,'Page10_01_BGM_Plot4_Interactive_Exploration_LOOP.mp3')},
 {n:5,title:'The Truth Revealed',desc:'Why did Lumi take the crystal?',moral:'Responsibility, forgiveness and accountability.',bgm:B(5,'Page12_01_BGM_Plot5_Truth_Revealed_LOOP.mp3')},
 {n:6,title:'The Happy Ending',desc:'Colours return to Rainbowville.',moral:'A beautiful world is not created by colours alone, but by kindness, teamwork and caring hearts.',bgm:B(6,'Page15_01_BGM_Plot6_Happy_Ending_LOOP.mp3')}
];
const COVER_BGM = B(1,'Page01_01_BGM_Cover_Main_Theme_LOOP.mp3');

const PAGES = [
{n:1,chapter:1,kind:'story',title:'The Comic Cover',
 text:'Rainbowville is the most colourful village in the world - until one day the colours start to fade. Mia, Leo and their tiny friend Pip are about to go on a big adventure.',
 /* on-screen text mirrors the storyline script so it matches the audio */
 img:IMG(1),sprites:[{c:'MIA',p:'NORMAL',x:40,y:66,w:17},{c:'LEO',p:'NORMAL',x:53,y:68,w:17},{c:'PIP',p:'SMILE',x:77,y:82,w:13}],
 sfx:[S(1,'Page01_02_SFX_Cover_Magic_Sparkle.mp3')],lines:[V(1,'Page01_03_VOICE_Narrator_Title_Intro.mp3')]},
{n:2,chapter:1,kind:'story',title:'The Disappearance',
 text:'Mia and Leo discovered that the flowers, the trees and the buildings were all losing their colours! "Why is everything turning grey?" asked Mia. "Something must have happened to the Rainbow Crystal!" said Leo.',
 /* mirrors the storyline: what the children discover, their lines, the moral */
 img:IMG(2),sprites:[{c:'MIA',p:'SAD',x:14,y:58,w:19},{c:'LEO',p:'SAD',x:28,y:60,w:19}],
 sfx:[S(1,'Page02_02_SFX_Colours_Turning_Grey.mp3')],
 lines:[V(1,'Page02_03_VOICE_Narrator_Village_Turns_Grey.mp3'),V(1,'Page02_04_VOICE_Mia_Why_Turning_Grey.mp3'),V(1,'Page02_05_VOICE_Leo_Rainbow_Crystal.mp3')]},
{n:3,chapter:1,kind:'story',title:'The Missing Crystal',
 text:'The mayor explained that the Rainbow Crystal had disappeared, and asked the children for help. Mia volunteered to investigate, and together they discovered mysterious footprints leading to the forest.',
 /* mirrors the storyline: mayor explains, asks for help, Mia volunteers, footprints found */
 img:IMG(3),sprites:[{c:'MIA',p:'SUGGEST',x:40,y:72,w:15},{c:'LEO',p:'NOTICE',x:52,y:74,w:15},{c:'PIP',p:'SMILE',x:63,y:80,w:12},{c:'MAYOR',p:'NORMAL',x:79,y:60,w:17}],
 sfx:[S(1,'Page03_01_SFX_Mysterious_Footprints.mp3')],
 lines:[V(1,'Page03_02_VOICE_Narrator_Mayor_News.mp3'),V(1,'Page03_03_VOICE_Mayor_Asks_For_Help.mp3'),V(1,'Page03_04_VOICE_Mia_Volunteers.mp3'),V(1,'Page03_05_VOICE_Leo_Finds_Footprints.mp3')]},
{n:4,chapter:2,kind:'story',title:'The Whispering Forest',
 text:'Following the footprints, the children stepped into the Whispering Forest. They heard strange noises and felt a little frightened. But then they encountered Pip, a tiny magical creature!',
 /* mirrors the storyline: follow footprints, hear strange noises, fear, meet Pip */
 img:IMG(4),sprites:[{c:'MIA',p:'NORMAL',x:27,y:60,w:16},{c:'LEO',p:'NORMAL',x:38,y:64,w:16},{c:'PIP',p:'SMILE',x:80,y:78,w:13}],
 sfx:[S(2,'Page04_02_SFX_Forest_Wind_And_Twig_Snap.mp3')],
 sfxLine:0, // forest ambience SFX plays when the narrator line 0 starts ('Following the footprints...'), not on page turn
 lines:[V(2,'Page04_03_VOICE_Narrator_Entering_Forest.mp3')]},
{n:5,chapter:2,kind:'question',title:'Meeting Pip',
 question:'Pip is stuck on the other side of the stream. What should the children do?',
 img:IMG(5),sprites:[{c:'MIA',p:'NOTICE',x:34,y:62,w:15},{c:'LEO',p:'TALK',x:46,y:64,w:15},{c:'PIP',p:'SAD',x:79,y:76,w:14}],
 intro:[V(2,'Page05_02_VOICE_Narrator_Pip_At_Stream.mp3'),V(2,'Page05_03_VOICE_Narrator_Q1_What_Would_You_Do.mp3')],
 options:[
  {letter:'A',label:'Help Pip across the stream',correct:true,value:'kindness',
   sfx:[S(2,'Page05_01_SFX_Stream_Splash_And_Rescue.mp3')],lines:[V(2,'Page05_04_VOICE_Narrator_Q1_Correct_Kindness.mp3'),V(2,'Page05_06_VOICE_Pip_Offers_To_Guide.mp3')],poses:{PIP:'SMILE'}},
  {letter:'B',label:'Ignore Pip and keep walking',wrong:true,lines:[V(2,'Page05_05_VOICE_Narrator_Q1_Wrong_Hint.mp3')]},
  {letter:'C',label:'Laugh at Pip',wrong:true,lines:[V(2,'Page05_05_VOICE_Narrator_Q1_Wrong_Hint.mp3')]}]},
{n:6,chapter:2,kind:'question',title:'The Broken Bridge',
 question:'The bridge is broken and Mia has a plank idea. How should they solve the problem?',
 img:IMG(6),sprites:[{c:'MIA',p:'SUGGEST',x:22,y:58,w:16},{c:'PIP',p:'SMILE',x:40,y:74,w:13},{c:'LEO',p:'TALK',x:58,y:58,w:16}],
 intro:[V(2,'Page06_02_VOICE_Narrator_Broken_Bridge.mp3'),V(2,'Page06_03_VOICE_Mia_Find_Wooden_Planks.mp3'),V(2,'Page06_04_VOICE_Leo_Arrange_Planks.mp3'),V(2,'Page06_05_VOICE_Pip_Carry_Branches.mp3'),V(2,'Page06_06_VOICE_Narrator_Q2_Teamwork_Challenge.mp3')],
 options:[
  {letter:'A',label:'Work together as a team',correct:true,value:'teamwork',
   sfx:[S(2,'Page06_01_SFX_Bridge_Planks_And_Fix.mp3')],lines:[V(2,'Page06_07_VOICE_Narrator_Q2_Correct_Teamwork.mp3')],poses:{MIA:'SMILE',LEO:'SMILE',PIP:'SMILE'}},
  {letter:'B',label:'Let Mia do everything alone',wrong:true,poses:{MIA:'SAD',LEO:'SAD',PIP:'SAD'}},
  {letter:'C',label:'Give up and sit down',wrong:true,poses:{MIA:'SAD',LEO:'SAD',PIP:'SAD'}}]},
{n:7,chapter:3,kind:'story',title:'The Wise Owl',
 text:'A wise owl landed nearby. "I know about the missing crystal," it hooted. "Someone has been collecting magical objects... and I saw a small figure near the old garden."',
 img:IMG(7),sprites:[{c:'MIA',p:'NORMAL',x:36,y:66,w:14},{c:'LEO',p:'NOTICE',x:48,y:68,w:14},{c:'PIP',p:'SMILE',x:62,y:76,w:12},{c:'OWL',p:'NORMAL',x:80,y:28,w:15}],
 sfx:[S(3,'Page07_02_SFX_Wise_Owl_Hoot_Wings.mp3')],
 lines:[V(3,'Page07_03_VOICE_Narrator_Wise_Owl.mp3'),V(3,'Page07_04_VOICE_WiseOwl_Small_Figure_Clue.mp3')]},
{n:8,chapter:3,kind:'spot',title:'The Forgotten Garden',
 question:'The garden is neglected. Tap the 3 things that are harming it!',
 img:IMG(8),sprites:[{c:'MIA',p:'NOTICE',x:38,y:62,w:15},{c:'LEO',p:'NOTICE',x:50,y:64,w:15},{c:'PIP',p:'SAD',x:79,y:78,w:12}],
 intro:[V(3,'Page08_03_VOICE_Narrator_Forgotten_Garden.mp3'),V(3,'Page08_04_VOICE_Narrator_Q3_Spot_3_Problems.mp3')],
 spot:{items:[{id:'rubbish',label:'🗑️ A rubbish bag'},{id:'wilt',label:'🥀 A wilting flower'},{id:'litter',label:'🧴 Plastic litter'}],
  findSfx:S(3,'Page08_02_SFX_Spot_Problem_Clue_Found.mp3'),
  doneSfx:[UI('UI_10_SFX_Activity_Complete_Fanfare.mp3')],
  doneLines:[V(3,'Page08_05_VOICE_Narrator_Q3_Complete_Nature_Care.mp3')],value:'nature',poses:{PIP:'SMILE'}}},
{n:9,chapter:3,kind:'question',title:'The Mysterious Feather',
 question:'Leo found a glowing purple feather! Who might have left it?',
 img:IMG(9),sprites:[{c:'LEO',p:'NOTICE',x:30,y:56,w:16},{c:'MIA',p:'NORMAL',x:45,y:66,w:14},{c:'PIP',p:'SMILE',x:62,y:74,w:13}],
 intro:[V(3,'Page09_02_VOICE_Narrator_Purple_Feather.mp3'),V(3,'Page09_03_VOICE_Pip_Forest_Guardian_Energy.mp3'),V(3,'Page09_04_VOICE_Narrator_Q4_Guess_Mystery.mp3')],
 options:[
  {letter:'A',label:'A forest guardian',correct:true,value:'thinking',lines:[V(3,'Page09_05_VOICE_Narrator_Q4_Correct_Guardian.mp3')]},
  {letter:'B',label:'The village mayor',wrong:true,lines:[V(3,'Page09_04_VOICE_Narrator_Q4_Guess_Mystery.mp3')]},
  {letter:'C',label:'A talking fish',wrong:true,lines:[V(3,'Page09_04_VOICE_Narrator_Q4_Guess_Mystery.mp3')]}]},
{n:10,chapter:4,kind:'branch',title:'Choose Your Path',
 question:'The paths split at a crossroads. Which path should the children take?',
 /* mirrors the storyline: crossroads, two paths */
 img:IMG(10),sprites:[{c:'MIA',p:'NORMAL',x:38,y:66,w:14},{c:'LEO',p:'NORMAL',x:50,y:68,w:14},{c:'PIP',p:'SMILE',x:62,y:76,w:12}],
 intro:[V(4,'Page10_03_VOICE_Narrator_Crossroads.mp3'),V(4,'Page10_04_VOICE_Narrator_Q5_Choose_Path.mp3')],
 sfx:[S(4,'Page10_02_SFX_Crossroads_Fork_Shimmer.mp3')],
 options:[
  {letter:'A',label:'Path A - follow the glowing lights into a cave',branch:true,value:'explorer',lines:[V(4,'Page10_05_VOICE_Narrator_PathA_Glowing_Cave.mp3')]},
  {letter:'B',label:'Path B - follow the footprints to a hidden garden',branch:true,value:'explorer',lines:[V(4,'Page10_06_VOICE_Narrator_PathB_Hidden_Garden.mp3')]}]},
{n:11,chapter:4,kind:'puzzle',title:'The Colour Puzzle',
 question:'A magical puzzle! Arrange the crystals in the correct sequence: Red, Blue, Red, Blue... what colour comes next? Solving it will open a secret passage!',
 /* mirrors the storyline: magical puzzle, sequence, secret passage, forest message */
 img:IMG(11),sprites:[{c:'MIA',p:'TALK',x:38,y:64,w:14},{c:'LEO',p:'TALK',x:50,y:66,w:14},{c:'PIP',p:'SMILE',x:62,y:74,w:12}],
 intro:[V(4,'Page11_03_VOICE_Narrator_Colour_Puzzle_Intro.mp3'),V(4,'Page11_04_VOICE_Narrator_Q6_Colour_Sequence.mp3')],
 puzzle:{seq:['red','blue','red','blue'],answer:'red',tapSfx:S(4,'Page11_01_SFX_Crystal_Tile_Tap.mp3'),
  winSfx:[S(4,'Page11_02_SFX_Secret_Passage_Open.mp3'),UI('UI_10_SFX_Activity_Complete_Fanfare.mp3')],
  winLines:[V(4,'Page11_05_VOICE_Narrator_Q6_Correct_Door_Opens.mp3')],value:'perseverance'},
 palette:['red','yellow','green']},
{n:12,chapter:5,kind:'story',title:'The Big Discovery',
 text:'Behind the secret door, the children discovered Lumi holding the Rainbow Crystal. Mia bravely confronted her and asked why she had taken it. Lumi became very, very frightened.',
 img:IMG(12),sprites:[{c:'LEO',p:'NOTICE',x:19,y:64,w:15},{c:'MIA',p:'TALK',x:33,y:64,w:15},{c:'LUMI',p:'NORMAL',x:86,y:60,w:15}],
 sfx:[S(5,'Page12_02_SFX_Crystal_Glow_Startled_Flutter.mp3')],
 lines:[V(5,'Page12_03_VOICE_Narrator_Discovering_Lumi.mp3'),V(5,'Page12_04_VOICE_Mia_Confronts_Lumi.mp3'),V(5,'Page12_05_VOICE_Narrator_Lumi_Frightened.mp3')]},
{n:13,chapter:5,kind:'question',title:"Lumi's Story",
 question:'Lumi explains why she took the crystal: the villagers neglected the forest, nobody appreciated the trees, flowers and animals, and she felt lonely and forgotten. What should the children do?',
 img:IMG(13),sprites:[{c:'LEO',p:'NORMAL',x:19,y:64,w:15},{c:'MIA',p:'NOTICE',x:33,y:62,w:15},{c:'LUMI',p:'TALK',x:86,y:60,w:15}],
 intro:[V(5,'Page13_01_VOICE_Lumi_Lonely_Story.mp3'),V(5,'Page13_02_VOICE_Narrator_Q7_Understanding_Others.mp3')],
 options:[
  {letter:'A',label:'Listen to Lumi and understand her feelings',correct:true,value:'empathy',
   lines:[V(5,'Page13_03_VOICE_Narrator_Q7_Correct_Empathy.mp3')],poses:{LUMI:'NORMAL',MIA:'SMILE'}},
  {letter:'B',label:'Blame her right away',wrong:true,poses:{LUMI:'TALK',MIA:'SAD'}},
  {letter:'C',label:'Leave without listening',wrong:true,poses:{LUMI:'TALK',MIA:'SAD'}}]},
{n:14,chapter:5,kind:'story',title:'A Promise to Change',
 text:'The children proposed a solution and promised to organise a forest-cleaning day. Lumi realised that taking the crystal was wrong, and agreed to return it. Everyone promised to care for the forest.',
 img:IMG(14),sprites:[{c:'LEO',p:'SMILE',x:19,y:64,w:15},{c:'MIA',p:'SUGGEST',x:33,y:64,w:15},{c:'LUMI',p:'RETURN',x:86,y:58,w:15}],
 sfx:[S(5,'Page14_01_SFX_Promise_Warm_Chime.mp3')],
 lines:[V(5,'Page14_02_VOICE_Narrator_Propose_Solution.mp3'),V(5,'Page14_03_VOICE_Mia_Promise_Clean_Forest.mp3'),V(5,'Page14_04_VOICE_Lumi_Agrees_To_Return.mp3')]},
{n:15,chapter:6,kind:'story',title:'Colours Return',
 text:'Lumi returned the Rainbow Crystal, and it restored the colours. Villagers and forest creatures worked together - they cleaned the forest and planted new flowers. Lumi became part of the community.',
 img:IMG(15),sprites:[{c:'LEO',p:'SMILE',x:19,y:64,w:15},{c:'MIA',p:'SMILE',x:33,y:64,w:15},{c:'LUMI',p:'RETURN',x:86,y:60,w:15}],
 sfx:[S(6,'Page15_02_SFX_Rainbow_Crystal_Restore.mp3')],
 lines:[V(6,'Page15_03_VOICE_Narrator_Colours_Return.mp3')]},
{n:16,chapter:6,kind:'question',title:'A Colourful Tomorrow',
 question:'Everyone celebrates together! Mia: "Now we know that every little act of kindness makes a difference!" What is the most important lesson you learned from this story?',
 img:IMG(16),sprites:[{c:'OWL',p:'NORMAL',x:16,y:66,w:13},{c:'LUMI',p:'NORMAL',x:30,y:80,w:14},{c:'MIA',p:'TALK',x:45,y:64,w:14},{c:'PIP',p:'SMILE',x:55,y:82,w:12},{c:'LEO',p:'SMILE',x:62,y:64,w:14},{c:'MAYOR',p:'NORMAL',x:80,y:60,w:16}],
 intro:[V(6,'Page16_02_VOICE_Narrator_Everyone_Celebrates.mp3'),V(6,'Page16_03_VOICE_Mia_Final_Line.mp3'),V(6,'Page16_05_VOICE_Narrator_Q8_Moral_Reflection.mp3')],
 options:[
  {letter:'A',label:'Always help others',wrong:true},
  {letter:'B',label:'Work together',wrong:true},
  {letter:'C',label:'Appreciate and protect nature',wrong:true},
  {letter:'D',label:'All of the above!',correct:true,value:'goodheart',
   sfx:[S(6,'Page16_01_SFX_Celebration_Poppers_Fanfare.mp3'),UI('UI_10_SFX_Activity_Complete_Fanfare.mp3')],
   lines:[V(6,'Page16_06_VOICE_Narrator_Q8_Finale_Congrats.mp3')]}]}
];
/* narrator moral voices - played only on the pink "What did we learn?" screens, never on story pages */
const MORAL_LINES = {
 1:[V(1,'Page02_06_VOICE_Narrator_Moral_Appreciate_Beauty.mp3'),V(1,'Page03_06_VOICE_Narrator_Moral_Responsibility.mp3')],
 2:[V(2,'Page04_04_VOICE_Narrator_Moral_Courage.mp3')],
 3:[V(3,'Page07_05_VOICE_Narrator_Moral_Listen_Carefully.mp3')],
 4:[V(4,'Page14_06_VOICE_Narrator_What_Did_We_Learn.mp3')],
 5:[V(5,'Page14_05_VOICE_Narrator_Moral_Forgiveness.mp3')],
 6:[V(6,'Page15_04_VOICE_Narrator_Moral_Unity.mp3'),V(6,'Page16_04_VOICE_Narrator_Final_Moral_Message.mp3')]
};
const PAGE = n => PAGES.find(p => p.n === n);

