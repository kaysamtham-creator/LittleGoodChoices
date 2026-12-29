/* Moving characters. Each page is drawn as a clean background with the
   characters on top, so they can walk, hop, talk and change faces.

   x, y = left / top of the character in % of the picture, s = size in %.
   from  = where the character starts before walking to x, y.
   cues  = what happens, and when:
     at:800         800 ms after the page opens
     at:[14,.8]     when 80% of voice line 14 has been read
     at:'right'     after the right answer        at:'wrong'  after a wrong one
     at:'if:B'      after the wrong choice B: shows what would happen, then rewinds
     path:'A'       only if the reader took path A (cave) or B (garden)
     after:500      wait a bit longer
   Speech balloons stay hidden until everyone has walked in, or until a cue
   with balloons:1.
   A cue can change the pose, walk to a place, do one action, show or hide.  */
const SPRITES='assets/img/SPRITES/', BGS='assets/img/BACKGROUND/';
const KIDS=['mia','leo'], TRIO=['mia','leo','pip'];
const SCENES={
  1:{bg:'bg1_village',hover:true,cast:[
      {id:'mia',pose:'SMILE',x:14.95,y:12.6,s:58.2,label:'Mia',from:{x:-50},ms:1700},
      {id:'leo',pose:'SMILE',x:55.7,y:10.6,s:52.8,label:'Leo',from:{x:105},ms:1700},
      {id:'pip',pose:'SMILE',x:46.5,y:45.2,s:31.2,label:'Pip',hidden:true}],
    cues:[{at:1500,who:'pip',show:'pop'},
      {at:[4,.34],who:'mia',act:'hop'},{at:[4,.38],who:'leo',act:'hop'},{at:[4,.45],who:'pip',act:'hop'},
      {at:[4,.93],who:TRIO,act:'hop'}]},
  2:{bg:'bg2_stream',cast:[
      {id:'colour',back:'bg1_village'},
      {id:'leo',pose:'SMILE',flip:1,x:10.5,y:18.5,s:45.2,from:{x:-42},ms:1700},
      {id:'mia',pose:'SMILE',x:-8.7,y:16.1,s:53,from:{x:-62},ms:1700}],
    cues:[{at:1500,who:'colour',hide:'slow'},{at:3200,who:KIDS,pose:'SAD',act:'startle'},
      {at:[6,0],who:'mia',act:'hop'},{at:[7,0],who:'leo',act:'hop'}]},
  3:{bg:'bg2_stream',cast:[
      {id:'mayor',pose:'NORMAL',x:41.7,y:29.9,s:46},
      {id:'leo',pose:'SAD',flip:1,x:15.8,y:33.8,s:42.3,from:{x:-36},ms:1500,run:1},
      {id:'mia',pose:'SAD',x:-2.1,y:31.6,s:47.7,from:{x:-58},ms:1500,run:1}],
    cues:[{at:[9,.45],who:'mayor',act:'no'},{at:[9,.85],who:'mayor',act:'no'},
      {at:[11,0],who:'mia',pose:'SMILE',act:'hop'},
      {at:[12,0],who:'leo',pose:'NOTICE',act:'startle'},{at:[12,.4],who:'leo',act:'bend'}]},
  4:{bg:'bg3_forest',cast:[
      {id:'leo',pose:'SAD',x:51.8,y:53.5,s:28,from:{x:48.5,y:19,s:9},ms:4500},
      {id:'mia',pose:'SAD',x:61.3,y:47.3,s:33.3,from:{x:51.5,y:18,s:10},ms:4500},
      {id:'glow',box:'glow',x:78.6,y:63.5,s:22,hidden:true},
      {id:'pip',pose:'SMILE',x:76.4,y:61.9,s:25.8,hidden:true}],
    cues:[{at:[14,.42],who:KIDS,act:'shiver'},{at:[14,.6],who:KIDS,act:'shiver'},
      {at:[14,.8],who:['pip','glow'],show:'pop'},
      {at:[14,.82],who:KIDS,act:'startle'},
      {at:[14,.9],balloons:1},
      {at:[14,.86],who:KIDS,pose:'SMILE',act:'hop'},
      {at:[101,0],who:TRIO,act:'hop'}]},
  5:{bg:'bg3_forest',cast:[
      {id:'pip',pose:'SAD',x:38.4,y:46,s:20.7,loop:'flail'},
      {id:'splash',box:'splash',x:41,y:51.5,s:16},
      {id:'mia',pose:'NORMAL',flip:1,x:69.5,y:56.5,s:28.5,from:{x:104},ms:2200},
      {id:'leo',pose:'NORMAL',x:79.5,y:61.5,s:25.7,from:{x:115},ms:2200}],
    cues:[{at:[16,.72],who:'mia',pose:'NOTICE',act:'startle'},
      {at:'right',who:'mia',pose:'SMILE',to:{x:60,y:54},ms:900,run:1},
      {at:'right',who:'leo',pose:'SMILE',to:{x:74,y:59},ms:1000,run:1},
      {at:'right',after:800,who:'splash',hide:1},
      {at:'right',after:800,who:'pip',pose:'SMILE',loop:'',to:{x:54.3,y:48.5},ms:800,act:'hop'},
      {at:'right',after:1800,who:TRIO,act:'hop'},
      {at:'if:B',who:'mia',to:{x:106,y:56.5},ms:3200},{at:'if:B',who:'leo',to:{x:116,y:61.5},ms:3200},
      {at:'if:B',who:'pip',to:{x:41.5,y:62},ms:4500},{at:'if:B',who:'splash',to:{x:44,y:67.5},ms:4500},
      {at:'if:C',who:KIDS,pose:'SMILE',loop:'dance'},{at:'if:C',after:900,who:'pip',act:'shiver'},{at:'if:C',after:2300,who:'pip',act:'shiver'},
      {at:'if:C',after:900,who:'pip',to:{x:38.4,y:50},ms:2500}]},
  6:{bg:'bg3_forest',cast:[
      {id:'bridge',img:'BRIDGE',svg:1,x:41.7,y:60.5,s:15.8,hidden:true},
      {id:'mia',pose:'NORMAL',x:50.15,y:39.2,s:25.3,from:{x:75,y:56},ms:2400},
      {id:'leo',pose:'NORMAL',x:70.6,y:37.6,s:25.7,from:{x:104,y:52},ms:2400},
      {id:'pip',pose:'SMILE',x:62.7,y:47,s:20.7,from:{x:90,y:60},ms:2400}],
    cues:[{at:[21,.5],who:TRIO,act:'startle'},{at:[21,.55],who:'pip',pose:'SAD'},
      {at:[21,.8],who:'mia',pose:'SUGGEST',act:'hop'},
      {at:[22,0],who:KIDS,pose:'SMILE'},{at:[22,0],who:'mia',act:'hop'},
      {at:[23,.45],who:'bridge',show:'pop'},{at:[23,.45],who:'leo',act:'hop'},
      {at:[24,0],who:'pip',pose:'SMILE',to:{x:51,y:49},ms:1000},
      {at:[24,.7],who:'pip',to:{x:62.7,y:47},ms:900},
      {at:[26,0],who:TRIO,act:'hop'},{at:[26,.5],who:TRIO,act:'hop'},
      {at:'if:B',who:'mia',pose:'SAD',to:{x:40,y:41},ms:1300},{at:'if:B',after:1500,who:'mia',act:'shiver'},
      {at:'if:B',after:2800,who:'mia',act:'shiver'},{at:'if:B',after:4100,who:'mia',act:'bend'},
      {at:'if:C',who:TRIO,pose:'SAD'},{at:'if:C',after:500,who:'mia',to:{x:104,y:52},ms:4200},
      {at:'if:C',after:500,who:'leo',to:{x:118,y:50},ms:4200},{at:'if:C',after:500,who:'pip',to:{x:110,y:60},ms:4200}]},
  7:{bg:'bg3_forest',cast:[
      {id:'bridge',img:'BRIDGE',svg:1,x:41.7,y:60.5,s:15.8},
      {id:'pip',pose:'SMILE',x:54.5,y:47,s:18.5,from:{x:44,y:66},ms:2000},
      {id:'mia',pose:'NORMAL',x:61.3,y:58,s:25.7,from:{x:46,y:72},ms:2200},
      {id:'leo',pose:'NORMAL',x:83.3,y:54.7,s:23.2,from:{x:104},ms:2200},
      {id:'owl',pose:'NORMAL',x:73.2,y:69.6,s:18.7,from:{x:67,y:7,s:14},wait:1}],
    cues:[{at:[27,.35],who:'owl',home:1,ms:2000,fly:1},
      {at:[27,.35],after:1900,balloons:1},
      {at:[27,.5],who:TRIO,act:'startle'},
      {at:[28,.62],who:'owl',pose:'FIGURE'},{at:[28,.7],who:KIDS,act:'nod'}]},
  8:{bg:'bg3_forest',cast:[
      {id:'bridge',img:'BRIDGE',svg:1,x:41.7,y:60.5,s:15.8},
      {id:'mia',pose:'NORMAL',x:67.35,y:40.6,s:24.5,from:{x:100,y:58},ms:2400},
      {id:'leo',pose:'NORMAL',flip:1,x:58.2,y:48,s:22.5,from:{x:92,y:66},ms:2400},
      {id:'pip',pose:'SMILE',x:76,y:59.65,s:18.7,from:{x:108,y:72},ms:2400}],
    cues:[{at:[30,.35],who:KIDS,pose:'SAD'},{at:[30,.35],who:'pip',pose:'SAD'},
      {at:[30,.8],who:KIDS,act:'no'},{at:[31,0],who:'mia',pose:'NOTICE'},{at:[31,0],who:'leo',pose:'NORMAL'},
      {at:'right',who:TRIO,pose:'SMILE',act:'hop'},{at:[102,0],who:TRIO,act:'hop'}]},
  9:{bg:'bg3_forest',cast:[
      {id:'mayor',pose:'NORMAL',x:14,y:48,s:30,hidden:true},{id:'fish',img:'FISH',svg:1,square:1,x:42.5,y:66,s:12,hidden:true},
      {id:'bridge',img:'BRIDGE',svg:1,x:41.7,y:60.5,s:15.8},
      {id:'feather',img:'FEATHER',x:79,y:50.5,s:8,turn:40,loop:'pulse'},
      {id:'leo',pose:'NORMAL',flip:1,x:60.9,y:38.4,s:24.5,from:{x:54,y:44},ms:1500},
      {id:'mia',pose:'NORMAL',x:54.8,y:50.1,s:24.3,from:{x:44,y:58},ms:1800},
      {id:'pip',pose:'SMILE',x:71.3,y:56.8,s:18.5,from:{x:60,y:68},ms:1800}],
    cues:[{at:[33,.1],who:'leo',pose:'NOTICE',act:'startle'},
      {at:[33,.38],who:'leo',pose:'NORMAL',to:{x:64.5,y:38.4},ms:800},
      {at:[33,.6],who:'leo',act:'bend'},
      {at:[33,.8],who:'feather',to:{x:72.5,y:48},ms:900},{at:[33,.8],who:'leo',pose:'SMILE',to:{x:59,y:38.4},ms:900},
      {at:[34,0],who:'pip',act:'hop'},{at:'right',who:TRIO,pose:'SMILE',act:'hop'},
      {at:'if:B',who:'mayor',show:'pop'},{at:'if:B',after:900,who:'mayor',act:'no'},{at:'if:B',after:2300,who:'mayor',act:'no'},
      {at:'if:C',who:'fish',show:'pop'},{at:'if:C',after:800,who:'fish',act:'hop'},{at:'if:C',after:1700,who:'fish',act:'hop'},{at:'if:C',after:2600,who:'fish',act:'hop'}]},
  10:{bg:'bg4_crossroads',cast:[
      {id:'leo',pose:'NORMAL',flip:1,x:22.7,y:45.65,s:39.5,from:{x:16,y:102},ms:2000},
      {id:'mia',pose:'NORMAL',flip:1,x:35,y:44.2,s:43.8,from:{x:40,y:102},ms:2000},
      {id:'pip',pose:'SMILE',x:52.5,y:62,s:24,from:{x:58,y:102},ms:2100}],
    cues:[{at:[38,.3],who:'leo',act:'nod'},{at:[38,.6],who:'mia',act:'nod'},
      {at:'right',who:KIDS,pose:'SMILE',act:'hop'},{at:[103,0],who:TRIO,act:'hop'},
      {at:[103,.75],path:'A',who:'pip',to:{x:33,y:40,s:12},ms:2600},{at:[103,.75],path:'B',who:'pip',to:{x:87,y:48,s:12},ms:2600},
      {at:[103,.75],path:'A',who:'leo',to:{x:12,y:30,s:19},ms:2600},
      {at:[103,.75],path:'A',who:'mia',to:{x:22,y:28,s:21},ms:2600},
      {at:[103,.75],path:'B',who:'leo',to:{x:67,y:38,s:19},ms:2600},
      {at:[103,.75],path:'B',who:'mia',to:{x:76,y:37,s:21},ms:2600}]},
  11:{bg:'bg4_crossroads',cast:[
      {id:'pip',pose:'SMILE',x:39.7,y:47,s:20,from:{x:39.7,y:101},ms:1900},
      {id:'gift',path:'A',img:'BLUE_CRYSTAL',x:3,y:63,s:8,loop:'pulse'},{id:'gift',path:'B',img:'FLOWER_OPEN',svg:1,square:1,x:3,y:63,s:8,loop:'pulse'},
      {id:'c1',img:'RED_CRYSTAL',x:31,y:68.7,s:10.3,hidden:true},
      {id:'c2',img:'BLUE_CRYSTAL',x:40.1,y:68.4,s:10.7,hidden:true},
      {id:'c3',img:'RED_CRYSTAL',x:49.7,y:68.7,s:10.3,hidden:true},
      {id:'c4',img:'BLUE_CRYSTAL',x:57.6,y:68.4,s:10.7,hidden:true},
      {id:'c5',img:'RED_CRYSTAL',x:66.3,y:68.7,s:10.3,hidden:true,loop:'pulse'},
      {id:'leo',pose:'NORMAL',flip:1,x:-1.9,y:34.8,s:45.5,from:{x:-40},ms:1900},
      {id:'mia',pose:'NORMAL',flip:1,x:61.9,y:36.9,s:46.5,from:{x:103},ms:1900}],
    cues:[{at:900,who:'c1',show:'pop'},{at:1200,who:'c2',show:'pop'},{at:1500,who:'c3',show:'pop'},{at:1800,who:'c4',show:'pop'},
      {at:[41,.75],who:KIDS,act:'nod'},
      {at:'right',who:'c5',show:'pop'},{at:'right',who:KIDS,pose:'SMILE',act:'hop'},{at:[104,0],who:TRIO,act:'hop'}]},
  12:{bg:'bg4_crossroads',cast:[
      {id:'lumi',pose:'NORMAL',x:48.1,y:49.6,s:41},
      {id:'crystal',img:'RAINBOW_CRYSTAL',x:74.3,y:72.2,s:11.7,loop:'pulse'},
      {id:'leo',pose:'NORMAL',flip:1,x:-6.6,y:31.7,s:52,from:{x:-48},ms:2300},
      {id:'mia',pose:'NORMAL',x:16.55,y:28.55,s:56.3,from:{x:-50},ms:2300},
      {id:'pip',pose:'SMILE',x:20.7,y:73,s:20,from:{x:-24},ms:2300}],
    cues:[{at:[45,.4],who:'pip',act:'startle'},{at:[45,.35],who:'mia',pose:'NOTICE',act:'startle'},{at:[46,0],who:'mia',act:'hop'},
      {at:[47,0],who:'lumi',act:'startle'},{at:[47,.05],who:'lumi',to:{x:51,y:49.6},ms:500},
      {at:[47,.3],who:'lumi',act:'shiver'},{at:[47,.55],who:'lumi',act:'shiver'},
      {at:[47,.75],who:'mia',pose:'NORMAL'}]},
  13:{bg:'bg4_crossroads',cast:[
      {id:'lumi',pose:'NORMAL',x:48.5,y:42.7,s:48.5},
      {id:'crystal',img:'RAINBOW_CRYSTAL',x:80.5,y:70.5,s:11.6,loop:'pulse'},
      {id:'leo',pose:'NORMAL',flip:1,x:-10.6,y:23.8,s:57.8},
      {id:'mia',pose:'NORMAL',x:12,y:19.6,s:65.3},
      {id:'pip',pose:'SMILE',x:18.5,y:72,s:21}],
    cues:[{at:[48,.3],who:TRIO,pose:'SAD'},{at:[48,.8],who:'lumi',act:'shiver'},
      {at:'right',who:'mia',pose:'SMILE',to:{x:14.5,y:19.6},ms:900},
      {at:'right',who:'leo',pose:'SMILE',to:{x:-8,y:23.8},ms:900},
      {at:'right',who:'pip',pose:'SMILE'},{at:[50,.4],who:TRIO,act:'nod'},{at:[50,.6],who:'lumi',act:'hop'},
      {at:'if:B',who:KIDS,pose:'TALK',act:'startle'},{at:'if:B',after:900,who:KIDS,act:'no'},{at:'if:B',after:600,who:'lumi',to:{x:55,y:42.7},ms:900},
      {at:'if:B',after:600,who:'crystal',to:{x:85,y:70.5},ms:900},{at:'if:B',after:1600,who:'lumi',act:'shiver'},{at:'if:B',after:3000,who:'lumi',act:'shiver'},
      {at:'if:C',who:'mia',to:{x:-58,y:19.6},ms:3200},{at:'if:C',who:'leo',to:{x:-80,y:23.8},ms:3200},{at:'if:C',who:'pip',to:{x:-40,y:72},ms:3200},
      {at:'if:C',after:3300,who:'lumi',act:'shiver'}]},
  14:{bg:'bg4_crossroads',cast:[
      {id:'lumi',pose:'NORMAL',x:45.8,y:33.6,s:54.4},
      {id:'crystal',img:'RAINBOW_CRYSTAL',x:81.8,y:71.8,s:9,loop:'pulse'},
      {id:'leo',pose:'NORMAL',flip:1,x:-12.6,y:16,s:59.7},
      {id:'mia',pose:'NORMAL',x:9.6,y:11.9,s:67.7},
      {id:'pip',pose:'SMILE',x:17,y:67,s:22},
      {id:'gift',path:'A',img:'BLUE_CRYSTAL',x:45,y:54,s:9,hidden:true,loop:'pulse'},{id:'gift',path:'B',img:'FLOWER_OPEN',svg:1,square:1,x:45,y:54,s:9,hidden:true,loop:'pulse'}],
    cues:[{at:[51,.2],who:TRIO,act:'nod'},{at:[51,.6],who:KIDS,pose:'SMILE',act:'hop'},
      {at:[53,0],who:'lumi',act:'hop'},{at:[53,.85],who:['mia','leo','lumi'],act:'hop'},
      {at:[217,0],who:'gift',show:'pop'},{at:[217,0],after:1200,who:'gift',to:{x:54.5,y:66},ms:1200},{at:[217,0],after:2500,who:['lumi','pip'],act:'hop'},
      {at:[218,0],who:'gift',show:'pop'},{at:[218,0],after:1200,who:'gift',to:{x:54.5,y:66},ms:1200},{at:[218,0],after:2500,who:['lumi','pip'],act:'hop'}]},
  15:{bg:'bg4_crossroads',cast:[
      {id:'colour',back:'bg5_rainbow',hidden:true},
      {id:'leo',pose:'NORMAL',flip:1,x:-5.2,y:25.9,s:53},
      {id:'mia',pose:'NORMAL',x:15.5,y:24,s:60.3},
      {id:'pip',pose:'SMILE',x:20,y:71,s:20},
      {id:'lumi',pose:'RETURN',x:52.5,y:42.8,s:48.8,from:{x:97},ms:2800},
      {id:'crystal',img:'RAINBOW_CRYSTAL',x:51.6,y:67.1,s:12,from:{x:96.1},ms:2800,loop:'pulse'}],
    cues:[{at:[56,.24],who:'colour',show:'slow'},{at:[56,.26],who:KIDS,pose:'SMILE',act:'hop'},{at:[56,.26],who:'pip',act:'hop'},
      {at:[56,.45],who:'lumi',act:'hop'},{at:[56,.92],who:['mia','leo','pip','lumi'],act:'hop'}]},
  16:{bg:'bg1_village',cast:[
      {id:'owl',pose:'NORMAL',x:5.6,y:47.4,s:34.7,from:{x:-10,y:-45},ms:2000,fly:1},
      {id:'mia',pose:'SMILE',x:23.1,y:32.3,s:46,from:{x:-45},ms:2200},
      {id:'leo',pose:'SMILE',x:41.9,y:31.1,s:44,from:{x:102},ms:2200},
      {id:'mayor',pose:'NORMAL',x:56.7,y:40.9,s:44.3,from:{x:112},ms:2300},
      {id:'lumi',pose:'NORMAL',x:19.2,y:62.5,s:35.2,from:{x:-38},ms:2500},
      {id:'pip',pose:'SMILE',x:38.6,y:63.3,s:31.3,from:{x:38.6,y:104},ms:1800},
      {id:'gift',path:'A',img:'BLUE_CRYSTAL',x:14,y:82,s:8,loop:'pulse'},{id:'gift',path:'B',img:'FLOWER_OPEN',svg:1,square:1,x:14,y:82,s:8,loop:'pulse'}],
    cues:[{at:[58,.75],who:['mia','leo','pip','lumi','owl','mayor'],act:'hop'},
      {at:'right',who:['mia','leo','pip','lumi','owl','mayor'],loop:'dance'}]},
  // The two places after page 10. found:0, 1, 2 = that crystal or flower was tapped.
  cave:{bg:'path_cave.svg',cast:[
      {id:'leo',pose:'NORMAL',x:10,y:43,s:36,from:{x:-34},ms:2200},
      {id:'mia',pose:'NORMAL',x:26,y:42,s:38,from:{x:-34},ms:2200},
      {id:'pip',pose:'SMILE',x:43,y:64,s:21,from:{x:-22},ms:2300},
      {id:'dark',back:'path_cave_dark.svg'},
      {id:'g0',img:'BLUE_CRYSTAL',x:5,y:30.5,s:10,loop:'dim'},{id:'g1',img:'RED_CRYSTAL',x:65,y:14.5,s:10,loop:'dim'},{id:'g2',img:'BLUE_CRYSTAL',x:84,y:44.5,s:10,loop:'dim'}],
    cues:[{at:[211,0],after:1500,who:KIDS,act:'shiver'},
      {at:'found:0',who:'g0',loop:'pulse',act:'hop'},{at:'found:1',who:'g1',loop:'pulse',act:'hop'},{at:'found:2',who:'g2',loop:'pulse',act:'hop'},
      {at:'right',who:'dark',hide:1},{at:'right',who:TRIO,pose:'SMILE',act:'hop'},
      {at:[213,0],after:4200,who:'leo',to:{x:51,y:52,s:15},ms:2600},{at:[213,0],after:4200,who:'mia',to:{x:58,y:52,s:16},ms:2600},{at:[213,0],after:4200,who:'pip',to:{x:62,y:61,s:9},ms:2600}]},
  garden:{bg:'path_garden.svg',cast:[
      {id:'door',back:'path_garden_open.svg',hidden:true},
      {id:'b0',img:'FLOWER_BUD',svg:1,square:1,x:60,y:60,s:12},{id:'g0',img:'FLOWER_OPEN',svg:1,square:1,x:60,y:60,s:12,hidden:true,loop:'pulse'},
      {id:'b1',img:'FLOWER_BUD',svg:1,square:1,x:74,y:75,s:12},{id:'g1',img:'FLOWER_OPEN',svg:1,square:1,x:74,y:75,s:12,hidden:true,loop:'pulse'},
      {id:'b2',img:'FLOWER_BUD',svg:1,square:1,x:87,y:63,s:12},{id:'g2',img:'FLOWER_OPEN',svg:1,square:1,x:87,y:63,s:12,hidden:true,loop:'pulse'},
      {id:'leo',pose:'NORMAL',x:10,y:43,s:36,from:{x:-34},ms:2200},
      {id:'mia',pose:'NORMAL',x:26,y:42,s:38,from:{x:-34},ms:2200},
      {id:'pip',pose:'SMILE',x:43,y:64,s:21,from:{x:-22},ms:2300}],
    cues:[{at:[214,0],after:2500,who:KIDS,act:'nod'},
      {at:'found:0',who:'b0',hide:1},{at:'found:0',who:'g0',show:'pop'},{at:'found:1',who:'b1',hide:1},{at:'found:1',who:'g1',show:'pop'},{at:'found:2',who:'b2',hide:1},{at:'found:2',who:'g2',show:'pop'},
      {at:'right',who:'door',show:1},{at:'right',who:TRIO,pose:'SMILE',act:'hop'},
      {at:[216,0],after:4200,who:'leo',to:{x:64,y:45,s:15},ms:2600},{at:[216,0],after:4200,who:'mia',to:{x:71,y:45,s:16},ms:2600},{at:[216,0],after:4200,who:'pip',to:{x:75,y:54,s:9},ms:2600}]}
};
// Page 1 is also the picture on the cover, already in place.
SCENES.cover={...SCENES[1],cues:[],cast:SCENES[1].cast.map(({from,hidden,...c})=>c)};

const Scene=(()=>{
  // Left, top, right, bottom of the drawing inside each square sprite.
  const BOX={mia:[.24,.21,.69,.78],leo:[.29,.2,.71,.83],pip:[.31,.22,.72,.72],
    mayor:[.28,.2,.71,.83],lumi:[.22,.27,.77,.67],owl:[.29,.24,.7,.68]};
  const HAS_TALK=['mia','leo','lumi'];
  let live=null;       // the scene now playing
  let queue=[];        // voice lines now queued
  const list=x=>Array.isArray(x)?x:[x];
  const el=(cls,parent)=>{const e=document.createElement('div');e.className=cls;parent?.append(e);return e;};
  const file=(a,pose)=>SPRITES+a.id.toUpperCase()+'-'+pose+'.webp';
  const bg=name=>BGS+name+(name.includes('.')?'':'.jpg');
  const ending=c=>typeof c.at==='string'&&(c.at==='wrong'||c.at.startsWith('if:'));
  const later=(scene,fn,ms)=>{scene.timers.push(setTimeout(fn,ms));};

  function place(a,at,ms) {
    a.at={...a.at,...at};
    a.el.style.transitionDuration=ms+'ms';
    Object.assign(a.el.style,{left:a.at.x+'%',top:a.at.y+'%',width:a.at.s+'%'});
  }
  function face(a) {
    if(!a.imgs) return;
    const now=a.mouth?'TALK':a.pose;
    Object.entries(a.imgs).forEach(([pose,img])=>img.classList.toggle('on',pose===now));
  }
  function act(a,name) {
    a.body.className='act';
    void a.body.offsetWidth;            // lets the same action play twice in a row
    a.body.className='act do-'+name;
  }
  function walk(scene,a,to,c) {
    const ms=c.ms||1500, step=a.step=(a.step||0)+1;
    a.legs.className='legs '+(c.fly?'fly':a.imgs?(c.run?'run':'walk'):'');
    place(a,to,ms);
    later(scene,()=>{if(a.step===step) a.legs.className='legs';},ms);
  }
  function apply(scene,c,still) {
    if(c.balloons) scene.box.classList.remove('arriving');
    if(!c.who) return;
    list(c.who).forEach(id=>{
      const a=scene.cast[id];
      if(!a) return;
      if(c.pose&&a.imgs?.[c.pose]) {a.pose=c.pose;face(a);}
      if(c.loop!==undefined) a.loop.className='loop '+(c.loop?'on-'+c.loop:'');
      if(c.show) {a.el.classList.remove('gone');if(!still&&c.show==='pop') act(a,'pop');}
      if(c.hide) a.el.classList.add('gone');
      const to=c.home?{x:a.x,y:a.y,s:a.s}:c.to;
      if(to) {if(still) place(a,to,0);else walk(scene,a,to,c);}
      if(c.act&&!still) act(a,c.act);
    });
    if(!still&&c.to&&c.path) document.querySelectorAll('.balloon.group').forEach(b=>{
      b.classList.add('left');b.tail?.classList.add('left');}); // they walked away from their balloon
  }
  function fire(scene,test) {
    scene.cues=scene.cues.filter(c=>{
      if(!test(c)) return true;
      if(c.path&&c.path!==scene.path) return false;
      if(c.after) later(scene,()=>apply(scene,c),c.after); else apply(scene,c);
      return false;
    });
  }
  const lineOf=c=>Array.isArray(c.at)?c.at[0]:null;

  function stop() {
    if(!live) return;
    clearInterval(live.clock); live.timers.forEach(clearTimeout);
    live.stage.remove(); live.box.classList.remove('arriving','whatif'); live=null;
  }
  // Draws a page into the box around img. still = show only how the page ends.
  // settled = everyone has already walked in and the question is being asked.
  function show(img,key,still=false,settled=false) {
    stop();
    const def=SCENES[key], box=img.parentElement;
    if(!def||!box) return;
    img.src=bg(def.bg);
    const stage=el('stage'+(def.hover?' can-hover':''));
    const scene=live={img,key,stage,box,cast:{},cues:[...def.cues],timers:[],path:null,talkers:[]};
    def.cast.forEach(c=>{
      if(c.path&&c.path!==App.path) return;
      if(c.back) { // a second background that fades in or out
        const e=el('backdrop'+(c.hidden?' gone':''),stage), pic=document.createElement('img');
        pic.src=bg(c.back); pic.alt=''; e.append(pic);
        scene.cast[c.id]={...c,el:e};
        return;
      }
      const a=scene.cast[c.id]={...c};
      a.el=el('actor'+(c.hidden?' gone':''),stage);
      const turn=el('turn',a.el);
      if(c.flip) turn.style.transform='scaleX(-1)';
      if(c.turn) turn.style.transform='rotate('+c.turn+'deg)';
      a.body=el('act',turn); a.legs=el('legs',a.body); a.loop=el('loop'+(c.loop?' on-'+c.loop:''),a.legs);
      a.body.addEventListener('animationend',e=>{if(e.target===a.body) a.body.className='act';});
      const add=src=>{const i=document.createElement('img');i.src=src;i.alt='';i.decoding='sync';i.draggable=false;a.loop.append(i);return i;};
      if(c.box) {el(c.box,a.loop).append(...[1,2,3,4].map(()=>document.createElement('i')));}
      else if(c.img) {add(SPRITES+c.img+(c.svg?'.svg':'.webp')).classList.add('on');if(c.svg&&!c.square) a.el.classList.add('flat');}
      else {
        const poses=new Set([c.pose]);
        def.cues.forEach(q=>{if(q.pose&&list(q.who).includes(c.id)) poses.add(q.pose);});
        if(HAS_TALK.includes(c.id)) poses.add('TALK');
        a.imgs={}; poses.forEach(p=>{a.imgs[p]=add(file(c,p));});
        const [l,t,r,b]=BOX[c.id];
        turn.style.transformOrigin='50% 50%';
        [a.body,a.legs,a.loop].forEach(e=>e.style.transformOrigin=(l+r)*50+'% '+b*100+'%');
        if(!c.loop) a.loop.classList.add('on-breathe');
        a.loop.style.animationDelay=-Math.random()*3+'s';
        if(c.label) {
          const n=el('name-tag',a.el); n.textContent=c.label;
          Object.assign(n.style,{left:(l+r)*50+'%',top:(b*100+1)+'%'});
        }
        if(def.hover) {
          const hit=el('hit',a.el);
          Object.assign(hit.style,{left:l*100+'%',top:t*100+'%',width:(r-l)*100+'%',height:(b-t)*100+'%'});
          hit.addEventListener('pointerenter',()=>{
            if(!a.body.classList.contains('do-cute')) act(a,'cute');
          });
        }
        face(a);
      }
      const home={x:c.x,y:c.y,s:c.s};
      place(a,still||settled||!c.from?home:{...home,...c.from},0);
    });
    box.append(stage);
    if(still) {
      scene.cues.forEach(c=>{if(!ending(c)&&!c.path) apply(scene,c,true);});
      scene.cues=[];
      return;
    }
    if(settled) {
      const p=PAGE(key), asked=[...p.story,p.quiz.q];
      scene.cues=scene.cues.filter(c=>{
        if(typeof c.at!=='number'&&!asked.includes(lineOf(c))) return true;
        apply(scene,c,true);
        return false;
      });
    }
    void stage.offsetWidth;            // start every walk from its first position
    Object.values(scene.cast).forEach(a=>{
      if(a.from&&!a.wait&&!settled) walk(scene,a,{x:a.x,y:a.y,s:a.s},a);
    });
    const walkers=settled?[]:def.cast.filter(c=>c.from&&!c.wait);
    if(walkers.length) {
      box.classList.add('arriving');
      if(!def.cues.some(c=>c.balloons)) later(scene,()=>box.classList.remove('arriving'),Math.max(...walkers.map(c=>c.ms||1500)));
    }
    const start=Date.now(); let tick=0;
    scene.clock=setInterval(()=>{
      const ms=Date.now()-start;
      fire(scene,c=>typeof c.at==='number'&&ms>=c.at);
      if(scene.what&&ms>7000&&!Sound.hasLines()) { // seen what happens: back to the question
        show(img,key,false,true); live.stage.classList.add('rewind');
        return;
      }
      const now=Sound.progress?.();
      if(now) fire(scene,c=>lineOf(c)===now.id&&now.t>=c.at[1]);
      // mouths open and close while a voice is playing
      const open=!!now?.playing&&(tick++%4)<2;
      scene.talkers.forEach(a=>{a.mouth=open&&!!a.imgs?.TALK;face(a);});
    },90);
    preload(typeof key==='number'?key+1:1);
  }
  function preload(n) {
    const def=SCENES[n]; if(!def||typeof Image==='undefined') return;
    const files=new Set([bg(def.bg)]);
    def.cast.forEach(c=>{
      if(c.back) files.add(bg(c.back));
      else if(c.img) files.add(SPRITES+c.img+(c.svg?'.svg':'.webp'));
      else if(c.pose) {
        files.add(file(c,c.pose));
        def.cues.forEach(q=>{if(q.pose&&list(q.who).includes(c.id)) files.add(file(c,q.pose));});
      }
    });
    files.forEach(f=>{new Image().src=f;});
  }
  // Follows the voice: who is talking, and which moments of the story have passed.
  function voice(event) {
    const before=queue;
    if(event.queue) queue=event.queue;
    if(event.end) queue=[];
    if(!live) return;
    const scene=live;
    scene.talkers.forEach(a=>{a.mouth=false;face(a);a.el.classList.remove('talking');});
    scene.talkers=[];
    if(event.end) fire(scene,c=>before.includes(lineOf(c)));  // skipped or finished: catch up
    if(event.id) {
      const passed=queue.slice(0,queue.indexOf(event.id));
      fire(scene,c=>passed.includes(lineOf(c)));
      LINE(event.id).speaker.toLowerCase().split(/, | & /).forEach(name=>{
        const a=scene.cast[name.replace('wise ','')];
        if(a) {a.el.classList.add('talking');scene.talkers.push(a);}
      });
    }
  }
  // Acts out a wrong choice. The picture goes back to the question afterwards.
  function whatIf(letter) {
    if(!live) return;
    show(live.img,live.key,false,true);
    live.what=true; live.box.classList.add('whatif');
    el('what-tag',live.stage).textContent='What if...?';
    fire(live,c=>c.at==='if:'+letter);
  }
  function found(i) { if(live) fire(live,c=>c.at==='found:'+i); }
  function answer(right,branch=null) {
    if(!live) return;
    if(right&&live.what) show(live.img,live.key,false,true);
    const reading=queue; fire(live,c=>reading.includes(lineOf(c))); // answered early: catch up first
    if(!right) {['mia','leo'].forEach(id=>{const a=live.cast[id];if(a) act(a,'no');});return;}
    live.box.classList.remove('arriving');
    live.path=branch===null?null:'AB'[branch];
    fire(live,c=>c.at==='right');
    if(live.key!==5) Object.values(live.cast).forEach(a=>{if(a.imgs) act(a,'hop');});
  }
  return {show,stop,voice,answer,whatIf,found};
})();
