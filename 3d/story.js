// Story data and helpers shared with the flat map (../index.html): places, coastline, characters, scenes and dialogue.
// Coordinates are rough miles from Hobbiton, x east, y south; warp() widens the crowded corners.
const FILMS={
 auj:['An Unexpected Journey',2012,'hobbit'],dos:['The Desolation of Smaug',2013,'hobbit'],bfa:['The Battle of the Five Armies',2014,'hobbit'],
 fotr:['The Fellowship of the Ring',2001,'lotr'],ttt:['The Two Towers',2002,'lotr'],rotk:['The Return of the King',2003,'lotr']};
// The films crowd many places into a few corners, so those stretches are drawn wider: [from, to, times]. Everything on the map goes through warp(), so rivers, forests and routes stay in step
const WX=[[395,525,2],[590,750,1.7],[690,748,1.6]],WY=[[-195,-105,1.8],[-75,-10,2],[385,500,1.8],[545,595,2]];
const widen=(v,L)=>L.reduce((t,[a,b,f])=>t+(f-1)*(Math.max(a,Math.min(b,v))-Math.max(a,Math.min(b,0))),v);
const warp=a=>typeof a[0]==='number'?[widen(a[0],WX),widen(a[1],WY)]:a.map(warp);
// id: [name, x, y, rank (1 = always labelled first), description, filming location]
const P={
 havens:['Grey Havens',-190,22,1,'The Elven harbour where white ships leave for the Undying Lands.'],
 hobbiton:['Hobbiton',0,0,1,'A quiet Shire village of round doors and gardens. Bag End is home to Bilbo, and later Frodo.','Alexander farm, near Matamata. The rebuilt set is open to visitors.'],
 buckland:['Bucklebury Ferry',48,22,3,'The Brandywine crossing on the eastern edge of the Shire.','Keeling Farm, Manakau'],
 bree:['Bree',122,2,1,'A walled crossroads town of Men and Hobbits, known for the Prancing Pony inn.','Fort Dorset, Seatoun, Wellington'],
 weathertop:['Weathertop',215,-14,2,'Amon Sûl, a ruined watchtower on a lonely hill above the East Road.','Port Waikato'],
 trolls:['Trollshaws',330,2,3,'Wooded hills where Bert, Tom and William were turned to stone.','Denize Bluffs, Mangaotaki, near Piopio'],
 rivendell:['Rivendell',398,-14,1,'Elrond’s refuge, hidden in a deep valley under the Misty Mountains.','Kaitoke Regional Park, Upper Hutt'],
 highpass:['High Pass',438,-37,3,'The mountain road above Rivendell, where the stone giants fight in thunderstorms, smashing boulders over each other.'],
 goblin:['Goblin-town',452,-48,3,'A rickety warren inside the mountains, ruled by the Great Goblin. Gollum’s lake lies far below.'],
 pines:['Pine slopes',466,-40,3,'The eastern foot of the mountains, just outside Goblin-town. Azog’s Wargs chase the company up the last pines here, until the Eagles come.'],
 carrock:['Carrock',496,-72,3,'A great rock in the Anduin where the Eagles set down Thorin’s company.'],
 beorn:['Beorn’s house',520,-32,3,'The homestead of the skin-changer Beorn, at the edge of Mirkwood.','Paradise, near Glenorchy'],
 rhosgobel:['Rhosgobel',560,98,3,'Radagast’s crooked house, grown around a tree on the edge of Mirkwood.'],
 ravenhill:['Ravenhill',706,-181,3,'An old Dwarf watchtower on a frozen height, an arm of the Lonely Mountain above Dale, where Azog commands his army.'],
 fells:['High Fells',476,-135,4,'The mountain tombs of the Nazgûl, invented for the films. Its place on this map is a guess.'],
 gundabad:['Gundabad',430,-238,2,'A northern Orc fortress where a second army is waiting.'],
 elvenking:['Woodland Realm',678,-122,2,'Thranduil’s underground halls in the north of Mirkwood.','Pelorus River, Marlborough, for much of the barrel escape'],
 laketown:['Lake-town',752,-112,2,'Esgaroth, a town of Men on stilts, living in the shadow of the Mountain.','Lake Pukaki for the lake scenery'],
 dale:['Dale',738,-158,3,'A city of Men ruined by Smaug. It becomes the battleground of five armies.'],
 erebor:['Erebor',735,-190,1,'The Lonely Mountain: Thorin’s lost kingdom, and Smaug’s bed of gold.'],
 ironhills:['Iron Hills',930,-172,2,'The Dwarf realm of Dáin Ironfoot, Thorin’s cousin.'],
 dolguldur:['Dol Guldur',592,195,2,'A ruined fortress in southern Mirkwood where the Necromancer gathers strength.'],
 caradhras:['Caradhras',432,112,3,'The Redhorn, the high pass over the Misty Mountains.'],
 moria:['Moria',412,150,1,'Khazad-dûm, the great Dwarf city dug too deep.','Mount Owen, Kahurangi, for the scene outside the east gate'],
 lorien:['Lothlórien',496,178,1,'The golden wood of Galadriel and Celeborn.','Paradise, near Glenorchy'],
 amonhen:['Amon Hen',585,418,1,'The Hill of Seeing above the falls of Rauros, where the Fellowship breaks.','Closeburn and Mavora Lakes, near Queenstown'],
 emynmuil:['Emyn Muil',630,392,3,'A maze of razor-edged rock east of the Anduin.','Whakapapa, Mount Ruapehu'],
 marshes:['Dead Marshes',660,412,2,'An old battlefield drowned in bog. Do not follow the lights.','Kepler Mire, near Te Anau'],
 blackgate:['Black Gate',694,440,1,'The Morannon, the iron gate that closes the north-west of Mordor.','Rangipo Desert, beside Tongariro National Park'],
 henneth:['Henneth Annûn',690,520,3,'Faramir’s hideout behind a waterfall in Ithilien.','Twelve Mile Delta, near Queenstown, for the Ithilien camp'],
 fangorn:['Fangorn Forest',378,350,2,'An ancient, watchful wood, home of Treebeard and the Ents.','Snowdon Forest, near Te Anau, for the forest’s edge'],
 isengard:['Isengard',326,366,1,'Saruman’s ring of stone around the black tower of Orthanc.','Harcourt Park, Upper Hutt, for the gardens; the Dart valley near Glenorchy for the wide views'],
 helm:['Helm’s Deep',312,440,1,'The Hornburg, Rohan’s last refuge, set in a mountain gorge.','Dry Creek Quarry, Hutt Valley'],
 edoras:['Edoras',392,447,1,'The hilltop capital of Rohan, crowned by the Golden Hall of Meduseld.','Mount Sunday, Canterbury'],
 dunharrow:['Dunharrow',382,492,3,'Rohan’s mountain muster camp, at the door to the Paths of the Dead.','Putangirua Pinnacles, Wairarapa, for the Dimholt road'],
 pelargir:['Pelargir',638,694,2,'Gondor’s river port, where the Corsairs of Umbar bring their black ships.'],
 pelennor:['Pelennor Fields',634,632,3,'The farmland around Minas Tirith, where Rohan charged Sauron’s army and the Witch-king fell.','Near Twizel, Mackenzie Country'],
 minas:['Minas Tirith',648,586,1,'The White City, seven levels of stone against Mount Mindolluin. Capital of Gondor.','Dry Creek Quarry, Hutt Valley. The Pelennor Fields are near Twizel.'],
 osgiliath:['Osgiliath',699,574,3,'Gondor’s ruined old capital, split by the Anduin and fought over street by street.'],
 morgul:['Minas Morgul',720,590,3,'The corpse-lit city of the Witch-king.'],
 cirith:['Cirith Ungol',741,560,2,'The spider’s pass: secret stairs, Shelob’s tunnel, and an Orc watchtower.'],
 doom:['Mount Doom',800,548,1,'Orodruin, where the Ring was made, and the only place it can be unmade.','Mount Ngauruhoe and Mount Ruapehu'],
 baraddur:['Barad-dûr',850,520,1,'The Dark Tower, seat of Sauron, topped by the lidless Eye.']};
for(const k in P)[P[k][1],P[k][2]]=warp(P[k].slice(1,3));
// regions can be looked up too
const LANDS={'Lindon':'What is left of the old Elven lands by the sea, west of the Blue Mountains.','The Shire':'Green country of the Hobbits: farms, inns and round doors.','Eriador':'The wide, half-empty land between the Blue Mountains and the Misty Mountains.','Angmar':'The Witch-king’s old northern realm.','Misty Mountains':'The great range that divides the map from north to south, with Goblin-town and Moria inside it.','Mirkwood':'A vast dark forest of spiders. The Wood-elves live in its north, and Dol Guldur stands in its south.','Rhovanion':'The Wilderland, east of the mountains.','Sea of Rhûn':'An inland sea far in the east.','Rohan':'Grassland of the horse-lords, ruled by Théoden from Edoras.','Gondor':'The great kingdom of Men in the south. Its capital is Minas Tirith.','Mordor':'Sauron’s land, walled in by mountains, with Mount Doom and Barad-dûr.','Ithilien':'The woods between the Anduin and Mordor, watched by Faramir’s Rangers.','White Mountains':'The snowy range between Rohan and Gondor, where the beacons are lit.','Enedwaith':'Empty country between the Shire and Rohan.','Belegaer':'The Great Sea. The Undying Lands lie beyond it.','Bay of Belfalas':'The bay on Gondor’s southern coast.','Harad':'Hot southern lands. The Haradrim and their Mûmakil fight for Sauron.','Grey Mountains':'A bare northern range above Mirkwood.','Rhûn':'The east, home of the Easterlings.','Umbar':'The haven of the Corsairs and their black ships.','Blue Mountains':'The range in the far west, where Thorin’s people lived in exile.'};
const site=id=>P[id]||(q=>[q[0],q[1],q[2],9,LANDS[q[0]]])(REG[+id.slice(4)]),sites=()=>[...Object.entries(P),...REG.map((q,i)=>['land'+i,[q[0]]])];
const REG=[['Lindon',-275,-70,19],['The Shire',-30,55,20],['Eriador',170,95,30],['Angmar',310,-215,21],['Misty Mountains',455,40,19],['Mirkwood',632,30,24],['Rhovanion',800,60,28],['Sea of Rhûn',1000,208,18],['Rohan',455,415,28],['Gondor',500,625,30],['Mordor',890,620,32],['Ithilien',668,545,15],['White Mountains',215,585,18],['Enedwaith',170,400,22],['Belegaer',-160,470,32],['Bay of Belfalas',510,800,22],['Harad',800,860,30],['Grey Mountains',600,-265,18],['Rhûn',1090,60,28],['Umbar',650,935,20],['Blue Mountains',-235,-170,16]].map(([n,x,y,s])=>[n,...warp([x,y]),s]);
const PARTY={ // key: [name, colour]
 hobbit:{co:['Bilbo and Thorin’s company','#f0b13c'],ga:['Gandalf','#ffffff'],le:['Legolas and Tauriel','#4aa864'],az:['Azog the Defiler','#231c2b'],bl:['Bolg','#74408f'],gg:['Great Goblin','#6b4426'],go:['Gollum','#41566b'],sm:['Smaug','#e39a2c'],gl:['Galadriel','#709bb8'],ra:['Radagast','#8fa06a'],fi:['Kíli, Fíli, Óin and Bofur','#366581'],bi:['Bilbo','#f0b13c'],ba:['Bard','#799dab'],th:['Thranduil','#496756'],da:['Dáin','#8a99a9']},
 lotr:{fr:['Frodo and Sam','#226598'],ar:['Aragorn, Legolas and Gimli','#2f5d50'],ga:['Gandalf','#ffffff'],me:['Merry','#f2b632'],pi:['Pippin','#705399'],bo:['Boromir','#94303f'],lg:['Legolas and Gimli','#4aa864'],sa:['Sam','#d3b548'],ob:['Old Bilbo','#f0b13c'],nz:['The Witch-king','#6d3a4a'],uk:['The Uruk-hai','#7a5636'],cb:['Saruman’s crows','#6f7080'],lc:['Legolas','#4aa864'],gc:['Gimli','#a7bccb'],wt:['Wormtongue','#8d9c67'],ha:['Haldir','#c79a35'],aw:['Arwen','#a9bfe0'],fa:['Faramir','#93a5ad'],el:['Elrond','#8699bc']}};
// every character's own colour, for the ring round the face and the speech bubble; a group's path takes its leader's
const COL={crebain:'#6f7080',eowyn:'#d9c9a3',rosie:'#c8566a',elanor:'#e8c65a',oldbilbo:'#f0b13c',witchking:'#6d3a4a',uruk:'#7a5636',orc:'#8c9a5e',wormtongue:'#8d9c67',haldir:'#c79a35',faramir:'#93a5ad',elrond:'#8699bc',radagast:'#8fa06a',smaug:'#e39a2c',galadriel:'#709bb8',bard:'#799dab',thranduil:'#496756',dain:'#8a99a9',treebeard:'#c4dba0',co:'#f0b13c',thorin:'#27508f',balin:'#954937',dwalin:'#4f5b4a',fili:'#c58a37',kili:'#366581',dori:'#72567d',nori:'#a3bcae',ori:'#9295b9',oin:'#5e623d',gloin:'#8fb0bd',bifur:'#57606e',bofur:'#c18d56',bombur:'#41694e',ga:'#ffffff',le:'#4aa864',legolas:'#4aa864',tauriel:'#d67f55',az:'#231c2b',bolg:'#74408f',greatgoblin:'#6b4426',gollum:'#41566b',fr:'#226598',sam:'#d3b548',arwen:'#a9bfe0',ar:'#2f5d50',gimli:'#a7bccb',me:'#f2b632',pi:'#705399',bo:'#94303f'};
// portraits, drawn in a 24-unit circle centred on 0,0
const face=(skin,y=1)=>`<ellipse cy="${y}" rx="5.2" ry="6" fill="${skin}"/>`,eyes=(c='#2a1a14',y=1)=>`<circle cx="-2.1" cy="${y}" r=".85" fill="${c}"/><circle cx="2.1" cy="${y}" r=".85" fill="${c}"/>`,
 body=(c,d)=>`<path d="M-11 13C-10 7-5 6 0 6s10 1 11 7z" fill="${c}"/><path d="M-3 6L0 10 3 6z" fill="${d}"/>`,
 ears=(c,p)=>p?`<path d="M-4.5 0L-9-3.5-5 4zM4.5 0L9-3.5 5 4z" fill="${c}"/>`:`<path d="M-4.5 0L-7.3-1.5-5 3.5zM4.5 0L7.3-1.5 5 3.5z" fill="${c}"/>`,
 curls=(c,d)=>`<g fill="${c}">${[[-5.4,-.6,2.3],[-5,-3.8,2.7],[-2.3,-6,2.9],[1.3,-6.3,3],[4.5,-4.4,2.8],[5.5,-1,2.3],[-.5,-4.3,2.2]].map(([x,y,q])=>`<circle cx="${x}" cy="${y}" r="${q}"/>`).join('')}</g><path d="M-3.5-6.5q1.5-1.5 3 0M1.5-7q1.7-1 2.8.8M-5.8-3q.3-1.6 1.8-1.6" fill="none" stroke="${d}" stroke-width=".9"/>`,
 smile='<path class="glad" d="M-1.8 4q1.8 1.5 3.6 0" fill="none" stroke="#8a3b2c" stroke-width=".9"/><path class="grief" d="M-1.8 5q1.8-1.7 3.6 0" fill="none" stroke="#8a3b2c" stroke-width=".9"/>',HOB='#f3c9a4';
const FACE={
 fr:body('#3f5b46','#e8dcc0')+ears(HOB)+face(HOB)+eyes('#1f5fa8')+smile+curls('#3a2318','#6b4630')+'<circle cy="9.5" r="1.7" fill="none" stroke="#ffd75e" stroke-width="1"/>',
 co:body('#7a4a24','#f0e2c2')+ears(HOB)+face(HOB)+eyes()+'<path class="grief" d="M-1.8 5q1.8-1.7 3.6 0" fill="none" stroke="#8a3b2c" stroke-width=".9"/>'+curls('#a8682f','#d59a57')+'<path d="M1 4.3l4.5 1.7" stroke="#4a2b18" stroke-width="1.1"/><path d="M4.6 3.6h3v2.8q-1.5 1.2-3 0z" fill="#4a2b18"/>',
 me:body('#2f6b4f','#f0d98a')+ears(HOB)+face(HOB)+eyes()+smile+curls('#8a5a22','#c08a3e'),
 pi:body('#5a6472','#aeb7c2')+ears(HOB)+face(HOB)+eyes('#2f6b3a')+smile+curls('#8c3a1c','#c4622f')+'<path d="M-5 6.3q5 3 10 0l.5 2.2q-5.5 3-11 0z" fill="#c9ced6"/>',
 ar:'<path d="M-6.8 7C-8-2-6-9 0-9s8 7 6.8 16z" fill="#33231b"/>'+body('#24352d','#8b8f94')+face('#dcae88')+'<path d="M-5.2 2q.3 6 5.2 6t5.2-6q-1.5 1.5-3 1.2Q0 2.5-2.2 3.2-3.7 3.5-5.2 2z" fill="#4b3427"/><path d="M-1.5 4.7h3" stroke="#a65f4c" stroke-width=".9"/>'+eyes('#2a1a14',.2)+'<path d="M-5.6 1C-6-6-2-7.5.5-6.8 4-7.5 6-5 5.6 1 4.8-2 3-4 .8-4.6-2-4-4.6-2.5-5.6 1z" fill="#33231b"/>',
 ga:'<path d="M-6 0q-2 7 0 12H6q2-5 0-12z" fill="#aab1b9"/>'+face('#e6bd9b')+eyes('#2a1a14',1.3)+'<path d="M-5.3 3Q-2.5 2.5 0 3.4 2.5 2.5 5.3 3 5.5 9 0 12.5-5.5 9-5.3 3z" fill="#d9dee3"/><path d="M-3.5 3.9Q-1.5 2.9 0 4q1.5-1.1 3.5-.1" fill="none" stroke="#8d969f" stroke-width=".9"/><path d="M-10.5-.5Q-5-2.8-4.3-4.5L1.5-12l1.3 1.2L4.3-4.5Q5-2.8 10.5-.5 0-3 -10.5-.5z" fill="#59636f"/><path d="M-4.5-3.6Q0-5 4.5-3.6l-.3-1.5Q0-6.3-4-5.1z" fill="#343c46"/>',
 le:'<path d="M-6.5 9C-8-1-6-9 0-9s8 8 6.5 18z" fill="#fff0b8"/>'+body('#3e6b4a','#a9c08e')+ears('#f6d5b5',1)+face('#f6d5b5')+eyes('#1f5fa8')+'<path d="M-1.5 4.3h3" stroke="#a65f4c" stroke-width=".9"/><path d="M-5.7 3C-6.5-5-3-7.5 0-7.5S6.5-5 5.7 3C5.3-1 3.5-4 0-5.5-3.5-4-5.3-1-5.7 3z" fill="#fff0b8"/><path d="M-6 8V1M6 8V1M0-8.5v3" stroke="#c99a3a" stroke-width=".8"/>',
 az:'<path d="M-11 13q1-7 11-7t11 7z" fill="#8f8a86"/>'+ears('#d9d5cd',1)+'<path d="M-5.8-2C-5.8-7-3-8.8 0-8.8S5.8-7 5.8-2 4 8 0 8-5.8 3-5.8-2z" fill="#e4e0d8"/><path d="M-4.3-1.2L-.8.5M4.3-1.2L.8.5" stroke="#5a5350" stroke-width="1.2"/><circle cx="-2.3" cy="1" r=".95" fill="#2f8fd0"/><circle cx="2.3" cy="1" r=".95" fill="#2f8fd0"/><path d="M-2.8 5.2q2.8-1.7 5.6 0" fill="none" stroke="#4a3030" stroke-width="1.1"/><path d="M-3-8l1 4M3.5-7.5L2-4M-5 3l2 1" stroke="#a88f88" stroke-width=".8"/>'};
// Dwarves share a build: long hair behind, big nose, then a beard shape and extras of their own
const BEARD={full:'M-5.6 1Q-7 8-3 11.5L0 12.5 3 11.5Q7 8 5.6 1 3 3.5 0 3.3-3 3.5-5.6 1z',short:'M-5.3 2q.2 6.2 5.3 6.2T5.3 2Q3 3.6 0 3.4-3 3.6-5.3 2z',fork:'M-5.6 1Q-8 8-5 13L0 9.5 5 13Q8 8 5.6 1 3 3.5 0 3.3-3 3.5-5.6 1z',none:''};
const dwarf=(o)=>`<path d="M-7.5 9C-9-2-7-9 0-9S9-2 7.5 9z" fill="${o.back||o.hair}"/>`+body(o.coat,o.fur||'#8d7a63')+`<ellipse cy="1" rx="${o.wide||5.6}" ry="6" fill="${o.skin||'#e3b08c'}"/><path d="${BEARD[o.beard]}" fill="${o.bc||o.hair}"/>`+eyes('#2a1a14',-.2)
 +(o.beard==='none'?'<path d="M-1.6 5h3.2" stroke="#8a4a3a" stroke-width=".9"/>':`<path d="M-4 4Q-2 2 0 3.2 2 2 4 4 2 5 0 4.3-2 5-4 4z" fill="${o.mo||o.bc||o.hair}" stroke="#0003" stroke-width=".4"/>`)
 +`<ellipse cy="1.9" rx="1.5" ry="1.3" fill="#cf8f70"/><path d="M-3.6-1.9h2.6M1-1.9h2.6" stroke="${o.brow||o.bc||o.hair}" stroke-width="1.1"/>`
 +(o.top===''?'':`<path d="${o.top||'M-6.2 2C-7.5-6-3.5-8.8 0-8.8S7.5-6 6.2 2C5.5-2 4-4.2 0-4.4-4-4.2-5.5-2-6.2 2z'}" fill="${o.hair}"/>`)+(o.x||'');
const tie=(x,y,c='#d9b24a')=>`<path d="M${x-1} ${y}h2" stroke="${c}" stroke-width="1.3"/>`;
Object.assign(FACE,{
 bo:'<path d="M-6.8 7C-8-2-6-9 0-9s8 7 6.8 16z" fill="#7d5228"/>'+body('#5b2230','#8b8f94')+'<path d="M-9.5 8Q-5 5-2.5 8.500L-4 11zM9.500 8Q5 5 2.500 8.500L4 11z" fill="#4a3a2e"/>'+face('#e8bd98')+'<path d="M-5.200 2q.3 6 5.200 6t5.200-6Q3 3.400 0 2.900-3 3.400-5.200 2z" fill="#a06c38"/><path d="M-1.500 4.700h3" stroke="#a65f4c" stroke-width=".9"/>'+eyes('#4a6b7a',.2)+'<path d="M-5.700 2C-6.500-5-3-7.500 0-7.500S6.500-5 5.700 2C5-1.500 3.500-4 .5-5-3-4-5-1.500-5.700 2z" fill="#94632f"/><path d="M3 9.500q3.500 2.500 6-2" stroke="#f1ead8" stroke-width="2" fill="none"/>',
 sam:body('#8a6a3a','#e8dcc0')+ears(HOB)+`<ellipse cy="1.3" rx="5.9" ry="6.1" fill="${HOB}"/>`+eyes('#3b5a2a')+smile+curls('#b98a45','#e0b872')+'<path d="M-8 13L-4.5 6.5M8 13L4.5 6.5" stroke="#4a2f1a" stroke-width="1.6"/>',
 gimli:dwarf({hair:'#8f3d1b',beard:'fork',coat:'#5a3a2a',mo:'#a84c22',top:'',x:'<path d="M-6.6-1.5C-7-7-4-9.5 0-9.5S7-7 6.6-1.5L5-2.8H-5z" fill="#7d838b"/><path d="M-6.6-3h13.2M0-9.5v7" stroke="#d9b24a" stroke-width="1.3"/>'+tie(-4.5,10)+tie(4.5,10)}),
 tauriel:'<path d="M-6.8 11C-8.5-1-6-9 0-9s8.5 8 6.8 20z" fill="#b5441c"/>'+body('#3e6b4a','#6f8f5e')+ears('#f6d5b5',1)+face('#f6d5b5')+eyes('#3b6b2f')+'<path d="M-1.6 4.3q1.6 1 3.2 0" fill="none" stroke="#b04a44" stroke-width="1"/><path d="M-5.7 3C-6.5-5-3-7.5 0-7.5S6.5-5 5.7 3C5.3-1 3.5-4 0-5.5-3.5-4-5.3-1-5.7 3z" fill="#c9551f"/><path d="M-6 10V1M6 10V1" stroke="#e58246" stroke-width=".8"/>',
 thorin:dwarf({hair:'#1f1a1c',beard:'short',coat:'#24406b',fur:'#6b5a4c',x:'<path d="M-4.5-6.5q-2 3-1.8 9M4.5-6.5q2 3 1.8 9" stroke="#9aa0a6" stroke-width=".9" fill="none"/>'+tie(-6.6,6)+tie(6.6,6)}),
 balin:dwarf({hair:'#eef0ee',beard:'fork',coat:'#8c2b2b',brow:'#fff',mo:'#fff'}),
 dwalin:dwarf({hair:'#3a2a22',beard:'full',coat:'#4a4f3a',top:'M-6.3 3C-7.8-2-6.8-5-5.3-5.5L-5 1zM6.3 3C7.8-2 6.8-5 5.3-5.5L5 1z',back:'#3a2a22',x:'<path d="M-5.3-3C-5.3-8 -2.5-9.2 0-9.2S5.3-8 5.3-3Q0-4.6-5.3-3z" fill="#e3b08c"/><path d="M-3-8l1 3M0-8.8v3M3-8L2-5" stroke="#3f5a6b" stroke-width=".8"/>'}),
 fili:dwarf({hair:'#d9a441',beard:'short',coat:'#6b4a2f',mo:'#e9bb5c',x:'<path d="M-3.5 4.3l-.8 4.2M3.5 4.3l.8 4.2" stroke="#e9bb5c" stroke-width="1.2"/>'+tie(-4.3,8.5,'#8a8f96')+tie(4.3,8.5,'#8a8f96')}),
 kili:dwarf({hair:'#2f1f18',beard:'none',coat:'#2c4a5a',x:'<path d="M-4 5.5Q0 8.5 4 5.5" stroke="#2f1f1888" stroke-width="1.4" fill="none" stroke-dasharray=".6 .6"/>'}),
 dori:dwarf({hair:'#b9bdc2',beard:'full',coat:'#6b3b57',x:'<path d="M-6 0Q-10 0-8.5 5M6 0Q10 0 8.5 5M0 5v7" stroke="#8f959c" stroke-width="1.3" fill="none"/>'+tie(0,10)}),
 nori:dwarf({hair:'#7a4526',beard:'fork',coat:'#5a5048',top:'M-6 1L-11.5-7-4.5-6 0-12.5 4.5-6 11.5-7 6 1Q4-4 0-4.2-4-4-6 1z',x:tie(-4.5,10.5)+tie(4.5,10.5)}),
 ori:dwarf({hair:'#a8622f',beard:'short',coat:'#7d6a8c',fur:'#b9a6c4',bc:'#b8743f',top:'M-6.8 3C-8-6-4-9 0-9S8-6 6.8 3L5-2.5H-5z',x:'<path d="M-5 9.5h10M-6 11.5h12" stroke="#b9a6c4" stroke-width=".9"/>'}),
 oin:dwarf({hair:'#8f959c',beard:'fork',coat:'#5c2f2a',x:'<path d="M5.5 1l5.5-4.5v5z" fill="#d9b24a" stroke="#6b4a1a" stroke-width=".5"/>'+tie(-4.5,10.5)+tie(4.5,10.5)}),
 gloin:dwarf({hair:'#a83f17',beard:'full',coat:'#3a3f52',mo:'#c9561f',x:'<path d="M-2.5 6v5M2.5 6v5M0 6v6" stroke="#7d2c0f" stroke-width=".8"/>'}),
 bifur:dwarf({hair:'#1f1c1e',beard:'full',coat:'#6a5a34',bc:'#3a3638',back:'#5a565a',x:'<path d="M-1.3-8.5h2.6l1.7 4.3q-3 1.5-6 0z" fill="#aab1b9" stroke="#59636f" stroke-width=".5"/><path d="M-3 6v5M3 6v5" stroke="#d5d8da" stroke-width="1"/>'}),
 bofur:dwarf({hair:'#3f2a1e',beard:'short',coat:'#7a5a3a',top:'M-5.8-2.5C-6-8-3-9.8 0-9.8S6-8 5.8-2.5L11-4.5 9 1.5 5.8-.5Q0-4-5.8-.5L-9 1.5-11-4.5z',x:'<path d="M-5.8-2.2Q0-5 5.8-2.2" stroke="#d8c3a0" stroke-width="1.5" fill="none"/><path d="M-3.8 4.3l-2.5 1.5M3.8 4.3l2.5 1.5" stroke="#3f2a1e" stroke-width="1.2"/>'}).replace('fill="#3f2a1e"/><path d="M-5.8','fill="#7d5a3c"/><path d="M-5.8'),
 bombur:dwarf({hair:'#b34d1d',beard:'none',coat:'#4f6b3f',wide:7.3,x:'<path d="M-6.5 3C-9 13 9 13 6.5 3" fill="none" stroke="#c96227" stroke-width="2.6"/><path d="M-4 4Q-2 2.4 0 3.5 2 2.4 4 4 2 5 0 4.5-2 5-4 4z" fill="#c96227"/>'+tie(-5.5,8)+tie(5.5,8)})});
// people who speak but do not travel on the map
const mane=(c,w=6.8)=>`<path d="M-${w} 13C-${w+1.7}-1-6-9.2 0-9.2S${w+1.7}-1 ${w} 13z" fill="${c}"/>`,part=c=>`<path d="M-5.7 3C-6.5-5-3-7.8 0-7.8S6.5-5 5.7 3C5.3-1 3.5-4 0-5.6-3.5-4-5.3-1-5.7 3z" fill="${c}"/>`,
 lips=(c='#b04a44')=>`<path d="M-1.6 4.3q1.6 1 3.2 0" fill="none" stroke="${c}" stroke-width="1"/>`,line='<path d="M-1.6 4.5h3.2" stroke="#a65f4c" stroke-width=".9"/>',
 brow=c=>`<path d="M-3.6-1.2l2.6.3M3.6-1.2l-2.6.3" stroke="${c}" stroke-width=".8"/>`,PALE='#f6dcc4';
Object.assign(FACE,{
 elrond:mane('#2e211c')+body('#7a2f35','#d9b24a')+ears('#eec7a4',1)+face('#eec7a4')+eyes('#4a5a6b')+brow('#2e211c')+line+part('#2e211c')+'<path d="M-5.6-2.2Q-2.5-4.6 0-2.6 2.5-4.6 5.6-2.2" stroke="#d9dee3" stroke-width=".9" fill="none"/>',
 galadriel:mane('#f3d77c',7.4)+body('#ffffff','#e6ecef')+ears(PALE,1)+face(PALE)+eyes('#2f7fc0')+lips()+part('#ffe9a0')+'<path d="M-5.5-2.4Q0-5.5 5.5-2.4" stroke="#ffffff" stroke-width="1" fill="none"/><circle cy="-4.2" r=".9" fill="#ffffff"/>',
 gollum:'<path d="M-9 13q2-6 9-6t9 6z" fill="#a3a187"/><path d="M-5-1L-9.5-3-6.5 4zM5-1L9.5-3 6.5 4z" fill="#a9a78c"/><path d="M-7-2C-7-7.5-4-9 0-9S7-7.5 7-2 4 8.5 0 8.5-7 3.5-7-2z" fill="#c2c0a4"/><g fill="#f4f7f5"><circle cx="-2.9" cy="-.4" r="2.5"/><circle cx="2.9" cy="-.4" r="2.5"/></g><g fill="#3f8fc4"><circle cx="-2.7" cy="-.2" r="1.5"/><circle cx="2.7" cy="-.2" r="1.5"/></g><g fill="#10222e"><circle cx="-2.7" cy="-.2" r=".7"/><circle cx="2.7" cy="-.2" r=".7"/></g><path d="M-3 4.6q3 2 6 0" stroke="#5a4a3e" stroke-width="1" fill="none"/><path d="M-3-8.5Q-6-4-6.5 1M1-9Q3-6 5.5-5M-1-9q0 2-1.5 3.5" stroke="#5c5647" stroke-width=".6" fill="none"/>',
 beorn:'<path d="M-9.5 13C-11-2-8-10.5 0-10.5S11-2 9.5 13z" fill="#5a3b22"/><path d="M-8-6L-10-10-5-9zM8-6L10-10 5-9z" fill="#5a3b22"/>'+body('#6f5a3c','#4a3420')+face('#c98f66',.5)+'<path d="M-5.6 0Q-9 8-4 12L0 13 4 12Q9 8 5.6 0 3 4 0 3.6-3 4-5.6 0z" fill="#6e4a2b"/>'+eyes('#e0a52e',-.3)+'<path d="M-4.5-2.6L-1-1.3M4.5-2.6L1-1.3" stroke="#3a2414" stroke-width="1.4"/><path d="M-6 0C-7-6-3-9 0-7 3-9 7-6 6 0 5-3 3-4.5 0-4.2-3-4.5-5-3-6 0z" fill="#7a5230"/>',
 sauron:'<path d="M0-11Q9-4 11 1 9 7 0 11-9 7-11 1-9-4 0-11z" fill="#c2300c"/><path d="M-11 1Q0-9 11 1 0 11-11 1z" fill="#ff7a14"/><path d="M-7 1Q0-5.5 7 1 0 7.5-7 1z" fill="#ffd042"/><path d="M0-5Q2.2 1 0 7-2.2 1 0-5z" fill="#160a08"/>',
 spider:'<path d="M-4-2Q-9-9-11-3M-4 1Q-10-3-11 4M4-2Q9-9 11-3M4 1Q10-3 11 4" fill="none" stroke="#1b1519" stroke-width="1.7" stroke-linecap="round"/><ellipse cy="-1" rx="6.4" ry="6.8" fill="#3a2f35"/><ellipse cy="-4.500" rx="4.500" ry="2.600" fill="#54454d"/><path d="M-3.400 4Q-4.500 8-1.800 10.500-1.200 7-.6 4.500zM3.400 4Q4.500 8 1.800 10.500 1.200 7 .6 4.500z" fill="#efe2c8"/><g fill="#ff4a2c"><circle cx="-2.200" cy=".6" r="1.700"/><circle cx="2.200" cy=".6" r="1.700"/><circle cx="-4.300" cy="-1.600" r="1.100"/><circle cx="4.300" cy="-1.600" r="1.100"/><circle cx="-1.500" cy="-3" r=".9"/><circle cx="1.500" cy="-3" r=".9"/></g>',
 smaug:'<path d="M-5-4L-10-11-8-1zM5-4L10-11 8-1z" fill="#5c1a10"/><path d="M-7-3Q-6-8 0-8T7-3L6 2 3.5 9Q0 12-3.5 9L-6 2z" fill="#a83218"/><path d="M0-8L1.5 0 2.8 8.5Q0 10.5-2.8 8.5L-1.5 0z" fill="#cf5a2a"/><path d="M-6-1.5L-1.8.6-4.8 2zM6-1.5L1.8.6 4.8 2z" fill="#ffd042"/><path d="M-3.9-.6v2.2M3.9-.6v2.2" stroke="#160a08" stroke-width=".9"/><circle cx="-1.3" cy="7" r=".6" fill="#3a0f08"/><circle cx="1.3" cy="7" r=".6" fill="#3a0f08"/><path d="M-3-6l1 1.5M3-6L2-4.5M0-7v2" stroke="#5c1a10" stroke-width=".9"/>',
 bard:mane('#231a17',6.4)+body('#4a4038','#7d6a50')+face('#dcae88')+'<path d="M-3.6 3.4Q0 1.8 3.6 3.4L3 4.2Q0 3-3 4.2zM-1.6 5.8Q0 8.5 1.6 5.8z" fill="#3a2a22"/>'+eyes('#2a1a14',.2)+brow('#231a17')+part('#231a17'),
 saruman:mane('#e6e8ea',7.2)+body('#f4f4f0','#c9ccd0')+face('#e3bd9c')+'<path d="M-4.5 3.4Q0 1.8 4.5 3.4 4 9 0 13-4 9-4.5 3.4z" fill="#eceeef"/><path d="M-1.4 3.5L-2 9M1.4 3.5L2 9" stroke="#3a3a3e" stroke-width=".9"/>'+eyes('#1c1c20',.2)+'<path d="M-4.3-1.8L-1-.6M4.3-1.8L1-.6" stroke="#2c2c30" stroke-width="1.2"/>'+part('#f6f7f8'),
 auctioneer:body('#7a3b57','#f0e2c2')+ears(HOB)+`<ellipse cy="1.3" rx="6" ry="6" fill="${HOB}"/>`+eyes()+smile+curls('#8f8a82','#c4c0b8')+'<path d="M-6-5h12l-1-6.5h-10z" fill="#33463a"/><path d="M-8-4.5h16" stroke="#33463a" stroke-width="1.8"/><circle cx="2.1" cy="1" r="1.9" fill="none" stroke="#d9b24a" stroke-width=".7"/>',
 oldbilbo:body('#8c2f3b','#f0e2c2')+ears(HOB)+face('#efc5a3')+eyes()+smile+curls('#d9d6cf','#ffffff')+'<path d="M-4-1.7q1-.8 2.4-.2M4-1.7q-1-.8-2.4-.2" stroke="#d9d6cf" stroke-width=".9" fill="none"/><path d="M-4.2 2.8l1.2.5M4.2 2.8L3 3.3" stroke="#c99a7c" stroke-width=".6"/>',
 arwen:mane('#1f1718',7.2)+body('#5a3f7a','#b9a6dc')+ears(PALE,1)+face(PALE)+eyes('#3f7fb8')+lips('#c0404a')+part('#1f1718')+'<path d="M0 7.5l1.3 1.8L0 11.5-1.3 9.3z" fill="#ffffff"/>',
 treebeard:'<path d="M-6 13L-7-3-10-9-5-6-4-11-1-7 2-11.5 4-6.5 9-9.5 7-3 6 13z" fill="#6b4f33"/><g fill="#5e8a3c"><circle cx="-7.5" cy="-7" r="2.6"/><circle cx="-1.5" cy="-9" r="2.7"/><circle cx="5" cy="-8" r="2.8"/></g><path d="M-3.5-5L-4 12M0-4l.5 5M4-5L3.5 11" stroke="#4a3520" stroke-width=".8"/><circle cx="-2.7" cy="-.5" r="1.6" fill="#e8b93a"/><circle cx="2.7" cy="-.5" r="1.6" fill="#e8b93a"/><circle cx="-2.7" cy="-.5" r=".7" fill="#23301a"/><circle cx="2.7" cy="-.5" r=".7" fill="#23301a"/><path d="M-1.3 1L0 4.5 1.3 1z" fill="#8a6843"/><path d="M-4 5.5Q0 4 4 5.5L2.5 13h-5z" fill="#7f9a55"/>',
 theoden:mane('#c9a25a')+body('#6b2a22','#d9b24a')+face('#e6b896')+'<path d="M-5.3 2q.2 7 5.3 7T5.3 2Q3 3.6 0 3-3 3.6-5.3 2z" fill="#c39a55"/>'+line+eyes('#4a6b7a',.2)+brow('#a8823f')+part('#d3ae68')+'<path d="M-6-3.5Q0-6 6-3.5L5.5-6 3-5.5 0-8.5-3-5.5-5.5-6z" fill="#ffd042" stroke="#9a6a14" stroke-width=".5"/>',
 faramir:mane('#a8763c',6.2)+body('#3f5a3a','#6b7f52')+face('#ecc19c')+'<path d="M-5.1 2.5q.4 5.3 5.1 5.3t5.1-5.3Q3 3.7 0 3.1-3 3.7-5.1 2.5z" fill="#b58648"/>'+line+eyes('#4a7a94',.2)+part('#b9874a')+'<path d="M-9 13Q-9 7-5 6M9 13Q9 7 5 6" stroke="#2a3f28" stroke-width="2.4" fill="none"/>',
 eowyn:mane('#e3b957',7.4)+body('#e9ece6','#b9c4b4')+face(PALE)+eyes('#4a7a94')+lips()+part('#f0cd74')+'<path d="M-5.3-3Q0-6.2 5.3-3" stroke="#a87c22" stroke-width=".8" fill="none"/>',
 witchking:'<path d="M-11 13C-10-2-7-8 0-8S10-2 11 13z" fill="#17161c"/><path d="M-5.5-2L-8-11-3.8-6-2.3-12 0-6.5 2.3-12 3.8-6 8-11 5.5-2 4.5 4 0 9-4.5 4z" fill="#8b9099"/><path d="M0-6.5L2.3-12 3.8-6 8-11 5.5-2 4.5 4 0 9z" fill="#5c616b"/><path d="M-4.3-.8L-.8 1-3.8 2.2zM4.3-.8L.8 1 3.8 2.2z" fill="#0a090d"/><path d="M-1.8 4.5v2M0 4.5v3M1.8 4.5v2" stroke="#0a090d" stroke-width=".7"/>'});
Object.assign(FACE,{
 bolg:'<path d="M-11 13C-10 7-5 6 0 6s10 1 11 7z" fill="#4a4540"/><path d="M-9.5 9l1.5-5 2 4zM9.5 9L8 4 6 8z" fill="#8b9099"/><path d="M-5-1L-9.5-4-6 4zM5-1L9.5-4 6 4z" fill="#a9a597"/><path d="M-6-1Q-6-8.5 0-8.5T6-1Q6 4 3.5 7.5 0 9.5-3.5 7.5-6 4-6-1z" fill="#c6c2b4"/><path d="M-6-2Q-6.5-9 0-9 2.5-9 4-7.5L1-6.5 2-3-1-4.5-3 0z" fill="#7d838b"/><path d="M-5-3.5h.1M-2-7h.1M1-7.7h.1" stroke="#2c303a" stroke-width="1.2" stroke-linecap="round"/><path d="M3-6L4.5 4M2.5-3.5l2.5-.8M3-.8l2.6-.6" stroke="#8a4a42" stroke-width=".7"/><circle cx="-2.2" cy="-.2" r="1" fill="#e8e4d8"/><circle cx="2.2" cy="-.2" r="1" fill="#ffb02e"/><circle cx="-2.2" cy="-.2" r=".45" fill="#111"/><circle cx="2.2" cy="-.2" r=".45" fill="#111"/><path d="M-1 2.2L0 1l1 1.2z" fill="#5c5748"/><path d="M-3.2 4.5h6.4" stroke="#3a1f1c" stroke-width="1.3"/><path d="M-2.5 5V3M2.5 5V3" stroke="#f1ead8" stroke-width=".9"/>',
 wormtongue:mane('#16161a',6.5)+body('#1c1b20','#4a4650')+'<path d="M-10 13Q-9 5.5-4.5 6.5L-2 13zM10 13Q9 5.5 4.5 6.5L2 13z" fill="#3a3036"/>'+face('#ebe3da')+'<path d="M-3.3 2.1h2.3M1 2.1h2.3" stroke="#a58d98" stroke-width=".9"/>'+eyes('#6f9cb8',.6)+'<path d="M-1.9 4.9Q0 4 1.9 4.7" fill="none" stroke="#8a5a62" stroke-width=".9"/><path d="M-5.8 5C-7-5-3-7.8 0-7.8S7-5 5.8 5L4.3 2Q4.5-3 0-5.8-4.5-3-4.3 2z" fill="#16161a"/><path d="M-1.5-6.5L-3-1M1.5-6.5L3.2-1.5" stroke="#16161a" stroke-width=".8"/>',
 haldir:mane('#ead9a0',6.9)+body('#7f8b92','#b9c4c9')+ears('#f3d3b4',1)+face('#f3d3b4')+eyes('#3f7fa8')+'<path d="M-3.6-.8l2.6-.2M3.6-.8L1-1" stroke="#6b5230" stroke-width=".9"/>'+line+part('#f4e7b8')+'<path d="M-5.5 1v8M5.5 1v8" stroke="#cdb877" stroke-width="1.1"/><path d="M-11 13Q-10 6-4.5 6.3L0 10.5 4.5 6.3Q10 6 11 13L6 13 0 11.5-6 13z" fill="#5f6b73"/><path d="M0 9l1.3 1.5L0 12-1.3 10.5z" fill="#8fc46a"/>',
 radagast:mane('#6b5236',7)+body('#6b4a2c','#8a6a44')+face('#e3b48f')+'<path d="M-5.2 2.5Q-5 12 0 12.500 5 12 5.200 2.500 3 4 0 3.300-3 4-5.200 2.500z" fill="#8a7355"/>'+eyes('#3b5a2a',.3)+brow('#6b5236')+'<path d="M-9.500-2.500Q0-6 9.500-2.500 8-5 6-5.500 6-11 0-11.500-6-11-6-5.500-8-5-9.500-2.500z" fill="#5a4128"/><path d="M5 0l1.500 6" stroke="#f1ead8" stroke-width="1.200"/>',
 thranduil:mane('#f1e6bf',7.400)+body('#8d9aa5','#d5dde3')+ears(PALE,1)+face(PALE)+eyes('#4a7fa8')+brow('#3a2f28')+line+part('#f8f0cf')+'<path d="M-6-3L-7.500-11-4.500-6-3-12-1-6 1-12 3-6 6-12 6-3Q0-6-6-3z" fill="#7a5a35"/><circle cx="-5" cy="-5" r="1" fill="#c2300c"/><circle cx="4.500" cy="-5" r="1" fill="#c2300c"/>',
 dain:dwarf({hair:'#c4501c',beard:'full',coat:'#4b5157',mo:'#e0702f',top:'',x:'<path d="M-6.600-1.500C-7-7-4-9.500 0-9.500S7-7 6.600-1.500L5-2.800H-5z" fill="#7d838b"/><path d="M-6.600-3h13.200" stroke="#d9b24a" stroke-width="1.300"/><path d="M-5-7L-10-10-7-4zM5-7L10-10 7-4z" fill="#e8e0cf"/>'}),
 denethor:mane('#8f9296',6.600)+body('#26262c','#5a5d66')+face('#dfb796')+line+eyes('#33404a',.2)+brow('#5a5d62')+'<path d="M-3.600 2.800l1.100 1M3.600 2.800l-1.100 1" stroke="#b08a6c" stroke-width=".7"/>'+part('#a5a8ac')+'<path d="M-9 8.500L-3 7M9 8.500L3 7" stroke="#8b8f94" stroke-width="1.600"/>',
 eomer:mane('#c9a25a',6.800)+body('#5a2f22','#d9b24a')+face('#e3b48f')+'<path d="M-5.100 2.500q.4 5.300 5.100 5.300t5.100-5.300Q3 3.700 0 3.100-3 3.700-5.100 2.500z" fill="#a8823f"/>'+line+eyes('#3a2a1a',.2)+brow('#8a6a2c')+'<path d="M-6-1C-7-7-4-9.500 0-9.500S7-7 6-1L4.500-3h-9z" fill="#8a8f96"/><path d="M0-9.500v8M-6-3h12" stroke="#d9b24a" stroke-width="1.200"/><path d="M-1-9.500Q4-13 8-8" stroke="#f1ead8" stroke-width="1.800" fill="none"/>',
 greatgoblin:'<path d="M-11 13Q-10 5 0 5t11 8z" fill="#c39c7b"/><path d="M-6 0L-10.500-3-7 4zM6 0L10.500-3 7 4z" fill="#c39c7b"/><path d="M-7-1Q-7-7 0-7T7-1Q7 3 5 5 5 11 0 12.500-5 11-5 5-7 3-7-1z" fill="#dcb998"/><path d="M-3.500 6.500Q0 8.500 3.500 6.500L2.500 10Q0 12-2.500 10z" fill="#c39c7b"/><path d="M-6.500-4L-8-10.500-4-7.500-2.500-12 0-8 2.500-12 4-7.500 8-10.500 6.500-4Q0-7-6.500-4z" fill="#8a6a35"/>'+eyes('#1a1210',-.8)+'<path d="M-3.600-2.600l2.400.8M3.600-2.600l-2.400.8" stroke="#7a5a40" stroke-width="1"/><path d="M-3.500 4h7" stroke="#5a2f22" stroke-width="1.200"/><path d="M-1 1.500h2" stroke="#a37d5f" stroke-width="1.600"/>',
 deadking:'<path d="M-10 13Q-9 5 0 5t10 8z" fill="#5fae88"/><path d="M-5.800 0Q-6-7 0-7T5.800 0Q5.800 3.500 3.500 4.500V8h-7V4.500Q-5.800 3.500-5.800 0z" fill="#d3f7e1"/><ellipse cx="-2.400" cy=".3" rx="1.700" ry="2" fill="#123a2a"/><ellipse cx="2.400" cy=".3" rx="1.700" ry="2" fill="#123a2a"/><path d="M0 2.300l-.9 1.700h1.800zM-1.800 5.500V8M0 5.500V8M1.800 5.500V8" stroke="#123a2a" stroke-width=".8" fill="#123a2a"/><path d="M-6-3.500L-6.500-9-3.500-6.500 0-11 3.500-6.500 6.500-9 6-3.500Q0-6-6-3.500z" fill="#8fb8a2" stroke="#3f7d68" stroke-width=".5"/>'});
// villains get square portraits with a grey outline, and stand in a row below the heroes
const GREY='#8b929c',VILLAIN=new Set(['gollum','az','bolg','sauron','smaug','saruman','witchking','greatgoblin','wormtongue','uruk','orc','crebain','spider']);
const GUEST={Spider:['spider','#6b5560'],Rosie:['rosie','#c8566a'],'Little Elanor':['elanor','#e8c65a'],'Old Bilbo':['oldbilbo','#f0b13c'],Tauriel:['tauriel','#c9713f'],Balin:['balin','#a8473a'],'Kíli':['kili','#2c4a5a'],Orc:['orc','#8c9a5e'],Wormtongue:['wormtongue','#8d9c67'],Haldir:['haldir','#c79a35'],Radagast:['radagast','#8fa06a'],Thranduil:['thranduil','#496756'],'Great Goblin':['greatgoblin','#6b4426'],'Dáin':['dain','#8a99a9'],Denethor:['denethor','#9e958a'],'Éomer':['eomer','#436a40'],'King of the Dead':['deadking','#1f4a3a'],Elrond:['elrond','#8699bc'],Galadriel:['galadriel','#709bb8'],Gollum:['gollum','#41566b'],Beorn:['beorn','#c79a4a'],Sauron:['sauron','#160a08'],Smaug:['smaug','#e39a2c'],Bard:['bard','#799dab'],Saruman:['saruman','#50565f'],Auctioneer:['auctioneer','#9fbf6a'],Bilbo:['oldbilbo','#f0b13c'],Arwen:['arwen','#a9bfe0'],Treebeard:['treebeard','#c4dba0'],Théoden:['theoden','#79581c'],Faramir:['faramir','#93a5ad'],Éowyn:['eowyn','#d9c9a3'],'Witch-king':['witchking','#6d3a4a']};
const NAME={spider:'Spider',crebain:'Crebain, Saruman’s crows',eowyn:'Éowyn',rosie:'Rosie',elanor:'Little Elanor',oldbilbo:'Bilbo',witchking:'Witch-king',uruk:'Uruk-hai',orc:'Orc',wormtongue:'Wormtongue',haldir:'Haldir',faramir:'Faramir',elrond:'Elrond',radagast:'Radagast',smaug:'Smaug',galadriel:'Galadriel',bard:'Bard',thranduil:'Thranduil',dain:'Dáin',treebeard:'Treebeard',bolg:'Bolg',greatgoblin:'Great Goblin',gollum:'Gollum',arwen:'Arwen',fr:'Frodo',sam:'Sam',ar:'Aragorn',legolas:'Legolas',gimli:'Gimli',ga:'Gandalf',me:'Merry',pi:'Pippin',bo:'Boromir',co:'Bilbo',thorin:'Thorin',balin:'Balin',dwalin:'Dwalin',fili:'Fíli',kili:'Kíli',dori:'Dori',nori:'Nori',ori:'Ori',oin:'Óin',gloin:'Glóin',bifur:'Bifur',bofur:'Bofur',bombur:'Bombur',le:'Legolas',tauriel:'Tauriel',az:'Azog'};
FACE.orc='<path d="M-11 13C-10 7-5 6 0 6s10 1 11 7z" fill="#5a4d38"/><path d="M-5-1L-10.500-5-5.8 3zM5-1L10.500-5 5.8 3z" fill="#74824e"/><path d="M-5.6-1.500Q-5.6-7.500 0-7.500T5.6-1.500Q5.6 4 3.4 7 0 9-3.4 7-5.6 4-5.6-1.500z" fill="#8c9a5e"/><path d="M-6-3Q-6-9 0-9T6-3Q0-6-6-3z" fill="#4a4638"/><path d="M-4.500-2.400L-.8-.6M4.500-2.400L.8-.6" stroke="#38401f" stroke-width="1.200"/><circle cx="-2.300" cy=".2" r="1.050" fill="#ffd042"/><circle cx="2.300" cy=".2" r="1.050" fill="#ffd042"/><path d="M-3.2 4.600Q0 6.800 3.2 4.600z" fill="#2a1a14"/><path d="M-2.400 5.400l.6-2 .6 2.300zM1.200 5.700l.6-2.300.6 2z" fill="#efe6cf"/>';
FACE.uruk='<path d="M-11 13C-10 7-5 6 0 6s10 1 11 7z" fill="#3a3632"/><path d="M-7.5 9Q-9-9.5 0-9.500T7.5 9L5 8 4.5-3H-4.5L-5 8z" fill="#15110f"/><path d="M-5-1L-9-3.500-5.8 3zM5-1L9-3.5 5.8 3z" fill="#4a3426"/><path d="M-5.6-1.500Q-5.6-7 0-7T5.6-1.500Q5.6 4 3.4 7 0 9-3.4 7-5.6 4-5.6-1.500z" fill="#5f4431"/><path d="M-4.500-2.200L-.8-.8M4.500-2.200L.8-.8" stroke="#1d130d" stroke-width="1.100"/><circle cx="-2.300" cy="0" r=".9" fill="#ffc531"/><circle cx="2.300" cy="0" r=".9" fill="#ffc531"/><path d="M-2.6 5h5.2" stroke="#1d130d" stroke-width=".9"/><path d="M-2 4.900l.5-1.500.5 1.500zM1 4.900l.5-1.500.5 1.500z" fill="#efe6cf"/><path d="M-1.6-3.200V-5.8M0-3V-6.300M1.6-3.200V-5.8M-2.800-3.600l-.6-1.400M-1.900-3.200h3.800v1.200h-3.800z" stroke="#f3f0e6" stroke-width=".9" fill="#f3f0e6"/>';
FACE.crebain='<path d="M-11 13Q-9 5-3 4L5 5Q10 8 11 13z" fill="#15141a"/><path d="M-7 5Q-9-8 0-8.5 7-8 7-1 6 5 2 7-3 8-7 5z" fill="#26242e"/><path d="M-7-2Q-7-8 0-8.500 5-8 6.500-4 0-6-7-2z" fill="#3b3947"/><path d="M4-3.500Q10-3 11.500 2 7 1 4 2z" fill="#8d8a86"/><path d="M4 .2Q8 .2 11.500 2 7 3 4 2.600z" fill="#5f5c5a"/><circle cx="1.500" cy="-2.500" r="1.900" fill="#ffc531"/><circle cx="1.800" cy="-2.500" r=".9" fill="#0a090d"/>';
FACE.rosie='<path d="M-11 13C-10 8-5 7 0 7s10 1 11 6z" fill="#e9e2cf"/><path d="M-6 13Q-5 8 0 8.500 5 8 6 13z" fill="#c8566a"/><path d="M-7.500 5Q-10-9 0-9.500T7.500 5Q5 8 4.500 2V-3H-4.500V2Q-5 8-7.500 5z" fill="#c98a35"/><path d="M-5.400-1.500Q-5.400-6.500 0-6.500T5.400-1.500Q5.400 4 3 6.200 0 8-3 6.200-5.400 4-5.400-1.500z" fill="#f0c6a4"/><circle cx="-2.100" cy="0" r=".85" fill="#3a2a1a"/><circle cx="2.100" cy="0" r=".85" fill="#3a2a1a"/><circle cx="-3.400" cy="2.200" r="1.100" fill="#e69a86"/><circle cx="3.400" cy="2.200" r="1.100" fill="#e69a86"/><path d="M-1.900 3.500Q0 5.300 1.900 3.500" stroke="#8f3f36" stroke-width=".9" fill="none"/><circle cx="-5" cy="-6" r="1.300" fill="#fff3d6"/><circle cx="5" cy="-6" r="1.300" fill="#fff3d6"/>';
FACE.elanor='<path d="M-10 13C-9 9-5 8 0 8s9 1 10 5z" fill="#f3dc8a"/><path d="M-7.500 6Q-9-7.500 0-8T7.500 6Q5 7 4.800 0H-4.800Q-5 7-7.500 6z" fill="#f0c454"/><path d="M-5.200-.5Q-5.200-5 0-5T5.200-.5Q5.200 5 3 7 0 8.600-3 7-5.200 5-5.200-.5z" fill="#f6d2b4"/><circle cx="-2.100" cy="1.400" r="1" fill="#3f6f9a"/><circle cx="2.100" cy="1.400" r="1" fill="#3f6f9a"/><circle cx="-3.500" cy="3.600" r="1.200" fill="#eda795"/><circle cx="3.500" cy="3.600" r="1.200" fill="#eda795"/><path d="M-1.500 4.600Q0 6 1.500 4.600" stroke="#8f3f36" stroke-width=".9" fill="none"/><path d="M0-5.500l1.200-2.200L0-9.500l-1.200 1.800z" fill="#fff"/>';
FACE.legolas=FACE.le;
const DW=['balin','dwalin','fili','kili','dori','nori','ori','oin','gloin','bifur','bofur','bombur'],STAY=['kili','fili','oin','bofur'];
// full membership; the first is the leader. The twelve in DW show in the panel only, to keep the map readable
const CREW={hobbit:{bi:['co'],co:['co','thorin',...DW],ga:['ga'],le:['le','tauriel'],az:['az'],bl:['bolg'],gg:['greatgoblin'],go:['gollum'],sm:['smaug'],gl:['galadriel'],ra:['radagast'],fi:['kili','fili','oin','bofur'],ba:['bard'],th:['thranduil'],da:['dain']},lotr:{lg:['legolas','gimli'],sa:['sam'],fr:['fr','sam','gollum','arwen'],ar:['ar','legolas','gimli'],ga:['ga'],me:['me'],pi:['pi'],bo:['bo'],ob:['oldbilbo'],nz:['witchking'],uk:['uruk'],cb:['crebain'],lc:['legolas'],gc:['gimli'],wt:['wormtongue'],ha:['haldir'],aw:['arwen'],fa:['faramir'],el:['elrond','arwen','oldbilbo','galadriel']}};
// who is really with each party in a given scene
// these make one journey each: on the map while they travel, and after that only for their own lines, like any other speaker
const ONCE=['sm','gl','ra','fi','ba','th','da','ob','nz','uk','cb','lc','gc','wt','ha','aw','fa','el'];
// and these are people who leave their own group for a while, in these scenes only
const ONLY={bi:[15,16],lg:[18],sa:[26,31]},alone=(k,i)=>!ONLY[k]||ONLY[k].includes(i);
const crew=(s,k,i)=>{const all=CREW[s][k];if(!alone(k,i))return[];
 if(s==='lotr'){if(k==='me'&&(i===25||i===27))return['me','eowyn'];if(k==='me'&&i===13)return['me','uruk'];if(k==='el')return i===30?['elrond','arwen']:i===31?['elrond','galadriel','oldbilbo']:['elrond'];if(k==='ar'&&i<7)return i===6?['ar','sam']:['ar'];if(k==='pi'&&i>12&&i<21)return['pi','treebeard'];if(k==='fr')return i===6?['fr','arwen']:(i>11&&i<27)||i===29?['fr','sam','gollum']:i<2?['fr']:['fr','sam']}
 else{if(k==='co'&&i===10)return[...all,'bard'];if(k==='ga'&&(i===11||i===14))return['ga','radagast'];if(k==='gl'&&i===14)return['galadriel','radagast'];if(k==='co'&&i===17)return['co'];if(k==='le'&&i===17)return['le'];if(i===12||i===13){if(k==='co')return all.filter(m=>!STAY.includes(m));if(k==='le'&&i===13)return[...all,...STAY]}}
 return all};
// Besides Bilbo and Thorin, a Dwarf is on the map only while saying a line. The one place kept for the speaker stays empty in between, so nobody else has to move
const along=(p,k)=>leg.at[k][0]+(leg.at[k][1]-leg.at[k][0])*p; // how far along the whole journey
// which of its journeys in this scene a party is on, or made last: 0 for the first. Rides may differ: 'pony>' means ponies first, then on foot
const legNo=k=>{let n=-1;for(const s of STEPS){if(!leg&&s.say===talk)break;if(s.ks?.includes(k))n++;if(s===leg)break}return Math.max(0,n)};
const pick=(v,k)=>{const r=v?.includes('>')?v.split('>')[legNo(k)]:v;return r&&/^(boat|barrel)/.test(r)&&!sailing(k)?null:r}; // they only sit in a boat while it is on the water
const goText=k=>{const n=leg?legNo(k):0;return(n&&[ONWARD[saga][beat]?.[k]].flat()[n-1])||GO[saga][beat][k]};
const moving=k=>!!leg&&prog<1&&leg.ks.includes(k);
const talker=(s,k,i)=>{const l=TALK[s][i].map(l=>DW.find(m=>NAME[m]===l[0])),m=!leg&&l[talk];return[m,...l].find(m=>m&&crew(s,k,i).includes(m))};
// who fights whom on Ravenhill, during which line: [line, the one who strikes, the one who falls]; and who lies on the ground from which line on
const DUEL={hobbit:{16:[[3,'az','fili'],[4,'bolg','kili'],[5,'le','bolg'],[6,'thorin','az']]},lotr:{13:[[1,'uruk','orc']]}},FALLEN={hobbit:{4:{greatgoblin:9},5:{thorin:4},16:{fili:3,kili:4,bolg:5,az:6,thorin:9}},lotr:{5:{fr:3},13:{orc:1},18:{haldir:9},27:{theoden:4,witchking:7}}};
// small things that happen to one person during their own line: [what, who, line]
const TRICK={hobbit:{3:['dip','co',7],4:['vanish','co',6]},lotr:{0:['vanish','oldbilbo',3],4:['vanish','fr',1],11:['dip','sam',7],14:['dip','fr',2],18:['fall','ar',0]}},trick=m=>{const q=!leg&&TRICK[saga]?.[beat];return q&&q[1]===m&&q[2]===talk?q[0]:null};
const duelNow=()=>leg?null:DUEL[saga][beat]?.find(d=>d[0]===talk),fell=m=>FALLEN[saga][beat]?.[m],isDown=m=>(leg?leg.cue:talk)>=fell(m),isDead=m=>(leg?leg.cue:talk)>=fell(m)+({thorin:beat===5?99:2,theoden:5,fr:99}[m]||0),climbs=m=>(m==='fili'||m==='kili')&&fell(m)&&(leg?leg.cue:talk)>=2.5;
// a line that starts with * is something done, not something said
const said=q=>q[1][0]==='*'?`<div class="deed"><b>${q[0]}</b>${q[1].slice(1)}</div>`:`“${q[1]}”<b>${q[0]}</b>`;
const onMap=(s,k,i)=>{const t=talker(s,k,i);return crew(s,k,i).filter(m=>!away(s,i,m,k)&&(!DW.includes(m)||m===t||k==='fi'||!!brawl(s,i)?.[2].includes(m)||climbs(m))&&!(m==='treebeard'&&(i===13&&(leg?leg.cue:talk)<5||moving(k)&&ON.cr&&RIDE[s][i][k])))};
// everyone else who speaks in a scene, and where: [face, name, place]
// and these stay in sight for a while, not only for their own lines: who, from which line to which, and where if they say nothing
const HERE={hobbit:{3:{Galadriel:[0,3.4]},7:{Beorn:[3,9]},10:{'Kíli':[7,9,'laketown']},12:{'Kíli':[8,8,'laketown'],Smaug:[[1,7.4],[8.6,10]]},13:{Bard:[2,4]},14:{Elrond:[0,2,'dolguldur'],Saruman:[0,2]},17:{Tauriel:[-1,2.4,'ravenhill'],Thranduil:[[0,2.4,'ravenhill'],[5.6,7,'elvenking']],Balin:[2.6,5.4,'erebor'],'Dáin':[3.6,5.4,'erebor'],'Old Bilbo':[11.6,13,'hobbiton']},16:{Beorn:[7,8,[832,-150]]}},lotr:{0:{Bilbo:[0,4]},3:{Saruman:[2,3.4]},7:{Elrond:[0,6]},10:{Galadriel:[1,6]},16:{'Théoden':[-1,4.4],Wormtongue:[0,3.4]},17:{Faramir:[2,6]},18:{Haldir:[1,13],'Théoden':[1,13],'Éomer':[12,13,[340,430]]},20:{Faramir:[0,4]},22:{Elrond:[-1,.4,'rivendell'],'Théoden':[5,6],Denethor:[1,2.4]},23:{Denethor:[4,5,'minas']},25:{'King of the Dead':[0,1.4,[371,513]]},13:{Orc:[-1,2.4,[440,362]],'Éomer':[7,7,[430,380]]},30:{Faramir:[0,3,'minas'],'Éowyn':[0,3,'minas']},31:{Rosie:[[0,0,'hobbiton'],[4.4,5,'hobbiton']],'Little Elanor':[4.4,5,'hobbiton']},24:{Elrond:[0,1,'edoras'],'Éowyn':[2,3,'edoras'],'King of the Dead':[4,5,[371,513]]},27:{Denethor:[0,1],'Théoden':[2,8],'Witch-king':[3,7]}}};
// these came on a journey of their own and stay for the rest of the scene
const STAYON={hobbit:{14:['gl'],15:['ba','th'],16:['da']},lotr:{8:['cb'],30:['el'],31:['el']}},stays=(s,k,i)=>!!STAYON[s][i]?.includes(k);
// who comes out of a tower to meet a visitor, and goes to stand beside them
const DOOR={hobbit:{},lotr:{3:['Saruman']}},doorOf=n=>DOOR[saga][beat]?.includes(n),comesOut=n=>doorOf(n)&&!leg&&talk===HERE[saga][beat][n][0];
// where a guest stands during line q: some come twice, to two different places
const hereOf=(s,i,n,q=leg?leg.cue:talk)=>{const h=HERE[s][i]?.[n];return Array.isArray(h?.[0])?h.find(r=>q>=r[0]&&q<=r[1])||h[0]:h};
const there=n=>{const h=hereOf(saga,beat,n),q=leg?leg.cue:talk;return saying(n)&&!(n==='Kíli'&&beat===10)||!!h&&q>=h[0]&&q<=h[1]};
const cast=(s,i)=>{const o=[];for(const n in HERE[s][i]||{}){const h=hereOf(s,i,n);if(h[2])o.push([GUEST[n][0],n,h[2]])}for(const[n,,at]of TALK[s][i]){const w=speaker(n);if(GUEST[n]&&!o.some(q=>q[1]===n)&&!Object.keys(CREW[s]).some(k=>(!ONCE.includes(k)||stays(s,k,i))&&crew(s,k,i).some(m=>NAME[m]===w)))o.push([GUEST[n][0],n,at||ST[s][i][1]])}return o};
// they too are on the map only for their own lines, taking turns in one kept place per location (villains have their own, in the lower row)
const RIDE={hobbit:{1:{co:'pony',ga:'white'},2:{ra:'sled',az:'whitewarg'},3:{az:'whitewarg'},4:{az:'whitewarg'},5:{az:'whitewarg'},6:{'co ga':'eagle'},7:{az:'whitewarg',bl:'warg'},8:{az:'whitewarg',bl:'warg'},9:{bl:'warg',ga:'white',co:'pony>'},10:{co:'barrel>barrel>boat'},11:{ga:'white',ra:'sled'},12:{co:'boat'},14:{ga:'sled',gl:'white',bl:'warg',le:'horse',az:'whitewarg'},15:{ga:'white',th:'elk',az:'whitewarg'},16:{bl:'warg',le:'horse',az:'whitewarg'},13:{bl:'warg',sm:'smaug',fi:'boat'},17:{co:'>pony>pony>pony',ga:'white',le:'horse'}},
lotr:{1:{ga:'horse',nz:'black'},2:{ga:'horse'},3:{ga:'horse'},6:{fr:'>grey+>grey+',ga:'eagle'},11:{'me pi':'>uruks',fr:'>>boat'},7:{bo:'horse',lc:'horse',gc:'pony'},8:{cb:'flock'},12:{'me pi':'uruks'},13:{'me pi':'>ent'},16:{ga:'shadowfax',ar:'horse',wt:'horse'},18:{'ar lg':'horse',ga:'shadowfax'},19:{'me pi':'ent'},21:{'ar me pi':'horse',ga:'shadowfax'},22:{'ga pi':'shadowfax+',aw:'grey',nz:'black'},23:{fa:'horse'},24:{me:'pony','ar el':'horse'},25:{me:'horse+'},27:{me:'horse+',ar:'ship>',nz:'fellbeast'},28:{'ar me':'horse','ga pi':'shadowfax+'},29:{fr:'>>talon',ga:'eagle'},30:{fr:'talon',ga:'eagle','ar me pi':'horse',el:'white'},31:{'me pi sa':'pony',fr:'pony>pony>swan',ga:'shadowfax>swan',el:'white>swan'}}};
// Radagast has his own way of travelling, and Legolas and Gimli share a horse. A plus sign means two people on one animal
const mount=(m,b,k)=>!b||m==='uruk'||m==='bard'&&b==='barrel'?null:m==='radagast'?'sled':b==='horse'&&(k==='ar'||k==='lg')&&(m==='legolas'||m==='gimli')?'horse+':b;
// Gandalf and Pippin sit together, whoever stands between them
const seated=(L,b)=>L.some(q=>b(q)==='shadowfax+')?[...L].sort((p,q)=>(b(q)==='shadowfax+')-(b(p)==='shadowfax+')):L;
// who follows behind a party on its way
const ESCORT={hobbit:{2:{ra:'>warg'},9:{bl:'hunters'},12:{bl:'hunters'},14:{az:'aorc'},15:{az:'aorc',th:'aelf'},16:{co:'kdwarf>',da:'adwarf',bl:'agund'}},lotr:{1:{nz:'nazgul'},6:{fr:'>nazgul>'},16:{ar:'>afolk'},19:{me:'>ents'},20:{fr:'aithil'},11:{uk:'auruk'},18:{lg:'afolk',ga:'riders',ha:'aelf',uk:'auruk'},22:{nz:'amorgul'},23:{fa:'agondor'},25:{ar:'adead'},27:{me:'riders',nz:'aorc',ar:'>adead'},28:{ar:'agondor'}}};
// who leaves the group and joins a fight, on which side of it (-1 left, 1 right), and who faces them. They fight in person, so the battle itself has no lookalikes
const BRAWL={hobbit:{4:{hallgoblin:[1,['thorin','ga','dwalin','kili'],['greatgoblin']]},5:{fpines:[1,['thorin','ga','dwalin','co','kili'],['az']]},10:{friver:[1,['le','tauriel'],[]]},11:{cage:[1,['ga'],[]]},12:{ftown:[1,['le','tauriel'],['bolg']],smaugsit:[1,['smaug'],[]]},14:{fcouncil:[1,['galadriel','saruman','elrond'],[]]},16:{ffive:[-1,['thorin','dain'],[]],feagles:[-1,['dain'],[]]}},
lotr:{5:{fweather:[1,['ar'],[]]},9:{halltroll:[1,['ar','bo','legolas','gimli','ga'],[]],hallbalrog:[-1,['ga'],[]],halledge:[-1,['ga'],[]]},11:{famon:[1,['ar','bo','legolas','gimli'],['uruk']]},17:{fharad:[-1,['faramir'],[]],pool:[1,['gollum'],[]]},18:{auruk:[-1,['ar','legolas','gimli','haldir','theoden'],[]],fhelm:[-1,['ar','legolas','gimli','haldir','theoden'],[]],fbreach:[-1,['ar','legolas','gimli','theoden','haldir'],[]]},20:{fosgiliath:[-1,['faramir'],[]]},26:{fcirith:[-1,['sam'],[]]},21:{palstone:[1,['pi'],[]]},27:{fpelennor:[1,['theoden'],[]],fpelennor2:[1,['ar','legolas','gimli'],[]]},28:{fgate:[-1,['ar','legolas','gimli','ga','me','pi'],[]]}}};
const brawl=(s,i)=>{if(s!==saga||i!==beat||!BRAWL[s][i])return null;const n=leg?leg.cue:talk,w=[...(WILD[s][i]||[])].reverse().find(w=>BRAWL[s][i][w[0]]&&n>=w[4][0]&&n<=w[4][1]);if(!w)return null;const[d,us,them]=BRAWL[s][i][w[0]];return[w,d,w[7]||us,them]};
const WILD={hobbit:{0:[['rune','Gandalf’s mark on the door',1,0,[2,2]]],1:[['trollsalive','Bert, Tom and William',0,[300,46],[0,2.5]],['trolls','The trolls, turned to stone',0,[300,46],[3,4]],['whitewarg','Azog’s white Warg',-1,'weathertop',[6,6]]],2:[['rabbits','Radagast’s rabbit sled',-1,'trolls',[0,1]],['warg','Wargs',1,'trolls',[1,1]]],3:[['giant','Stone giant',1,[441,-62],[4,7]],['giant','Stone giant',1,[434,30],[4,7]]],4:[['hall','',0,0,[-1,7.5]],['hallgoblin','The company fighting the Goblins',0,0,[8,9]],['hall','',0,0,[9.5,12]],['lake','',0,[452,-12],[-1,12]]],5:[['warg','Wargs',-1,0,[1,6]],['fpines','Azog’s Orcs attacking the Dwarves',0,0,[3,6],1],['eagle','Great Eagles',1,0,[6,6]]],6:[['eagle','Great Eagles',1,0,[0,2]]],7:[['bear','Beorn as a bear',1,0,[0,1],1]],8:[['warg','Wargs',1,0,[2,2]]],9:[['butterflies','Blue butterflies',1,'co',[2,2]],['spider','Giant spiders',0,[621,-90],[3,5]]],10:[['friver','Legolas and Tauriel fighting Bolg’s Orcs, who came to kill Thorin',0,[703,-111],[0,2]],['boat','Bard’s barge',0,[733,-126],[4,5]]],11:[['cage','Gandalf’s cage',1,0,[8,8]]],12:[['smaugsit','Smaug on the Lonely Mountain',0,0,[1,10]],['goldfall','A flood of molten gold',0,0,[9,9]],['ftown','Legolas and Tauriel fighting Orcs',0,'laketown',[8,8],1]],13:[['smaug','Smaug',1,0,[0,3]],['smaugfall','Smaug, shot down by Bard’s black arrow',0,[787,-101],[4,4]]],14:[['fcouncil','The White Council fighting the Ringwraiths',0,0,[0,2],1],['agund','Bolg’s army leaving Gundabad',1,'gundabad',[5,5]]],15:[['aelf','Thranduil’s Elves',0,[722,-139],[0,12]]],16:[['adwarf','Dáin’s Dwarves from the Iron Hills',1,0,[0,.9]],['aelf','Thranduil’s Elves',0,[722,-139],[0,.9]],['worm','A were-worm',1,[824,-196],[.5,1]],['ffive','The Battle of the Five Armies',0,[806,-164],[1,1.9],0,0,['dain']],['ffive','',0,[806,-164],[2,2.4]],['ffive','',0,[806,-164],[2.5,7],0,0,['dain'],1],['feagles','The Eagles finishing the battle',0,[806,-164],[7.5,11],0,0,['dain'],1],['beardrop','Beorn, dropped into the battle by an Eagle',0,[832,-150],[7,11]],['eagle','Great Eagles',1,'ravenhill',[11,11]]],17:[['tomb','Thorin, Fíli and Kíli, laid to rest under the Mountain',1,'erebor',[3,5.4]]]},
lotr:{0:[['fireworks','Gandalf’s fireworks',0,0,[0,2]]],2:[['ringfire','The One Ring in the fire',1,0,[2,3]]],10:[['mirror','The mirror of Galadriel',-1,0,[1,4]],['phial','The Light of Galadriel',-1,0,[6,6]]],1:[['guards','Orcs torturing Gollum',1,'baraddur',[0,0]]],3:[['rider','A Black Rider',-1,[0,56],[5,8.4]],['rider','',0,[27,40],[8.5,9]]],4:[['nazgul','The Black Riders',1,0,[4,4]]],5:[['fweather','Strider driving off the Ringwraiths',0,[213,-33],[4,4],1]],6:[['nazgul','The Black Riders',-1,'fr',[2,2]],['flood','The river sweeping the Riders away',0,[370,1],[3,3]]],9:[['halldoors','',0,0,[-1,5]],['watcher','The Watcher in the Water',-1,0,[5,5]],['hallwell','',0,0,[6,7]],['halltroll','Goblins and a cave troll',0,0,[8,9]],['hallbalrog','The Balrog',0,0,[10,10]],['halledge','',0,0,[11,12.4]]],11:[['famon','The Fellowship fighting the Uruk-hai',-1,0,[1,1.9],1]],12:[['auruk','',0,[446,352],[5,99]]],13:[['auruk','',0,[446,352],[0,2]],['feomer','Éomer’s riders destroying the Uruk-hai',0,[446,352],[3,3.6]],['pyre','The Orcs’ bodies, burned by Éomer’s riders',0,[446,352],[3.7,11],0,0,0,1]],14:[['fellbeast','A fell beast',1,0,[5,5]]],15:[['aeast','An army of Easterlings marching into Mordor',-1,0,[0,1]]],17:[['fharad','Faramir’s Rangers ambushing the Haradrim and a Mûmak',0,[702,548],[2,2],1],['pool','The forbidden pool',1,0,[3,4]]],18:[['warg','Saruman’s Wargs',1,[372,420],[0,0]],['auruk','Saruman’s Uruk-hai marching on Helm’s Deep',1,[358,440],[1,2.9]],['fhelm','Elves and Men holding Helm’s Deep against the Uruk-hai',0,0,[4,7],1],['fbreach','The Uruk-hai blowing up the wall',0,0,[8,13],1],['charge','Éomer’s riders, the Rohirrim, charging',0,[366,428],[12,13]]],19:[['fisengard','The Ents fighting Saruman’s Orcs',0,0,[5,5],1],['dam','The Ents breaking the dam and drowning Isengard',0,0,[6,6],1]],20:[['fosgiliath','Gondor fighting the Orcs',0,[684,594],[0,2],1],['fellbeast','A fell beast',1,0,[0,1]]],21:[['orthtop','Saruman and Wormtongue on top of Orthanc',0,'isengard',[2,2]],['orthfall','Wormtongue stabbing Saruman, who falls from Orthanc',0,'isengard',[3,6]],['palstone','Pippin finding the palantír in the water',-1,'isengard',[4,6]]],22:[['fellbeast','The Witch-king’s fell beast',1,'morgul',[2.4,2.6]],['beacon0','The beacons of Gondor',0,[636,572],[3,5]],['beacon1','',0,[604,566],[3,5]],['beacon2','',0,[572,556],[3,5]],['beacon3','',0,[540,546],[3,5]],['beacon4','',0,[508,534],[3,5]],['beacon5','',0,[476,520],[3,5]],['beacon6','',0,[444,504],[3,5]],['beacon7','',0,[426,492],[3,5]]],23:[['bread','Lembas, the Elves’ bread',1,0,[3,3]]],24:[['adead','The Army of the Dead',0,[369,521],[4,5],1]],25:[['adead','The Army of the Dead',0,[369,521],[0,1],1],['adead','',-1,0,[2,4],1],['ship','A black ship',1,[613,745],[2,4],1]],26:[['shelob','Shelob',1,0,[.5,2],1],['webbed','Frodo, wrapped in Shelob’s web',-1,0,[.5,3],1],['carry','Orcs carrying Frodo off to their tower',1,0,[4,4],1],['fcirith','Sam fighting the Orcs of the tower',0,0,[5,5],1]],27:[['fpelennor','Rohan charging Sauron’s army on the Pelennor Fields',0,[580,640],[2,3.4]],['fpelennor','',0,[580,640],[3.5,9.9],0,0,['nobody']],['fellbeast','The Witch-king’s fell beast',1,'pelennor',[3,3.9]],['fpelennor2','The Army of the Dead against the Haradrim and a Mûmak',0,[594,682],[4,9.9]]],28:[['agondor','The armies of Gondor and Rohan',-1,[676,464],[0,3]],['fgate','The last battle, at the Black Gate',0,0,[4,4],1]],29:[['gfall','Gollum falling into the fire with the Ring',0,[800,531],[5,5]]]}};

// scenes with several journeys: who sets off, and before which line of dialogue (a number past the last line: once the talking is over). co:.5 means going only half the way, and the rest later; co:#2 means as far as the second stop. Everyone else travels at the start of the scene
const WHEN={hobbit:{2:'ra:#3@0 az@1 ra@2 co,ga@2',3:'co@0 az@9',4:'co@0 ga@8 az@12',5:'co,ga@0 az@1',7:'co,ga@0 az@0 bl@2',9:'co:#1,ga:#1@0 ga@1 co:#2@1 co,le@7 bl@13',10:'co:#2@0 le@0 co:#3@4 co@6',11:'ga@2 ra@5',12:'co@0 bl@8 le@8',13:'bl@0 sm@0 fi@6',14:'az@0 gl@0 ga@3 bl@5 le@5',15:'ba@0 th@0 ga@4 bi:#2@6 bi@7 az@12',16:'da@0 az@1 co:#1@2 co@3 bi@3 le@3 bl@3',17:'le@3 co:#2@3 co:#3,ga:#1@6 co:#9,ga:#7@8 co@9 ga@12'},
lotr:{0:'ob@9',1:'nz@1 ga@1',7:'bo@0 lc@0 gc@0',9:'ga,fr,ar,me,pi,bo:#4@0 fr,ar,me,pi,bo@13',8:'fr,ar,ga,me,pi,bo:#1@0 cb:#3@0 cb@2 fr,ar,ga,me,pi,bo@3',11:'fr:#5,ar:1,me:#5,pi:#5,bo:1@0 uk@1 me,pi@2 fr:#6@5 fr@9',23:'fr@0 fa@5',24:'el@0 ar@4',26:'fr@0 sa@1',29:'fr:#1@0 fr:#2@3 ga:#1@9 fr,ga@9',31:'fr:#7,me:#7,pi:#7@0 ga:#8,el:#5@1 fr:#8,me:#8,pi:#8@1 fr,ga,el@5 sa,me,pi@5',3:'fr:.5@0 ga@2 fr:.75@4 me,pi:.75@4 fr,me,pi@9',6:'fr:#1,ar:#1,me:#1,pi:#1@0 fr:.96@2 fr@4 ar,me,pi@4 ga@4',12:'fr@0 me,pi@5 ar@9',13:'me:#1,pi:#1@4 me,pi@7 ar:#2@7 ar@11',14:'fr@0 ga@6',16:'ar:#1,ga:#1@0 wt@4 ga@9 ar@9',18:'lg@1 ar@1 ha@1 uk@2 ga@12',19:'me,pi:#1@2 me,pi@5',21:'ar:#1,ga:#1@0 ar,ga,me,pi@7',22:'ga:#1,pi:#1@0 aw:#2@0 aw@0 ga,pi@1 fr@3 nz@3',25:'ar@2 me@9',27:'me@2 nz@3 ar:#2@4 ar@4 ga,pi@10',28:'fr@0 ar,ga,me,pi@0',30:'fr,ga@0 ar,me,pi@0 el@2'}};
// what the journey bubble says on the second half of such a journey
const ONWARD={hobbit:{2:{ra:'Leading the Wargs away from the Dwarves'},9:{co:['Crossing Mirkwood, the quickest way to Erebor','Going to the Elvenking’s halls, the Dwarves as prisoners'],ga:'Riding to the High Fells to see if the Nazgûl’s tombs are empty'},10:{co:['Escaping the Orcs, down to the lake','Hiding on Bard’s barge to get into Lake-town']},15:{bi:'Going back into Erebor to own up to Thorin'},16:{co:'Going up to Ravenhill to kill Azog'},17:{co:['Calling at the Woodland Realm, to settle a debt with Thranduil','Travelling home to the Shire','Going home to Bag End'],ga:['Travelling home to the Shire','Coming to see Bilbo again, sixty years later']}},lotr:{9:{...Object.fromEntries(['fr','ar','me','pi','bo'].map(k=>[k,'Escaping by the eastern gate, without Gandalf']))},13:{me:'Riding on Treebeard’s branches to the Entmoot, the meeting of the Ents',pi:'Riding on Treebeard’s branches to the Entmoot, the meeting of the Ents',ar:'Following Merry and Pippin’s tracks into Fangorn'},3:{fr:['Walking on through the fields towards Bree','Running for the ferry to escape a Black Rider'],me:'Running for the ferry to escape a Black Rider',pi:'Running for the ferry to escape a Black Rider'},11:{fr:['Slipping away to the boats, to go on alone','Paddling across the river, together after all'],me:'Carried off by the Uruk-hai, who take them for the Ring-bearers',pi:'Carried off by the Uruk-hai, who take them for the Ring-bearers'},27:{ar:'Charging off the ships with the Army of the Dead'},29:{fr:['Up to the Cracks of Doom, the only fire that can destroy the Ring','Carried out of the fire in the Eagles’ claws'],ga:'Carried out of the fire in the Eagles’ claws'},8:{...Object.fromEntries(['fr','ar','ga','me','pi','bo'].map(k=>[k,'Climbing Caradhras, because the way south is watched'])),cb:'Flying back to Isengard to tell Saruman'},6:{fr:['Racing the Black Riders across the ford','On to Rivendell, so Elrond can heal Frodo'],ar:'Following Arwen to Rivendell',me:'Following Arwen to Rivendell',pi:'Following Arwen to Rivendell'},16:{ga:'Riding to find Éomer and bring his riders to Helm’s Deep',ar:'Leading Rohan’s people to safety at Helm’s Deep'},19:{me:'Marching on Isengard with the Ents to stop Saruman',pi:'Marching on Isengard with the Ents to stop Saruman'},21:{ar:'Riding back to Edoras to celebrate the victory',ga:'Riding back to Edoras to celebrate the victory'},22:{aw:'Turning back, to ask Elrond to forge the sword for Aragorn',ga:'Reaching Minas Tirith, to make Denethor call for help',pi:'Reaching Minas Tirith, to make Denethor call for help'},31:{fr:['Riding to the Grey Havens, where the ships wait','Sailing into the West'],ga:'Sailing into the West',el:'Sailing into the West',me:['Riding to the Grey Havens, where the ships wait','Going home to the Shire'],pi:['Riding to the Grey Havens, where the ships wait','Going home to the Shire']}}};
const speaker=n=>n==='Strider'?'Aragorn':n;
// [film, place, title, text, {party:[waypoints]}, {party: status note}]
const EAST=[[60,4],'bree','weathertop',[330,-4]],GAP=[[230,250],[290,385]];
const ST={hobbit:[
 ['auj','hobbiton','An unexpected party','Gandalf marks Bilbo’s door, and thirteen Dwarves empty his pantry. Thorin Oakenshield means to take back Erebor from the dragon Smaug, and he needs a burglar. Bilbo signs the contract and runs after them.',{co:['hobbiton'],ga:['hobbiton']}],
 ['auj','trolls','Three hungry trolls','Bert, Tom and William argue over how to cook the company until Gandalf lets in the dawn and turns them to stone. In the troll hoard they find Glamdring, Orcrist and the small blade that Bilbo later names Sting.',{co:EAST.slice(0,3).concat('trolls'),ga:EAST.slice(0,3).concat('trolls'),az:['weathertop']}],
 ['auj','rivendell','Moon-runes in Rivendell','Chased by Warg riders, the company slips into the hidden valley. Radagast and his rabbits lead the Wargs away. Elrond reads the moon-letters on Thorin’s map, and the White Council calls Gandalf in to explain himself.',{co:['rivendell'],ga:['rivendell'],az:[[300,-35]],ra:['rhosgobel','highpass','trolls',[290,62]]},{az:'East of Weathertop'}],
 ['auj','highpass','The battle of the stone giants','Gandalf stays behind to keep the White Council talking while the Dwarves slip away. High in the pass a storm breaks, and the mountains stand up and fight. The company is standing on one of them.',{co:['highpass'],az:[[372,-62]]},{ga:'Still in Rivendell',az:'North of Rivendell'}],
 ['auj','goblin','Riddles in the dark','The floor of a cave drops the company into Goblin-town. Gandalf catches up just in time, and kills the Great Goblin on the way out. Lost below, Bilbo finds a gold ring and wins a riddle game against Gollum. He could kill him, and does not.',{co:['goblin'],ga:['highpass','goblin'],gg:['goblin'],go:['goblin'],az:[[412,-84]]},{az:'In the foothills'}],
 ['auj','pines','Out of the frying pan','The company runs out of the mountains and straight into Azog and his Wargs. They climb the last pine trees at the edge of a cliff and throw burning pine cones. Bilbo stands over the fallen Thorin, and then the Eagles come.',{co:['pines'],ga:['pines'],az:[[446,-102],'pines']}],
 ['auj','carrock','The flight of the Eagles','The Eagles carry everyone out of the fire and set them down on the Carrock, in sight of the Lonely Mountain. Gandalf wakes Thorin, who finally embraces the burglar he doubted.',{co:['carrock'],ga:['carrock']}],
 ['dos','beorn','The skin-changer','The company shelters with Beorn, who is a man by day and a huge bear by night. Azog and his Wargs watch the house from the dark, until Bolg brings a message: his father is summoned to Dol Guldur.',{co:['beorn'],ga:['beorn'],az:[[498,-22],[542,6]],bl:['dolguldur',[535,60],[542,6]]},{az:'Watching Beorn’s house',bl:'Watching Beorn’s house'}],
 ['dos','dolguldur','The hunt changes hands','Azog and Bolg ride to Dol Guldur, where an army is gathering for war. Azog must stay to lead it, so he gives the hunt for Thorin to his son.',{az:[[535,60],'dolguldur'],bl:[[535,60],'dolguldur']}],
 ['dos','elvenking','Spiders in Mirkwood','Gandalf leaves to inspect the tombs in the High Fells. Without him the company loses the path. Bilbo frees them from giant spiders, only for Legolas and Tauriel to march them to Thranduil’s dungeons.',{co:[[546,-76],[652,-92],'elvenking'],ga:[[546,-76],'fells'],le:[[652,-92],'elvenking'],bl:[[680,110],[715,-10],[708,-88],[694,-106]]}],
 ['dos','laketown','Barrels out of bond','Bilbo sends the Dwarves down the river in barrels, with Bolg’s Orcs and the Elves fighting along the banks. Kíli takes a Morgul arrow. Bard, a bargeman, smuggles them into Lake-town. Thorin promises the town a share of the gold, and leaves the wounded Kíli behind with Fíli, Óin and Bofur.',{co:[[697,-123],[715,-120],[725,-131],'laketown'],le:[[709,-111]]},{bl:'On the river, just short of Lake-town'}],
 ['dos','dolguldur','The Necromancer revealed','Gandalf meets Radagast at the empty tombs of the High Fells, and they ride to Dol Guldur. He sends Radagast to fetch Galadriel and goes in alone. He finds an army, and then the thing behind it: Sauron, returned. His staff is destroyed and he is locked in a cage.',{ga:[[532,-36],[545,80],'dolguldur'],ra:['dolguldur','lorien']},{ga:'Prisoner in Dol Guldur'}],
 ['dos','erebor','Inside the Mountain','The last light of Durin’s Day shows the keyhole. Bilbo goes in for the Arkenstone and wakes Smaug. The Dwarves try to drown him in molten gold, but he shakes it off and flies to burn Lake-town.',{co:[[746,-140],'erebor'],bl:['laketown'],le:[[715,-118],'laketown']}],
 ['bfa','laketown','Fire over the water','Smaug destroys Lake-town in a night. Bard rests the last black arrow on his son’s shoulder and shoots through the gap in the dragon’s armour. Smaug falls dead into the lake. The survivors walk to the ruins of Dale.',{bl:[[712,-140],[672,-165],[655,-205]],sm:['erebor',[791,-117]],fi:['laketown',[746,-140],'erebor']},{bl:'On the road to Gundabad'}],
 ['bfa','dolguldur','The White Council strikes','Galadriel, Elrond, Saruman and Radagast free Gandalf and drive Sauron into the East. Far to the north, Legolas and Tauriel scout Gundabad and see a second army ready to march.',{le:[[715,-140],[672,-165],[560,-215],[467,-212]],bl:[[560,-222],'gundabad'],az:[[660,170],[725,20]],gl:['lorien','dolguldur'],ga:['rhosgobel']},{az:'Marching on Erebor',ga:'Free again, at Radagast’s house'}],
 ['bfa','dale','Dragon-sickness','Thorin has his gold and will not share it. Men and Elves gather in Dale. To buy peace, Bilbo secretly hands the Arkenstone to Bard and Thranduil. Thorin finds out and almost throws him off the wall, so Bilbo stays with Gandalf in Dale.',{ga:[[640,120],[720,-20],'dale'],az:[[720,-60],[699,-130]],ba:['laketown','dale'],th:['elvenking',[708,-136],'dale'],bi:['erebor','dale','erebor']},{az:'At the edge of Dale'}],
 ['bfa','dale','The Battle of the Five Armies','Dáin’s Dwarves arrive, and Azog’s Orcs break out of the ground. Thorin climbs Ravenhill with Fíli and Kíli. Azog kills Fíli, Bolg kills Kíli, and Legolas kills Bolg. Thorin and Azog kill each other. The Eagles bring Beorn and sweep the last Orcs away.',{bi:['dale','ravenhill'],co:['dale','ravenhill'],da:['ironhills','dale'],le:[[560,-215],[672,-165],[712,-140],'dale','ravenhill'],az:[[692,-152],'ravenhill'],bl:[[560,-232],[680,-200],'ravenhill']},{az:'Killed by Thorin on Ravenhill',bl:'Killed by Legolas on Ravenhill'}],
 ['bfa','hobbiton','There and back again','Thorin, Fíli and Kíli are laid to rest under the Mountain, and Dáin is crowned King. Bilbo stops at Thranduil’s gate to give him a necklace, and rides home to find his furniture being auctioned. He still has the ring. Sixty years later, there is a knock at the door.',{co:['erebor',[697,-122],'elvenking',[640,-190],'beorn','rivendell',[219,13],'bree','buckland','hobbiton'],ga:['elvenking',[640,-190],'beorn','rivendell',[219,13],'bree','buckland','hobbiton'],le:['ravenhill',[640,-222],[560,-212]]},{ga:'Parts from Bilbo at the Shire’s edge',az:'Dead',bl:'Dead',le:'Legolas rides north to find Strider'}]
],lotr:[
 ['fotr','hobbiton','A long-expected party','Bilbo turns 111, makes a rude speech and vanishes. With some pushing from Gandalf he leaves his magic ring to Frodo and sets off for Rivendell.',{fr:['hobbiton'],ga:['hobbiton'],ob:['hobbiton','bree',[219,13],'rivendell']}],
 ['fotr','minas','The scroll of Isildur','In Barad-dûr, Gollum is tortured until he screams two words, and the Black Riders set out for the Shire. Uneasy about Bilbo’s ring, Gandalf rides to Minas Tirith. Deep in the archives he finds Isildur’s own account of the One Ring, and learns that fire will show its hidden writing.',{ga:['bree',[190,190],[280,395],'edoras',[540,484],[636,540],'minas'],nz:['morgul',[676,500],[500,440],[290,385],[190,190],[70,50]]}],
 ['fotr','hobbiton','The shadow of the past','Gandalf hurries back to Bag End and throws the ring in the fire. The letters appear. It is the One Ring, and Sauron is looking for it, so Frodo has to leave the Shire. Sam, caught listening under the window, has to go with him.',{ga:[[636,540],[540,484],'edoras',[280,395],[190,190],'bree','hobbiton']}],
 ['fotr','buckland','A shortcut to mushrooms','Frodo and Sam set off on foot, and Sam stops in a field, one step from the farthest he has ever been from home. Gandalf asks Saruman for help and ends up a prisoner on top of Orthanc. Then the two hobbits bump into Merry and Pippin in Farmer Maggot’s crop, and a Black Rider hunts them all to the ferry.',{fr:['buckland'],me:[[8,34],[30,15],'buckland'],pi:[[8,34],[30,15],'buckland'],ga:['bree',...GAP,'isengard']},{ga:'Prisoner in Orthanc'}],
 ['fotr','bree','The Prancing Pony','Gandalf is not there. The Ring slips onto Frodo’s finger in the crowded inn, and the Nazgûl feel it. A Ranger called Strider hides the hobbits and leads them into the wild.',{fr:['bree'],me:['bree'],pi:['bree'],ar:['bree']}],
 ['fotr','weathertop','A knife in the dark','Five Ringwraiths climb the ruined watchtower. Frodo puts on the Ring and the Witch-king stabs him with a Morgul blade. Strider drives them off with fire.',{fr:['weathertop'],me:['weathertop'],pi:['weathertop'],ar:['weathertop']}],
 ['fotr','rivendell','Flight to the ford','Arwen rides for Rivendell with the dying Frodo, all nine Riders behind her, and calls up the river to sweep them away. Gandalf escapes from Orthanc on the back of an Eagle.',{fr:['trolls','rivendell'],me:['trolls','rivendell'],pi:['trolls','rivendell'],ar:['trolls','rivendell'],ga:[[360,180],'rivendell']}],
 ['fotr','rivendell','The Council of Elrond','The Ring can only be destroyed in Mount Doom. As everyone argues, Frodo says he will take it. Eight others join him: Sam, Merry, Pippin, Gandalf, Aragorn, Legolas, Gimli and Boromir.',{bo:['minas',[636,540],[540,484],'edoras',[290,385],[230,250],[352,66],'rivendell'],lc:['elvenking',[652,-92],'beorn','highpass','rivendell'],gc:['erebor',[712,-140],[672,-165],[600,-215],[530,-120],'highpass','rivendell']}],
 ['fotr','caradhras','The pass of Caradhras','Saruman sends his crows out from Isengard, and they find the Fellowship on the road south. So the company tries the mountain instead. Saruman’s voice on the wind brings the snow down on them. Frodo chooses the other road: the Mines.',{...Object.fromEntries(['fr','ar','ga','me','pi','bo'].map(k=>[k,[[365,50],[395.5,78],[404.5,88],[410,96],[425.5,95]]])),cb:['isengard',[290,215],[340,110],[318,160],[318,240],'isengard']}],
 ['fotr','moria','The bridge of Khazad-dûm','At the Doors of Durin, Frodo solves the riddle: the password is the Elvish word for friend. The Watcher in the Water attacks and drives them inside, but Moria is a tomb. The Fellowship fights Goblins and a cave troll beside Balin’s grave, then runs for the bridge. Gandalf breaks it under the Balrog, and is pulled down after it.',Object.fromEntries(['fr','ar','ga','me','pi','bo'].map(k=>[k,[[434,116],[433,140],[425,153],'moria',...k==='ga'?[]:[[446,166]]]])),{ga:'Fallen with the Balrog'}],
 ['fotr','lorien','The mirror of Galadriel','The survivors rest in the golden wood. Frodo sees the Shire burning in Galadriel’s mirror and offers her the Ring. She refuses it, and sends them down the river with gifts.',{fr:['lorien'],ar:['lorien'],me:['lorien'],pi:['lorien'],bo:['lorien']}],
 ['fotr','amonhen','The breaking of the Fellowship','Boromir tries to take the Ring, then dies defending Merry and Pippin from the Uruk-hai. The two hobbits are carried off. Frodo leaves for Mordor alone, except that Sam will not let him.',Object.fromEntries(['fr','ar','me','pi','bo'].map(k=>[k,[[535,185],[556,260],[592,335],[600,384],'amonhen',...(k==='fr'?[[600.3,413],[601,399],[609,392.5]]:k==='me'||k==='pi'?[[552,404]]:[])]]).concat([['uk',['isengard',[430,400],[530,402],[560,410]]]]))],
 ['ttt','emynmuil','The taming of Sméagol','Frodo and Sam are walking in circles. They catch Gollum creeping down a cliff after them. Frodo pities him, takes his oath, and makes him their guide. Out on the plains, the Uruk-hai run for Fangorn with Merry and Pippin, and three hunters run after them.',{fr:['emynmuil'],me:[[530,402],[500,400],[440,362]],pi:[[530,402],[500,400],[440,362]],ar:[[554,412],[530,402]]},{me:'At the edge of Fangorn',pi:'At the edge of Fangorn',ar:'On the Orcs’ trail',bo:'Died defending Merry and Pippin'}],
 ['ttt','fangorn','The Three Hunters','The Uruk-hai stop for the night at the edge of Fangorn, and Éomer’s riders fall on them. The hobbits slip away into the trees and the arms of Treebeard. Aragorn, Legolas and Gimli arrive to find a pile of burning Orcs.',{ar:[[500,400],[430,380],[420,372],'fangorn'],me:[[418,338],[404,345],[386,352]],pi:[[418,338],[404,345],[386,352]]},{me:'Deep in Fangorn',pi:'Deep in Fangorn'}],
 ['ttt','marshes','The passage of the marshes','Gollum leads the hobbits through a bog full of dead faces and small lights. Frodo falls in, and Gollum pulls him out. A Nazgûl passes overhead on a winged beast. In Fangorn, the three hunters find Gandalf alive, sent back as the White.',{fr:['marshes'],ga:['lorien',[450,280],'fangorn']}],
 ['ttt','blackgate','The Black Gate is closed','The gate opens only to let an army in. Frodo is ready to try anyway, until Gollum offers to lead him over the mountains instead.',{fr:['blackgate']}],
 ['ttt','edoras','The king of the Golden Hall','Gandalf the White rides with the hunters to Edoras. He breaks Saruman’s hold on King Théoden, and Wormtongue is thrown out.',{ga:['edoras',[430,400]],ar:['edoras',[352,452]],wt:['edoras',[345,415],'isengard']},{ga:'Out on the plains of Rohan',ar:'On the road to Helm’s Deep'}],
 ['ttt','henneth','The forbidden pool','Faramir’s Rangers ambush the Haradrim and their Mûmakil and capture the hobbits. To save Gollum’s life Frodo lures him into a trap, and loses his trust. Faramir learns about the Ring.',{fr:['henneth']}],
 ['ttt','helm','The battle of Helm’s Deep','Wargs attack the refugees on the road and Aragorn goes over a cliff, but he returns in time. Haldir brings Elven archers from Lothlórien, and falls when ten thousand Uruk-hai breach the wall. At dawn on the fifth day Gandalf comes, with Éomer’s riders.',{ar:[[362,418],'helm'],lg:[[352,452],'helm'],ha:['lorien',[450,280],[400,410],'helm'],uk:['isengard',[354,386],[366,408],[346,430]],ga:[[400,410],[340,430]]}],
 ['ttt','isengard','The last march of the Ents','The Ents decide not to fight, until Pippin steers Treebeard past the trees Saruman has cut down. They tear Isengard apart and break the dam over it.',{me:[[354,370],'isengard'],pi:[[354,370],'isengard']}],
 ['ttt','osgiliath','The ruins of Osgiliath','Faramir takes the Ring towards his father. In the ruined city Frodo nearly gives it to a Nazgûl. Sam talks about the great stories, and Faramir lets them go.',{fr:[[695,548],'osgiliath']}],
 ['rotk','edoras','The palantír','The friends meet again at flooded Isengard. Wormtongue stabs Saruman, who falls from Orthanc, and Pippin finds his seeing stone in the water. Back in Edoras, Pippin looks into it and Sauron looks back. Gandalf learns that Minas Tirith is the next target.',{ar:['isengard','edoras'],ga:['isengard','edoras'],me:['edoras'],pi:['edoras']}],
 ['rotk','minas','The beacons are lit','Gandalf takes Pippin to Minas Tirith, where the steward Denethor refuses to call for aid. The Witch-king’s army marches out of Minas Morgul. Pippin climbs up and lights the beacon himself. Fire leaps from peak to peak to Rohan.',{ga:[[540,484],[636,540],'minas'],pi:[[540,484],[636,540],'minas'],fr:[[706,608]],aw:['rivendell','trolls','rivendell'],nz:['morgul',[708,572],'osgiliath']}],
 ['rotk','morgul','The stairs beneath Minas Morgul','Frodo and Sam climb the secret stairs above the dead city. Gollum turns Frodo against Sam with a few crumbs of lembas, and Sam is sent home.',{fr:[[722,598],[737,588],[741,571.5]],fa:['minas','osgiliath']}],
 ['rotk','dunharrow','The Paths of the Dead','Elrond brings Aragorn the sword Andúril, forged from the shards of Narsil. Éowyn hides Merry on her horse and rides to war. Aragorn, Legolas and Gimli go under the mountain to call on an army of oathbreakers.',{ar:['dunharrow'],el:['rivendell',[352,66],[230,250],[290,385],'edoras']}],
 ['rotk','pelargir','The black ships','Aragorn, Legolas and Gimli come out of the mountains with the Army of the Dead and march south to the harbour of Pelargir. They take the black ships of Sauron’s allies, the Corsairs, and sail for Minas Tirith.',{ar:[[425,560],[530,650],'pelargir'],me:[[470,505]]},{me:'On the road to Minas Tirith'}],
 ['rotk','cirith','Shelob’s lair','Gollum abandons Frodo in the giant spider’s tunnel. She stings him, and Sam comes back and beats her with Sting and the Light of Galadriel. Thinking Frodo is dead, Sam takes the Ring. Orcs carry Frodo to their tower, and Sam fights his way in to get him out.',{fr:['cirith'],sa:[[731,574],'cirith']}],
 ['rotk','minas','The battle of the Pelennor Fields','Denethor loses his mind and burns himself on a pyre, but Pippin and Gandalf save Faramir. Rohan charges at dawn. Théoden falls to the Witch-king. Aragorn lands from the black ships with the Army of the Dead. The Witch-king says no man can kill him, and Éowyn, with Merry’s help, does.',{me:[[540,484],[636,540],[674,577],'pelennor'],ar:[[653,664],[664,636],[619,674]],nz:['osgiliath','pelennor'],ga:['pelennor'],pi:['pelennor']}],
 ['rotk','blackgate','For Frodo','Aragorn marches the last few thousand to the Black Gate so that Sauron’s Eye will look away from two hobbits crossing Gorgoroth dressed as Orcs.',{ar:['osgiliath',[676,500],'blackgate'],ga:['osgiliath',[676,500],'blackgate'],me:['osgiliath',[676,500],'blackgate'],pi:['osgiliath',[676,500],'blackgate'],fr:[[757,556],[770,553]]},{fr:'Crossing the plain of Gorgoroth'}],
 ['rotk','doom','The end of all things','Sam carries Frodo up the mountain. At the edge, Frodo claims the Ring. Gollum bites it from his hand and falls with it into the fire. Sam pulls Frodo back from the edge, Barad-dûr collapses, and Gandalf comes with the Eagles.',{fr:[[779,540],[794,511.5],[772,497]],ga:[[812,506],[786,493]]}],
 ['rotk','minas','The King is crowned','Aragorn is crowned and marries Arwen. Faramir, healed of his wounds, stands with Éowyn. When the four hobbits begin to bow, the King stops them, and the whole city kneels instead.',{fr:[[745,500],[680,500],'minas'],ar:['minas'],ga:[[745,500],[680,500],'minas'],me:['minas'],pi:['minas'],el:['rivendell',[352,66],[230,250],[290,385],'edoras',[540,484],[636,540],'minas']}],
 ['rotk','havens','The Grey Havens','The hobbits go home, and Sam marries Rosie. Four years after Weathertop, the wound has not healed. Frodo sails west with Bilbo, Gandalf and the Elves, and Sam rides home to Rosie and little Elanor. “Well, I’m back,” he tells them.',Object.fromEntries(['fr','ga','me','pi'].map(k=>[k,[[636,540],[540,484],'edoras',[264,398],[190,190],'bree','hobbiton','havens',k==='fr'||k==='ga'?[-285,23]:'hobbiton']]).concat([['sa',['havens','hobbiton']],['el',['rivendell',[219,13],'bree','hobbiton','havens',[-285,23]]]])),{fr:'Frodo sails; Sam goes home',ga:'Sails into the West',ar:'Aragorn reigns in Minas Tirith'}]
]};
// what each party is doing in each scene, same order as ST; keys may name several parties
const ACT={hobbit:[
 {co:'Emptying Bilbo’s pantry',ga:'Recruiting a burglar'},
 {co:'Arguing with hungry trolls',ga:'Letting in the dawn',az:'Hunting for Thorin'},
 {co:'Reading moon-runes with Elrond',ga:'Facing the White Council',az:'Raging at his scouts'},
 {co:'Dodging boulders',ga:'Stalling the White Council',az:'Following the trail'},
 {co:'Trading riddles with Gollum',ga:'Slaying the Great Goblin',az:'Closing in on the mountains',gg:'Questioning his prisoners',go:'Losing a riddle game'},
 {co:'Clinging to burning pines',ga:'Calling the Eagles',az:'Attacking the burning pines'},
 {co:'Looking out at the Lonely Mountain',ga:'Waking Thorin',az:'Losing his prey'},
 {co:'Sheltering with a skin-changer',ga:'Winning over Beorn',az:'Lying in wait outside',bl:'Bringing word from Dol Guldur'},
 {co:'Resting at Beorn’s house',ga:'Resting at Beorn’s house',az:'Taking command of an army',bl:'Taking over the hunt'},
 {co:'Fighting giant spiders',ga:'Searching empty tombs',le:'Capturing the Dwarves',bl:'Tracking the Dwarves to the gates'},
 {co:'Escaping in barrels',le:'Fighting Orcs on the river',bl:'Attacking the barrels'},
 {ga:'Battling the Necromancer',az:'Marching out to war',bl:'Closing in on Lake-town'},
 {co:'Stealing from a dragon',bl:'Raiding Lake-town',le:'Defending Lake-town from Orcs',ga:'Locked in a cage'},
 {co:'Watching Lake-town burn',bl:'Riding for a second army',le:'Helping Bard’s children escape',ga:'Locked in a cage'},
 {co:'Searching for the Arkenstone',bl:'Gathering Gundabad’s army',ga:'Freed by the White Council',le:'Spying on Gundabad',az:'Marching on Erebor'},
 {co:'Giving away the Arkenstone',bl:'Leading Gundabad’s army out',ga:'Warning of Azog’s army',az:'Closing in on Erebor'},
 {co:'Fighting on Ravenhill',ga:'Defending Dale',le:'Fighting Bolg',az:'Dueling Thorin',bl:'Fighting Legolas'},
 {co:'Riding home at last',ga:'Seeing Bilbo home'}],
lotr:[
 {fr:'Celebrating Bilbo’s birthday',ga:'Setting off fireworks'},
 {fr:'Keeping the Ring safe',ga:'Reading Isildur’s scroll'},
 {fr:'Learning what the Ring is',ga:'Testing the Ring in the fire'},
 {'fr me pi':'Running from a Black Rider',ga:'Held prisoner by Saruman'},
 {'fr me pi':'Hiding from the Nazgûl',ar:'Guarding the hobbits',ga:'Held prisoner by Saruman'},
 {fr:'Stabbed by the Witch-king','me pi':'Trying to shield Frodo',ar:'Fighting Ringwraiths with fire',ga:'Held prisoner by Saruman'},
 {fr:'Racing Arwen’s horse to the ford','ar me pi':'Following to Rivendell',ga:'Escaping on an Eagle'},
 {fr:'Volunteering to take the Ring','ar ga me pi':'Joining the Fellowship',bo:'Warning them about Mordor'},
 {'fr ar ga me pi bo':'Struggling through the snow'},
 {'fr ar me pi bo':'Running for the bridge',ga:'Holding off the Balrog'},
 {fr:'Looking into Galadriel’s mirror','ar me pi bo':'Mourning Gandalf'},
 {fr:'Slipping away by boat',ar:'Fighting the Uruk-hai','me pi':'Captured by Uruk-hai',bo:'Defending Merry and Pippin'},
 {fr:'Catching Gollum',ar:'Tracking the Uruk-hai','me pi':'Carried off by Uruk-hai'},
 {fr:'Following Gollum',ar:'Searching for the hobbits','me pi':'Meeting Treebeard'},
 {fr:'Crossing the marshes',ar:'Finding Gandalf alive',ga:'Returning as the White','me pi':'Riding on Treebeard'},
 {fr:'Hiding from a Nazgûl','ar ga':'Freeing King Théoden','me pi':'Waiting on the Ents'},
 {fr:'Watching the Black Gate',ar:'Leaving Edoras',ga:'Riding to find Éomer','me pi':'Waiting on the Ents'},
 {fr:'Captured by Faramir',ar:'Guarding the refugees',ga:'Riding to find Éomer','me pi':'Pleading with the Ents'},
 {fr:'Held by Faramir',ar:'Defending the wall',ga:'Charging in at dawn','me pi':'Pleading with the Ents'},
 {fr:'Held by Faramir','ar ga':'Winning at Helm’s Deep','me pi':'Storming Isengard'},
 {fr:'Facing a Nazgûl','ar ga':'Looking east to Mordor','me pi':'Raiding Saruman’s stores'},
 {fr:'Following Gollum again','ar me':'Celebrating the victory',ga:'Questioning Pippin',pi:'Looking into the palantír'},
 {fr:'Nearing Minas Morgul',ar:'Seeing the beacons',ga:'Pleading with Denethor',me:'Joining Rohan’s riders',pi:'Lighting the beacon'},
 {fr:'Climbing the secret stairs',ar:'Mustering with Rohan',ga:'Preparing the defences',me:'Mustering with Rohan',pi:'Serving Denethor'},
 {fr:'Climbing the secret stairs',ar:'Summoning the Dead',ga:'Defending the city',me:'Riding with Éowyn',pi:'Serving Denethor'},
 {fr:'Climbing the secret stairs',ar:'Seizing the black ships',ga:'Defending the city',me:'Riding to war',pi:'Serving Denethor'},
 {fr:'Fighting Shelob',ar:'Sailing up the Anduin',ga:'Defending the city',me:'Riding to war',pi:'Defending the city'},
 {fr:'Escaping the Orc tower',ar:'Leading the Army of the Dead',ga:'Defending the city',me:'Stabbing the Witch-king',pi:'Searching for Merry'},
 {fr:'Marching in Orc armour','ar ga me pi':'Drawing out Sauron’s army'},
 {fr:'Destroying the Ring','ar ga me pi':'Fighting at the Black Gate'},
 {'fr ga me pi':'Honouring the new King',ar:'Being crowned King'},
 {fr:'Saying goodbye',ga:'Sailing west','me pi':'Waving from the quay',ar:'Ruling Gondor'}]};
// how each party travelled into a scene, by scene number; every route needs an entry
const GO={hobbit:{
 1:{'co ga':'Riding east to win back Erebor'},2:{ra:'Racing to warn Gandalf about Dol Guldur','co ga':'Running to Rivendell to escape the Wargs',az:'Following the trail to catch Thorin'},
 3:{co:'Slipping out of Rivendell before the White Council can stop them',az:'Tracking the Dwarves into the mountains'},
 4:{co:'Falling through a cave floor into Goblin-town',ga:'Hurrying after the Dwarves to rescue them',az:'Closing in to catch the Dwarves'},
 5:{'co ga':'Running down the mountain to escape the Goblins',az:'Crossing the mountains to trap the Dwarves'},6:{'co ga':'Flying to the Carrock, safe from Azog'},
 7:{'co ga':'Running to Beorn’s house to hide from the Orcs',az:'Hunting the Dwarves to Beorn’s door',bl:'Bringing his father a message from Dol Guldur'},8:{'az bl':'Riding to Dol Guldur, where the Necromancer has called them'},
 9:{'co ga':'Riding Beorn’s ponies to the edge of Mirkwood',le:'Going to the Elvenking’s halls, the Dwarves as prisoners',bl:'Riding around Mirkwood to catch the Dwarves'},
 10:{co:'Escaping down the river in barrels',le:'Running after the Orcs along the river'},11:{ga:'Riding to Dol Guldur to unmask the Necromancer',ra:'Taking Gandalf’s message to Galadriel in Lothlórien'},
 12:{co:'Sailing to Erebor to find the secret door by Durin’s Day',bl:'Sneaking into Lake-town to finish the Dwarves',le:'Chasing the Orcs into Lake-town, and hoping to heal Kíli'},13:{bl:'Riding to Gundabad to fetch a second army',sm:'Flying to burn Lake-town for helping the Dwarves',fi:'Crossing the lake to find Thorin in Erebor'},
 14:{bl:'Riding on to Gundabad to lead out its army',le:'Riding to Gundabad to see what Bolg is planning',az:'Marching his army north to take Erebor',gl:'Coming to Dol Guldur to rescue Gandalf',ga:'Escaping to Radagast’s house, where Gandalf can recover'},
 15:{ga:'Riding to Dale to warn them about Azog’s army',az:'Bringing his army to the edge of Dale',bi:'Sneaking out to give Bard and Thranduil the Arkenstone',ba:'Leading Lake-town’s survivors to shelter in Dale',th:'Marching to Dale to claim his people’s white gems'},
 16:{bi:'Climbing to Ravenhill to warn Thorin about Bolg',co:'Charging out of Erebor with his Dwarves to join the battle',le:'Racing to Ravenhill to warn Thorin about Bolg',az:'Taking Ravenhill, to command his army from there',bl:'Bringing the Gundabad army to finish the battle',da:'Bringing a Dwarf army to help his cousin Thorin'},17:{co:'Going down to Erebor to say goodbye',ga:'Calling at the Woodland Realm, to settle a debt with Thranduil',le:'Going north to find a Ranger called Strider'}},
lotr:{
 0:{ob:'Leaving the Shire, to live in peace in Rivendell'},
 1:{nz:'Leading the Black Riders to the Shire to find Baggins',ga:'Riding to Minas Tirith to find out what Bilbo’s ring is'},2:{ga:'Hurrying back to test the ring in Frodo’s fire'},
 3:{fr:'Leaving the Shire to keep the Ring safe','me pi':'Running from Farmer Maggot with his vegetables',ga:'Riding to Isengard to ask Saruman for help'},4:{'fr me pi':'Walking to Bree to meet Gandalf'},
 5:{'fr ar me pi':'Hiking to Weathertop, off the roads the Nazgûl are watching'},6:{'fr ar me pi':'Carrying Frodo towards Rivendell, before the wound kills him',ga:'Flying to Rivendell, free from Saruman’s tower'},
 7:{bo:'Sent to the Council by Denethor, who suspects the Ring has been found',lc:'Riding from Mirkwood to the Council, to speak for the Elves',gc:'Coming from Erebor to the Council, to speak for the Dwarves'},
 8:{'fr ar ga me pi bo':'Going south, to cross at the Gap of Rohan',cb:'Sent from Isengard to spy on the Fellowship'},9:{'fr ar ga me pi bo':'Going through Moria because snow blocked the pass'},
 10:{'fr ar me pi bo':'Fleeing Moria to find safety in Lothlórien'},11:{'fr ar me pi bo':'Paddling down the Anduin towards Mordor',uk:'Sent by Saruman to catch the hobbits'},
 12:{fr:'Crossing Emyn Muil to find a way into Mordor','me pi':'Being carried off to Isengard by Uruk-hai',ar:'Chasing the Uruk-hai to save Merry and Pippin'},
 13:{ar:'Following the Orcs’ trail to find Merry and Pippin','me pi':'Escaping into Fangorn while Éomer attacks the Orcs'},
 14:{fr:'Crossing the marshes to reach the Black Gate',ga:'Back from the dead, and on his way to find Aragorn'},
 15:{fr:'Going to the Black Gate to get into Mordor'},16:{'ar ga':'Riding to Edoras to free the king from Saruman',wt:'Fleeing to Isengard to tell Saruman everything'},
 17:{fr:'Heading south to Gollum’s secret way into Mordor'},18:{lg:'Reaching Helm’s Deep with Rohan’s people, sure that Aragorn is dead',ar:'Left for dead after his fall, he sees Saruman’s army and rides to warn Helm’s Deep',ha:'Bringing Elves from Lothlórien to help defend Helm’s Deep',uk:'Marching from Isengard to destroy Rohan',ga:'Bringing Éomer’s riders to save Helm’s Deep'},
 19:{'me pi':'Getting Treebeard to carry them past the trees Saruman cut down'},20:{fr:'Being taken to Osgiliath, because Faramir wants the Ring for Gondor'},
 21:{'ar ga':'Riding to Isengard to face Saruman','me pi':'Riding back to Edoras to celebrate the victory'},22:{'ga pi':'Riding to Minas Tirith to warn of Sauron’s attack',aw:'Leaving for the Grey Havens, as her father wishes',nz:'Leading his army out to take Osgiliath',fr:'Going to Minas Morgul, where Gollum knows a way in'},
 23:{fr:'Going to the secret stairs, to climb into Mordor',fa:'Charging at Osgiliath, because his father ordered it'},24:{ar:'Taking the Paths of the Dead, to call an old army to war',el:'Bringing Aragorn the sword Andúril'},
 25:{ar:'Leading the Army of the Dead through the mountains to capture the black ships',me:'Riding in secret to defend Minas Tirith'},26:{fr:'Climbing to the tunnel that leads into Mordor',sa:'Climbing back up to save Frodo from Gollum'},
 27:{'ga pi':'Searching the battlefield for Merry',nz:'Swooping down on King Théoden',me:'Riding with Rohan to break the siege',ar:'Sailing to Minas Tirith to join the battle'},28:{'ar ga me pi':'Marching on the Black Gate to draw Sauron’s eye from Frodo',fr:'Crossing Mordor in Orc armour to reach Mount Doom'},
 29:{fr:'Climbing Mount Doom to destroy the Ring',ga:'Flying in with two more Eagles to rescue Frodo and Sam'},30:{'fr ga':'Flown out of Mordor by the Eagles','ar me pi':'Riding back to crown Aragorn King',el:'Bringing Arwen to Minas Tirith to marry Aragorn'},31:{'fr me pi':'Going home to the Shire, at last','ga el':'Bringing old Bilbo to the last ship into the West',sa:'Going home to the Shire'}}};
for(const s in GO)GO[s]=ST[s].map((_,i)=>Object.fromEntries(Object.entries(GO[s][i]||{}).flatMap(([k,t])=>k.split(' ').map(q=>[q,t]))));
// what is said in each scene, in order: Speaker|line (or Speaker|line|place, if spoken elsewhere), scenes separated by a dash. Famous lines are from memory, the rest written for the map
const TALK={hobbit:`Gandalf|I’m looking for a burglar, to share in an adventure.
Bilbo|Adventures? Nasty things. They make you late for dinner!
Gandalf|*scratches a secret mark on Bilbo’s round green door, for the Dwarves to find.
Thorin|So this is the Hobbit. He looks more like a grocer than a burglar.
Thorin|*sings of the Misty Mountains, and of the home and gold they lost.
Gandalf|Read the contract, Bilbo. The Dwarves leave at dawn.
-
Bilbo|Wait! You can’t eat them yet. You haven’t seasoned them!
Thorin|Seasoned us? Whose side are you on?
Bilbo|I’m playing for time!
Gandalf|The dawn will take you all!
Thorin|Look what the trolls were hiding. Elvish swords!
Gandalf|Take this blade, Bilbo. True courage is knowing when to spare a life.
Azog|The Dwarves came this way. I can smell them.
-
Radagast|Gandalf! A dark power has woken in Dol Guldur.|trolls
Radagast|I’ll draw the Wargs off. These are Rhosgobel rabbits!|trolls
Elrond|There is a hidden message here, written in moonlight.
Thorin|Then read it. We have little time.
Elrond|The last light of Durin’s Day will shine upon the keyhole.
-
Galadriel|The Dwarves have gone, and you knew.|rivendell
Gandalf|I may have told them to start early.
Galadriel|Why did you choose the Halfling, Gandalf?|rivendell
Gandalf|Small acts of kindness and love.
Balin|This is no thunderstorm. It’s a thunder battle!
Bofur|The legends are true. Stone giants!
Thorin|Take cover! Hold on!
Bilbo|*slips off the edge of the cliff, and Thorin climbs down and pushes him back up.
-
Great Goblin|Who would be so bold as to come armed into my kingdom?
Bilbo|What’s this on the ground? A gold ring?
Bilbo|If I win, you show me the way out.
Gollum|And if it loses, we eats it whole!
Bilbo|What have I got in my pocket?
Gollum|Not fair! That’s not a riddle, precious!
Bilbo|*vanishes with the ring on. He could kill Gollum, but he pities him and jumps over him.
Gollum|Thief! Baggins! We hates it for ever!
Gandalf|Take up arms. Fight! Fight!
Gandalf|*cuts down the Great Goblin on the bridge.
-
Thorin|Out of the frying pan…
Gandalf|…and into the fire! Run!
Gandalf|Into the trees, all of you! Climb!
Azog|Bring me the Dwarf king’s head.
Thorin|*walks out of the fire to fight Azog, and is struck down.
Bilbo|*jumps in front of Thorin with his little sword, and holds off the Orcs.
Gandalf|The Eagles are here! Hold on!
-
Thorin|I have never been so wrong in all my life.
Thorin|*throws his arms around Bilbo.
Bilbo|I would have doubted me too. I’m no hero.
Gandalf|Look. Erebor, the Lonely Mountain.
Bilbo|I do believe the worst is behind us.
-
Gandalf|Our host is a skin-changer. Do not make him angry.
Azog|A beast guards them. We’ll kill them on the road.
Bolg|You are summoned to Dol Guldur, father.
Beorn|I don’t like Dwarves. But Orcs I hate more.
Beorn|Take my ponies, and hurry.
-
Azog|I must lead the armies now, Bolg.
Azog|Do you still thirst for Dwarf blood?
Bolg|I will bring you the Dwarf king’s head.
-
Gandalf|You must stay on the path. Do not leave it!
Thorin|Where is the path? We’ve lost the path!
Bilbo|*climbs above the treetops into the sun and the blue butterflies, and sees the Lonely Mountain.
Bilbo|Spiders! Hold on, I’m coming!
Spider|It stings! It stings!
Bilbo|That’s a good name. Sting.
Legolas|Search the Dwarves. Take everything they have.
Thranduil|I will let you go, Thorin, if you return what is mine: the white gems in the Mountain.
Thorin|You turned your back on my people. I will never trust you!
Thranduil|Then stay here and rot. A hundred years is a mere blink in the life of an Elf. I can wait.
Bilbo|Everyone into the barrels, quickly!
Dwalin|Are you mad? They’ll find us!
Bilbo|No, they won’t. You must trust me.
-
Bolg|They’re on the river! Kill them all!
Legolas|Orcs at the river gate! Drive them back!
Kíli|*is shot in the leg as he pulls the river gate open.
Tauriel|One of them was hit by a Morgul arrow. He needs help.
Bard|Why should I smuggle thirteen Dwarves into Lake-town?
Balin|Because we can pay you.
Thorin|All will share in the wealth of the Mountain!
Thorin|Not you, Kíli. Stay here and rest.
-
Radagast|This is not a nice place to meet, Gandalf.
Gandalf|The tombs are empty. The Necromancer has called the Nine.
Gandalf|Take a message to the Lady Galadriel. Tell her we must force his hand.
Radagast|What if it’s a trap?
Gandalf|Turn around, and do not come back. It’s undoubtedly a trap.
Gandalf|Show yourself, Necromancer!
Sauron|There is no light, wizard, that can defeat darkness.
Gandalf|So it is true. You have returned.
Gandalf|*is beaten. His staff burns to ash, and Sauron locks him in a cage.
-
Bilbo|*finds the keyhole in the last light, when the others have given up.
Smaug|Well, thief! I smell you. I hear your breath. Where are you?
Bilbo|I came to see if the tales were true.
Smaug|Do you think flattery will keep you alive?
Bilbo|I am Barrel-rider.
Smaug|Barrels! So the miserable Lakemen helped you. Perhaps it’s time I paid them a visit.
Bilbo|This isn’t their fault! You can’t go to Lake-town!
Smaug|You care about them, do you? Good. Then you can watch them die.
Tauriel|Hold him down! I am going to save him.|laketown
Thorin|*pours a flood of molten gold over Smaug, but the dragon shakes it off.
Smaug|I am fire. I am death.|erebor
-
Smaug|*sets Lake-town on fire, to punish the Lakemen for helping the Dwarves.|laketown
Bilbo|What have we done?|erebor
Smaug|Who are you, that would stand against me?
Bard|Look at me, son. Not at the dragon.
Bard|He’s hit! Get clear, he’s falling!
Balin|The dragon is dead! Soon everyone will know.
Bilbo|You all need to leave. Thorin isn’t himself.
-
Galadriel|I have come for Mithrandir, and I will have him.
Saruman|Leave Sauron to me.
Galadriel|*lifts the light of Eärendil, and drives Sauron into the East.
Gandalf|I must get to Dale. War is coming.
Radagast|Then take my staff, and a horse.|rhosgobel
Legolas|A second army! We have to warn them.
-
Bard|You promised my people a share of that gold.
Thorin|I will not part with a single coin.
Bilbo|It’s an acorn, from Beorn’s garden. I’m going to plant it in mine.
Thorin|*smiles for the first time in days, and gives Bilbo a shirt of mithril.
Gandalf|Forget the gold! An army of Orcs is coming.
Bilbo|If he won’t share, I’ll give them the Arkenstone.
Bilbo|I took it as my fourteenth share of the treasure.
Thorin|Throw him from the rampart!
Gandalf|If you don’t like my burglar, then please don’t damage him. Return him to me.
-
Dáin|Good morning! How are we all?
Thorin|Will you follow me, one last time?
Thorin|Azog is up on Ravenhill. I’m going to kill him.
Azog|This one dies first. Then the brother. Then you, Oakenshield.
Tauriel|Kíli!
Legolas|*leaps down on Bolg and kills him with a knife
Thorin|*lets Azog’s blade through his guard, and drives his own sword through Azog
Beorn|*drops from an Eagle into the battle, and lands as a bear
Dáin|*charges with the Eagles, and the last of the Orcs break and run
Thorin|Farewell, Master Burglar. Go back to your books, and your armchair. Plant your trees, watch them grow.
Thorin|If more people valued home above gold, this world would be a merrier place.
Bilbo|Stay with me, Thorin. Look, the Eagles are here!
-
Tauriel|If this is love, I do not want it. Why does it hurt so much?|ravenhill
Thranduil|Because it was real.|ravenhill
Thranduil|Go north, Legolas. Find a Ranger called Strider.|ravenhill
Balin|Songs will be sung, tales will be told, and Thorin Oakenshield will pass into legend.|erebor
Dáin|*is crowned King under the Mountain|erebor
Bilbo|If any of you are ever passing Bag End, tea is at four. There’s plenty of it.
Bilbo|*gives Thranduil a silver necklace, for all the bread and wine he took from his halls
Thranduil|I will take your gift, Bilbo the Magnificent. I name you elf-friend, and blessed.
Gandalf|Magic rings should not be used lightly, Bilbo.
Bilbo|Stop! That’s my furniture you’re selling!
Auctioneer|Who is this person you pledged your service to? Thorin Oakenshield?
Bilbo|He was my friend.
Old Bilbo|No, thank you! We don’t want any more visitors, well-wishers or distant relations!
Gandalf|And what about very old friends?`,lotr:`Gandalf|A wizard is never late, Frodo Baggins.
Frodo|It’s wonderful to see you, Gandalf!
Bilbo|I don’t know half of you half as well as I should like.
Bilbo|*slips on his ring, and vanishes in front of all his guests.
Gandalf|Leave the ring to Frodo, Bilbo. Let it go.
-
Gollum|Shire! Baggins!|baraddur
Gandalf|Here follows the account of Isildur, High King of Gondor.
Gandalf|It is precious to me, though I buy it with great pain.
Gandalf|The writing has faded. A secret now that only fire can tell.
-
Gandalf|Is it secret? Is it safe?
Frodo|It’s only Bilbo’s old ring. Isn’t it?
Gandalf|*throws the ring into the fire. Letters of flame appear on the gold.
Gandalf|It is the One Ring, and Sauron wants it back.
Frodo|Then you take it, Gandalf!
Gandalf|Don’t tempt me, Frodo.
Gandalf|Samwise Gamgee! Have you been eavesdropping?
Sam|I ain’t been dropping no eaves, sir! Honest.
-
Sam|If I take one more step, it’ll be the farthest away from home I’ve ever been.
Frodo|Come on, Sam.
Saruman|We must join with Sauron, Gandalf. It would be wise.|isengard
Gandalf|When did Saruman the Wise abandon reason for madness?
Pippin|Look, mushrooms!
Frodo|Get off the road!
Merry|That Black Rider was looking for someone. Frodo?
Frodo|I have to leave the Shire. Sam and I must get to Bree.
Merry|Right. Bucklebury Ferry. Follow me!
-
Frodo|We’re supposed to meet Gandalf here.
Frodo|*slips and falls. The Ring lands on his finger, and he vanishes.
Strider|Are you frightened?
Frodo|Yes.
Strider|Not nearly enough. I know what hunts you.
-
Frodo|What are you doing with that fire?
Merry|Tomatoes, sausages, nice crispy bacon.
Frodo|Put it out, you fools! Put it out!
Witch-king|*stabs Frodo in the shoulder with a Morgul blade.
Sam|Strider! Help him, Strider!
Strider|He’s been stabbed by a Morgul blade.
-
Sam|He’s going cold, Strider!|trolls
Arwen|I’m the faster rider. I’ll take him.|trolls
Arwen|If you want him, come and claim him!
Arwen|What grace is given me, let it pass to him.
Gandalf|You are in the house of Elrond, Frodo.
-
Elrond|The Ring must be taken into Mordor. One of you must do this.
Boromir|One does not simply walk into Mordor.
Frodo|I will take the Ring to Mordor. Though I do not know the way.
Aragorn|You have my sword.
Legolas|And you have my bow.
Gimli|And my axe!
Elrond|Nine companions. You shall be the Fellowship of the Ring.
Old Bilbo|My old sword, Sting. And here’s a pretty thing: a mithril shirt!
-
Legolas|Crebain from Dunland!
Aragorn|Hide!
Gandalf|Spies of Saruman! The passage south is being watched.
Boromir|This will be the death of the hobbits!
Gimli|If we cannot go over the mountain, let us go under it, through Moria.
Gandalf|Let the Ring-bearer decide.
Frodo|We will go through the Mines.
-
Gandalf|It reads: Speak, friend, and enter.
Frodo|It’s a riddle. What’s the Elvish word for friend?
Gandalf|Mellon.
Gimli|My cousin Balin will give us a royal welcome!
Boromir|This is no mine. It’s a tomb.
Gandalf|Into the Mines!
Pippin|*touches a skeleton by a well. It falls in, and the noise wakes the whole mine.
Gandalf|Fool of a Took!
Boromir|They have a cave troll.
Frodo|*is hit by the troll’s spear, but the mithril shirt saves him.
Gandalf|You shall not pass!
Frodo|Gandalf!
Gandalf|Fly, you fools!
Aragorn|By nightfall these hills will be swarming with Orcs!
-
Haldir|The Dwarf breathes so loud, we could have shot him in the dark.
Frodo|*looks into Galadriel’s mirror, and sees the Shire burning.
Frodo|If you ask it of me, I will give you the One Ring.
Galadriel|I pass the test. I will diminish, and go into the West.
Frodo|I cannot do this alone.
Galadriel|Even the smallest person can change the course of the future.
Galadriel|I give you the light of Eärendil, our most beloved star.
-
Boromir|If you would but lend me the Ring…
Aragorn|Run, Frodo! The Uruk-hai are here!
Boromir|I tried to take the Ring. Forgive me.
Aragorn|You fought bravely. You kept your honour.
Boromir|I would have followed you, my brother, my captain, my king.
Frodo|Go back, Sam! I’m going to Mordor alone.
Sam|Of course you are. And I’m coming with you!
Sam|*wades in after the boat and goes under. He can’t swim. Frodo pulls him out.
Sam|I made a promise, Mr. Frodo. I don’t mean to break it.
-
Sam|We’ve been here before. We’re going in circles!
Gollum|The thieves! They stole it from us. My precious!
Frodo|Now that I see him, I do pity him.
Gollum|We swears to serve the master of the Precious.
Frodo|You know the way to Mordor. Lead us to the Black Gate.
Legolas|They’re taking the hobbits to Isengard!
-
Orc|What about them? They’re fresh! Just a mouthful!
Uruk-hai|*cuts the Orc down before he can touch the hobbits.
Uruk-hai|Looks like meat’s back on the menu, boys!
Merry|Run, Pippin!
Merry|Trees! Climb a tree!
Pippin|It’s talking, Merry. The tree is talking!
Treebeard|Tree? I am no tree! I am an Ent.
Éomer|We left none alive. We piled the carcasses and burned them.
Aragorn|Their tracks lead away from the battle. Into Fangorn!
-
Sam|There are dead things! Dead faces in the water!
Gollum|Don’t follow the lights.
Frodo|*falls in among the dead, and Gollum drags him out.
Frodo|You were not so very different from a hobbit once, were you, Sméagol?
Gollum|What did you call me? That was my name, once. Sméagol.
Gollum|Wraiths! Wraiths on wings!
Aragorn|It cannot be. You fell.
Gandalf|I’ve been sent back until my task is done.
-
Sam|That’s it, then. We can’t get past that.
Frodo|I do not ask you to come with me, Sam.
Gollum|There’s another way. More secret. A dark way.
-
Théoden|Why should I welcome you, Gandalf Stormcrow?
Wormtongue|Late is the hour in which this conjurer chooses to appear.
Gandalf|Breathe the free air again, my friend.
Théoden|Dark have been my dreams of late.
Gandalf|Look to my coming at first light on the fifth day. At dawn, look to the east.
-
Gollum|What’s taters, precious?
Sam|Boil ’em, mash ’em, stick ’em in a stew.
Sam|It’s an Oliphaunt! No one at home will believe this.
Gollum|*comes to Frodo’s call at the forbidden pool, and Faramir’s men seize him.
Gollum|Master betrayed us!
Faramir|The Ring of Power, within my grasp.
Sam|We’ve got to destroy it! That’s where we’re going.
-
Aragorn|*fights Saruman’s Wargs on the road. One of them drags him over a cliff.
Haldir|An alliance once existed between Elves and Men. We come to honour it.
Gimli|What’s happening out there?
Legolas|Shall I describe it to you? Or find you a box?
Aragorn|Show them no mercy, for you shall receive none!
Théoden|So it begins.
Legolas|I’m on seventeen!
Gimli|I’ll have no pointy-ear outscoring me!
Aragorn|They’ve blown up the wall! Fall back to the Keep!
Haldir|*is cut down on the wall, as his Elves fall back.
Théoden|So much death. What can men do against such reckless hate?
Aragorn|Ride out with me. Ride out and meet them.
Gandalf|Théoden King stands alone.
Éomer|Not alone. Rohirrim!
-
Treebeard|The Ents will not go to war.
Merry|But you’re part of this world, aren’t you?
Treebeard|Many of these trees were my friends.
Treebeard|A wizard should know better!
Treebeard|The Ents are going to war. It is likely that we go to our doom.
Treebeard|A hit! A fine hit!
Treebeard|Break the dam! Release the river!
-
Frodo|They’re here. They’ve come.
Frodo|*holds out the Ring to the Nazgûl. Sam pulls him away just in time.
Frodo|I can’t do this, Sam.
Sam|There’s some good in this world, Mr. Frodo, and it’s worth fighting for.
Faramir|I think at last we understand one another, Frodo Baggins.
-
Pippin|We are sitting on a field of victory! The salted pork is particularly good.|isengard
Gimli|Salted pork?|isengard
Gandalf|Saruman, your staff is broken!|isengard
Théoden|Gríma, you need not follow him. Come down.|isengard
Pippin|*sees something glowing under the water, and lifts it out|isengard
Aragorn|Pippin!|isengard
Gandalf|Peregrin Took! I’ll take that, my lad. Quickly, now.|isengard
Gandalf|What did you see, Pippin?
Pippin|A white tree, in a courtyard of stone. It was dead.
Pippin|I saw him! He asked me my name.
Gandalf|Then Sauron will strike at Minas Tirith.
-
Arwen|You saw there was a child, father. You saw my son.|rivendell
Pippin|I offer you my service, my lord, for Boromir’s sake.
Denethor|The rule of Gondor is mine, and no other’s!
Pippin|I’m to climb up there and light the beacon?
Gandalf|Hope is kindled.
Aragorn|The beacons are lit! Gondor calls for aid.
Théoden|And Rohan will answer.|edoras
-
Gollum|He took the bread! He’s always stuffing his face.
Sam|That’s a filthy lie!
Frodo|You can’t help me any more, Sam. Go home.
Sam|*finds the bread that Gollum threw away, and turns back.
Faramir|If I should return, think better of me, father.|minas
Pippin|*sings for Denethor, while Faramir rides to a battle he cannot win.|minas
-
Elrond|Andúril, forged from the shards of Narsil.|edoras
Elrond|Put aside the Ranger. Become who you were born to be.|edoras
Éowyn|Ride with me, Merry.|edoras
Merry|My lady!|edoras
King of the Dead|The way is shut. It was made by those who are dead.
Aragorn|I summon you to fulfil your oath.
-
Aragorn|Fight for us, and regain your honour.
King of the Dead|We fight!
Aragorn|Legolas, fire a warning shot past the bosun’s ear.
Gimli|Mind your aim!
Gimli|That’s it. We warned you. Prepare to be boarded!
-
Frodo|Sméagol? Where have you gone?
Sam|Let him go, you filth!
Sam|*holds up the Light of Galadriel and drives Sting into Shelob, until she crawls away beaten
Sam|Don’t go where I can’t follow.
Sam|He’s alive! The Orcs have taken him.
Sam|That’s for Frodo! And for the Shire! And that’s for my old Gaffer!
Frodo|They took the Ring, Sam! They took it.
Sam|Begging your pardon, but they haven’t. I took it, only for safe keeping.
-
Denethor|My son is spent. Bring wood and oil!
Pippin|Denethor has lost his mind! He’s burning Faramir alive!
Théoden|Ride for ruin, and the world’s ending!|pelennor
Witch-king|Do not come between the Nazgûl and his prey.|pelennor
Gimli|There’s plenty for the both of us. May the best Dwarf win!
Witch-king|You fool. No man can kill me.|pelennor
Éowyn|I am no man!
Éowyn|*drives her sword into the Witch-king’s face, and he crumples to nothing.
Théoden|I know your face. Éowyn. My eyes darken.|pelennor
Gimli|One Mûmak? That still only counts as one!
Merry|I knew you’d find me, Pip.
-
Aragorn|A day may come when the courage of Men fails. But it is not this day!
Gimli|Never thought I’d die fighting side by side with an Elf.
Legolas|What about side by side with a friend?
Gimli|Aye. I could do that.
Aragorn|For Frodo.
-
Sam|Do you remember the Shire, Mr. Frodo?
Frodo|No, Sam. I can’t recall the taste of food.
Sam|I can’t carry it for you, but I can carry you!
Frodo|The Ring is mine.
Gollum|Precious!
Gollum|*bites the Ring from Frodo’s hand. They both slip over the edge, and Gollum falls into the fire with the Ring
Sam|Give me your hand, Mr. Frodo!
Frodo|It’s gone. The Ring is gone, Sam.
Frodo|I am glad to be with you, Samwise Gamgee, here at the end of all things.
-
Gandalf|Now come the days of the King.
Aragorn|This day does not belong to one man, but to all.
Arwen|*steps out from among the Elves, and Aragorn kisses her.
Aragorn|My friends, you bow to no one.
-
Sam|*marries Rosie Cotton, and the four friends dance at the wedding.|hobbiton
Gandalf|I will not say, do not weep, for not all tears are an evil.
Frodo|We set out to save the Shire, Sam. But not for me.
Sam|You can’t leave.
Frodo|The last pages are for you, Sam.
Sam|Well, I’m back.|hobbiton`};
for(const s in TALK)TALK[s]=TALK[s].split('\n-\n').map(x=>x.split('\n').map(l=>l.split('|')));
for(const s in ACT)ACT[s]=ACT[s].map(o=>Object.fromEntries(Object.entries(o).flatMap(([k,t])=>k.split(' ').map(q=>[q,t]))));
for(const s in RIDE)RIDE[s]=ACT[s].map((_,i)=>Object.fromEntries(Object.entries(RIDE[s][i]||{}).flatMap(([k,t])=>k.split(' ').map(q=>[q,t]))));
/* ---------- helpers ---------- */
const $=i=>document.getElementById(i),pt=w=>typeof w==='string'?[P[w][1],P[w][2]]:warp(w);
const calm=matchMedia('(prefers-reduced-motion:reduce)');
let sd=7;const R=()=>{sd=sd+0x6D2B79F5|0;let t=Math.imul(sd^sd>>>15,1|sd);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const smooth=(p,n=10)=>{if(p.length<2)return p.slice();const o=[p[0]];for(let i=0;i<p.length-1;i++){const a=p[i-1]||p[i],b=p[i],c=p[i+1],d=p[i+2]||c,s=.32,L=Math.hypot(c[0]-b[0],c[1]-b[1]),
 lim=(x,y)=>{const m=Math.hypot(x,y)||1,f=Math.min(1,L/m);return[x*f,y*f]},u=lim((c[0]-a[0])*s*1.6,(c[1]-a[1])*s*1.6),v=lim((d[0]-b[0])*s*1.6,(d[1]-b[1])*s*1.6);
 for(let j=1;j<=n;j++){const t=j/n,t2=t*t,t3=t2*t;o.push([0,1].map(q=>(2*t3-3*t2+1)*b[q]+(t3-2*t2+t)*u[q]+(3*t2-2*t3)*c[q]+(t3-t2)*v[q]))}}return o};
const rough=(p,amp,lv=3)=>{for(let l=0;l<lv;l++){const o=[];p.forEach((a,i)=>{o.push(a);const b=p[i+1];if(b){const dx=b[0]-a[0],dy=b[1]-a[1],r=(R()-.5)*amp;o.push([(a[0]+b[0])/2-dy*r,(a[1]+b[1])/2+dx*r])}});p=o}return p};
const inside=(x,y,p)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const[a,b]=p[i],[d,e]=p[j];if((b>y)!==(e>y)&&x<(d-a)*(y-b)/(e-b)+a)c=!c}return c};
const path=(p,z)=>{const q=new Path2D();p.forEach((a,i)=>i?q.lineTo(a[0],a[1]):q.moveTo(a[0],a[1]));if(z)q.closePath();return q};
const loop=(p,a=.35)=>path(rough([...p,p[0]],a),1);
/* ---------- terrain ---------- */
const coast=rough(warp([[-300,-330],[-292,-250],[-335,-165],[-322,-70],[-290,-8],[-235,8],[-196,16],[-196,28],[-235,40],[-292,52],[-312,115],[-272,190],[-205,214],[-150,240],[-92,236],[-60,272],[-22,330],[38,350],[66,396],[50,460],[82,520],[62,580],[14,640],[62,690],[130,662],[210,642],[290,652],[360,662],[420,690],[452,736],[488,728],[502,692],[560,704],[598,748],[622,746],[652,785],[672,850],[640,900],[606,912],[618,940],[590,985]]),.42);
const land=path([[-300,-3000],...coast,...warp([[560,1100],[640,3000],[5000,3000],[5000,-3000]])],1),shore=path([[-300,-3000],...coast,...warp([[560,1100],[640,3000]])]);
const T=[ // tints: key, polygon
 ['north',[[-3000,-3000],[5000,-3000],[5000,-330],[1100,-300],[800,-285],[600,-300],[420,-290],[200,-270],[0,-280],[-200,-260],[-330,-250],[-3000,-250]]],
 ['shire',[[-60,-35],[0,-48],[42,-25],[52,30],[20,72],[-40,75],[-75,30]]],
 ['rohan',[[290,390],[360,385],[440,340],[540,350],[590,430],[560,510],[480,500],[380,480],[300,455]]],
 ['gondor',[[130,640],[250,580],[360,530],[500,555],[600,590],[690,560],[690,650],[650,730],[560,700],[480,690],[360,660]]],
 ['sand',[[690,790],[800,775],[1000,790],[5000,820],[5000,3000],[655,3000],[655,880]]],
 ['mordor',[[698,446],[780,416],[900,424],[1025,418],[1050,560],[1030,742],[890,752],[800,738],[748,680],[728,600],[712,510]]]].map(([k,p])=>[k,loop(warp(p),.3)]);
const RIVP=[[[482,-215],[500,-130],[494,-60],[505,30],[512,110],[535,185],[556,260],[592,335],[606,425],[628,480],[676,540],[688,578],[664,640],[640,692],[610,750]],[[-20,-120],[20,-70],[55,-10],[50,45],[10,110],[-20,190],[-60,275]],[[392,-90],[375,-20],[340,60],[270,130],[205,205],[130,290],[62,398]],[[415,170],[330,200],[205,205]],[[335,350],[312,400],[240,430],[150,470],[60,480]],[[375,335],[430,385],[500,440],[560,475],[628,480]],[[372,495],[395,455],[445,430],[500,440]],[[737,-182],[752,-112],[770,-30],[850,60],[930,140],[960,185]],[[560,-170],[640,-135],[752,-112]],[[1080,-160],[1040,0],[960,60],[880,85]],[[-200,-220],[-160,-90],[-196,20]],[[432,152],[480,170],[535,185]],[[300,520],[380,585],[400,640],[415,690]],[[470,540],[480,620],[495,700]]].map(p=>rough(smooth(warp(p),4),.45,2)),RIV=RIVP.map(path);
const LAKES=[loop(warp([[950,170],[1000,140],[1055,165],[1060,215],[1040,265],[985,275],[945,235]])),loop(warp([[728,-122],[744,-133],[772,-132],[800,-116],[794,-91],[760,-80],[731,-90]])),loop(warp([[-120,-95],[-85,-108],[-70,-85],[-95,-72]])),loop(warp([[590,380],[604,376],[612,398],[602,412],[592,400]])),loop(warp([[880,640],[930,625],[985,650],[940,672]]))];
const WOOD=[['dark',[[560,-190],[650,-213],[702,-172],[716,-100],[700,-20],[682,60],[692,150],[650,236],[582,246],[552,185],[580,80],[560,10],[548,-90]],520],['fang',[[345,300],[395,290],[430,325],[420,372],[375,385],[340,350]],70],['gold',[[468,150],[510,150],[530,178],[508,205],[470,196]],42],['wood',[[70,22],[96,18],[100,48],[74,52]],14],['wood',[[290,-40],[355,-42],[360,14],[300,22]],38],['wood',[[668,485],[700,480],[712,550],[700,640],[682,660],[680,600]],30],['wood',[[590,530],[625,535],[630,560],[600,560]],12],['wood',[[-280,90],[-245,85],[-235,150],[-262,165]],22],['wood',[[-30,300],[10,310],[20,340],[-15,325]],12],['wood',[[880,60],[960,80],[930,118],[880,100]],22]].map(([k,p,n])=>{const q=warp(p),area=p=>Math.abs(p.reduce((t,a,i)=>{const b=p[(i+1)%p.length];return t+a[0]*b[1]-b[0]*a[1]},0));return[k,q,Math.round(n*area(q)/area(p))]});
const woods=WOOD.map(([k,p])=>[k,loop(p,.4)]);
const G=[],near=(x,y,r)=>Object.values(P).some(p=>Math.abs(p[1]-x)<r*1.25&&y-p[2]>-r*.55&&y-p[2]<r*1.3);
WOOD.forEach(([k,p,n])=>{const xs=p.map(a=>a[0]),ys=p.map(a=>a[1]),x0=Math.min(...xs),y0=Math.min(...ys),w=Math.max(...xs)-x0,h=Math.max(...ys)-y0;let i=0,g=0;while(i<n&&g++<n*6){const x=x0+R()*w,y=y0+R()*h;if(inside(x,y,p)){i++;if(!near(x,y,13))G.push({t:k,x,y,s:4.5+R()*3})}}});
[[[[420,-250],[440,-140],[446,-50],[432,50],[424,140],[395,230],[352,300],[326,345]],98,26,17],[[[470,-245],[600,-240],[720,-255],[820,-245]],34,20,12],[[[300,-255],[370,-245],[430,-235]],14,18,12],[[[-262,-310],[-240,-200],[-240,-60]],26,17,13],[[[-262,72],[-240,130],[-190,185]],15,14,11],[[[80,615],[190,575],[290,505],[350,500],[440,510],[520,532],[600,560],[632,578]],64,24,13],[[[722,428],[800,412],[900,424],[1025,418]],32,20,9,1],[[[708,462],[722,520],[735,560],[738,620],[756,685],[810,735],[900,750],[1030,744]],52,21,9,1],[[[880,-180],[1010,-165]],12,13,12],[[[612,372],[640,380],[632,405]],9,9,9,1],[[[60,-90],[120,-70]],7,9,8],[[[200,-20],[230,-60]],6,8,7]].forEach(([l0,n0,s,w,d])=>{const l=warp(l0),len=p=>p.reduce((t,a,i)=>i?t+Math.hypot(a[0]-p[i-1][0],a[1]-p[i-1][1]):0,0),n=Math.round(n0*len(l)/len(l0)),q=smooth(l,20);for(let i=0;i<n;i++){const a=q[Math.min(q.length-1,Math.floor((i+R())/n*q.length))],x=a[0]+(R()-.5)*w*2,y=a[1]+(R()-.5)*w*1.4;if(!near(x,y,14))G.push({t:'m',x,y,s:1.4*s*(.7+R()*.55),d,j:R()})}});
// the Lonely Mountain stands alone: no other peaks near it
for(let i=G.length;i--;)if(G[i].t==='m'&&(Math.hypot(G[i].x-P.erebor[1],G[i].y-P.erebor[2])<150||G[i].x>770&&G[i].x<910&&G[i].y>378&&G[i].y<470))G.splice(i,1); // and none in the Dead Marshes
for(let i=G.length;i--;)if(G[i].t==='dark'&&RIVP[8].some(p=>Math.hypot(G[i].x-p[0],G[i].y-p[1])<6+G[i].s))G.splice(i,1);
G.sort((a,b)=>a.y-b.y);
const span=q=>q.reduce((n,a,i)=>i?n+Math.hypot(a[0]-q[i-1][0],a[1]-q[i-1][1]):0,0);
// Boats and barrels keep to the water. scene and party: {which stretch of the way: the river it follows, or the points to steer by on a lake}
const SAIL={hobbit:{'10 co':{0:8,1:8,2:8,3:[[733,-126]]},'12 co':{0:7},'13 fi':{0:7}}};
const sailing=(k,p=pg(k))=>{const w=trips[saga][k]?.[beat]?.sail;return!w||w.some(([a,b])=>p>=a-1e-4&&p<=b+1e-4)};
// every bend becomes a wide, even curve, so that nobody turns on the spot; places where people stop (keep) stay exactly where they are
const bend=(q,keep,wide)=>{const D=[0];for(let i=1;i<q.length;i++)D.push(D[i-1]+Math.hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1]));const T=D.at(-1);if(!(T>1))return Object.assign(q.slice(),{far:()=>1});
 let c=0;const on=d=>{d=Math.max(0,Math.min(T,d));while(c>0&&D[c]>d)c--;while(c<q.length-2&&D[c+1]<d)c++;const f=(d-D[c])/((D[c+1]-D[c])||1);return[q[c][0]+(q[c+1][0]-q[c][0])*f,q[c][1]+(q[c+1][1]-q[c][1])*f]};
 const F=[...new Set([0,...keep.map(i=>D[i]),T])].sort((a,b)=>a-b),gap=Math.max(3,T/400),at=[],o=[];F.forEach((z,i)=>{if(!i)return at.push(0);const a=F[i-1],n=Math.max(1,Math.ceil((z-a)/gap));for(let j=1;j<=n;j++)at.push(a+(z-a)*j/n)});
 for(const d of at){const r=Math.min(wide(d/T),...F.map(f=>Math.abs(f-d)));if(r<.5){o.push(on(d));continue}let x=0,y=0,w=0;for(let j=-5;j<=5;j++){const p=on(d+r*j/5),u=6-Math.abs(j);x+=p[0]*u;y+=p[1]*u;w+=u}o.push([x/w,y/w])}
 const E=[0];for(let i=1;i<o.length;i++)E.push(E[i-1]+Math.hypot(o[i][0]-o[i-1][0],o[i][1]-o[i-1][1]));o.far=i=>{const d=D[Math.min(i,D.length-1)];let n=at.findIndex(a=>a>=d-1e-6);return E[n<0?E.length-1:n]/E.at(-1)};o.raw=q;return o};
// Nobody walks through a wall: where the straight way would, the path bends round the building or the mountain. scene and party: {which stretch of the way: the points to go round by}
const VIA={hobbit:{'1 co ga':{0:[[1,11],[7,17],[13,17],[25,5]],2:[[124,14],[136,14],[157,-7],[199,-7]]},'2 ra':{0:[[555,107],[549,107],[537,95],[534,77],[507,29],[502.5,29],[460.5,-26.5]],1:[[427.5,-37],[418.5,-44.5],[408,-46],[358,-44.5],[340,-34],[340,-7]],2:[[307,26],[277,29],[262,44],[259,62],[271,74],[286,71]]},'3 co':{0:[[405,-10],[417,-10],[433.5,-28],[433.5,-32.5]]},'4 ga':{0:[[405,-10],[417,-10],[433.5,-28],[433.5,-32.5]]},'7 co ga':{0:[[496.5,-67],[508.5,-52],[508.5,-34],[514.5,-28],[519,-28]]},'7 bl':{0:[[588,200],[576,200],[561,182],[561,122],[537,95]]},'8 az bl':{1:[[537,95],[558,116],[561,125],[561,182],[576,200],[590.6,200]]},'9 co ga':{0:[[523.5,-28],[534,-28],[546,-34]]},'11 ga':{0:[[489,-114.4],[507,-86],[508.5,-71.5],[546,-44.5],[546,-37]],1:[[537,-31],[537,77]],2:[[537,86],[537,95],[552,110],[561,128],[561,182],[576,200],[590.6,200]]},'12 co':{6:[[745.7,-151.1],[756.2,-159.4],[753.2,-171.1],[745.7,-177.8],[743,-177.8]]},'12 le':{1:[[741.7,-77],[745.7,-77],[753.2,-89]]},'12 bl':{0:[[726.1,-106.1],[735.2,-86],[745.7,-77],[753.2,-89]]},'13 bl':{0:[[753.2,-89],[745.7,-77],[741.7,-77],[730,-98],[727.4,-119.4]]},'13 fi':{6:[[745.7,-151.1],[756.2,-159.4],[753.2,-171.1],[745.7,-177.8],[743,-177.8]]},'14 ga':{0:[[588,200],[576,200],[561,182]]},'14 le':{0:[[753.2,-89],[745.7,-77],[735.2,-86],[730,-98],[727.4,-124.4]]},'15 bi':{0:[[735.2,-181.1],[724.8,-167.8],[724.8,-162.8],[730,-156.1]],1:[[730,-156.1],[724.8,-162.8],[724.8,-167.8],[735.2,-181.1]]},'15 ba':{0:[[753.2,-89],[745.7,-77],[741.7,-77],[730,-98],[727.4,-124.4],[737.8,-139.4]]},'15 th':{0:[[680.6,-116.1],[685.9,-116.1],[701.3,-132.8]]},'16 co':{0:[[735.2,-181.1],[724.8,-167.8],[724.8,-162.8],[730,-156.1]]},'16 le':{4:[[730,-156.1],[714.3,-176.1]]},'16 az':{0:[[700,-144.4]]},'17 co':{3:[[675.3,-116.1],[670,-116.1],[652.4,-131.1],[650.6,-179.4]],4:[[625.9,-172.8],[624.1,-164.4],[617.1,-157.8],[615.3,-147.8],[610,-142.8],[606.5,-131.1],[597.6,-117.8],[597.6,-111.1],[590.6,-104],[585,-83],[552,-53.5],[546,-46],[546,-34],[534,-28],[522,-28]],5:[[517.5,-28],[502.5,-23.5],[453,-23.5],[448.5,-28],[444,-28],[435,-26.5],[417,-10],[405,-10],[399,-11.5]],9:[[4,17]]},'17 ga':{1:[[675.3,-116.1],[670,-116.1],[652.4,-131.1],[650.6,-179.4]],2:[[625.9,-172.8],[624.1,-164.4],[617.1,-157.8],[615.3,-147.8],[610,-142.8],[606.5,-131.1],[597.6,-117.8],[597.6,-111.1],[590.6,-104],[585,-83],[552,-53.5],[546,-46],[546,-34],[534,-28],[522,-28]],3:[[517.5,-28],[502.5,-23.5],[453,-23.5],[448.5,-28],[444,-28],[435,-26.5],[417,-10],[405,-10],[399,-11.5]],7:[[4,17]]},'17 le':{2:[[641.8,-212],[636.5,-203],[624.1,-203],[620.6,-197],[573,-200]]}},
lotr:{'0 ob':{0:[[1,11],[7,17],[22,8],[118,11]]},'1 ga':{0:[[1,11],[7,17],[22,8],[118,11]],3:[[292,402.2],[307,402.2],[331,408.9],[355,423.9],[355,447.2],[367,453.9],[379,453.9]],6:[[648.8,553],[654.1,553],[657.6,556],[657.6,562],[668.2,572.5],[666.5,583],[659.4,589],[650.6,592]]},'1 nz':{0:[[718.3,592],[710.4,592],[705.2,586],[705.2,559],[673.5,510]]},'2 ga':{0:[[652.4,592],[659.4,589],[666.5,583],[668.2,572.5],[657.6,562],[657.6,556],[654.1,553],[648.8,553]],3:[[379,453.9],[367,453.9],[355,447.2],[355,423.9],[331,408.9],[304,402.2],[292,402.2]],6:[[115,11],[22,8],[13,17],[4,17]]},'3 fr':{0:[[1,11],[7,17],[37,17]]},'3 ga':{0:[[1,11],[7,17],[22,8],[118,11]]},'5 fr ar me pi':{0:[[124,14],[136,14],[157,-7],[199,-7]]},'7 bo':{0:[[652.4,592],[659.4,589],[666.5,583],[668.2,572.5],[657.6,562],[657.6,556],[654.1,553],[648.8,553]],3:[[379,453.9],[367,453.9],[355,447.2],[355,423.9],[340,415.6],[340,412.2]]},'7 lc':{3:[[433.5,-32.5],[433.5,-28],[417,-10],[405,-10],[399,-11.5]]},'7 gc':{4:[[507,-89],[507,-71.5],[501,-65.5],[496.5,-65.5],[490.5,-61],[483,-61],[475.5,-53.5],[468,-53.5],[459,-44.5],[450,-44.5]],5:[[433.5,-32.5],[433.5,-28],[417,-10],[405,-10],[399,-11.5]]},'14 ga':{0:[[417,158],[466.5,158],[472.5,161],[483,182]]},'16 ar':{0:[[379,418.9],[361,428.9],[355,447.2],[367,453.9],[379,453.9]]},'16 ga':{0:[[379,418.9],[361,428.9],[355,447.2],[367,453.9],[379,453.9]],1:[[400.5,453.9],[406.5,453.9],[412.5,447.2],[412.5,427.2]]},'16 wt':{0:[[379,453.9],[367,453.9],[355,447.2],[355,423.9]]},'17 fr':{0:[[692.2,487.2],[701.3,498.9],[701.3,510],[694.8,528],[690.9,528]]},'18 ar':{1:[[355,420.6],[355,433.9],[343,440.6],[328,442.2]]},'18 ha':{2:[[388,418.9],[373,422.2],[343,440.6],[328,442.2]]},'20 fr':{1:[[696.1,556],[705.2,566.5],[705.2,572.5],[702.6,575.5]]},'21 ar':{0:[[337,442.2],[355,433.9],[355,423.9],[325,403.9]],1:[[352,395.6],[355,447.2],[367,453.9],[379,453.9]]},'21 ga':{0:[[349,430.6],[355,423.9],[340,415.6],[331,405.6],[325,390.6]],1:[[352,395.6],[355,447.2],[367,453.9],[379,453.9]]},'21 me pi':{0:[[352,395.6],[355,447.2],[367,453.9],[379,453.9]]},'22 ga pi':{2:[[648.8,553],[654.1,553],[657.6,556],[657.6,562],[668.2,572.5],[666.5,583],[659.4,589],[650.6,592]]},'22 nz':{0:[[718.3,592],[710.4,592],[705.2,586]]},'23 fa':{0:[[654.1,592],[668.2,581.5],[687.6,581.5],[690.9,578.5],[697.4,578.5]]},'24 ar':{0:[[388,468.9],[361,487.2],[361,490.6],[373,497.2],[382,495.6]]},'24 el':{3:[[340,412.2],[340,415.6],[355,423.9],[355,447.2],[367,453.9],[379,453.9]]},'25 ar':{2:[[579,670],[608.2,679],[625.9,709],[636.5,709]]},'30 ar me pi':{0:[[687.6,458.9],[687.6,467.2],[677.1,488.9],[677.1,497.2],[671.8,507],[671.8,528],[668.2,534],[666.5,583],[654.1,592],[648.8,590.5]]},'30 el':{3:[[340,412.2],[340,415.6],[355,423.9],[355,447.2],[367,453.9],[379,453.9]],6:[[648.8,553],[654.1,553],[657.6,556],[657.6,562],[668.2,572.5],[666.5,583],[659.4,589],[650.6,592]]},'31 fr ga':{0:[[652.4,592],[659.4,589],[666.5,583],[668.2,572.5],[657.6,562],[657.6,556],[654.1,553],[648.8,553]],3:[[379,453.9],[367,453.9],[355,447.2],[355,423.9],[331,408.9],[307,402.2],[274,402.2]],6:[[115,11],[22,8],[13,17],[4,17]],7:[[1,14],[-5,20],[-155,17],[-176,20],[-182,26]]},'31 me pi':{0:[[652.4,592],[659.4,589],[666.5,583],[668.2,572.5],[657.6,562],[657.6,556],[654.1,553],[648.8,553]],3:[[379,453.9],[367,453.9],[355,447.2],[355,423.9],[331,408.9],[307,402.2],[274,402.2]],6:[[115,11],[22,8],[13,17],[4,17]],7:[[1,14],[-5,20],[-155,17],[-176,20],[-182,26]],8:[[-182,26],[-176,20],[-155,17],[-5,20],[1,14]]},'31 sa':{0:[[-182,26],[-176,20],[-155,17],[-5,20],[1,14]]},'31 el':{2:[[115,11],[22,8],[13,17],[4,17]],3:[[1,14],[-5,20],[-155,17],[-176,20],[-182,26]]}}};
for(const s in VIA)for(const k of Object.keys(VIA[s])){const[i,...p]=k.split(' ');for(const q of p)VIA[s][i+' '+q]=VIA[s][k]}
const trips={};for(const s in ST){trips[s]={};for(const k in PARTY[s]){let last=null;trips[s][k]=ST[s].map((b,i)=>{const w=b[4][k];if(!w)return null;const at=last&&!ONCE.includes(k)&&!ONLY[k]?[last]:[],v=VIA[s][i+' '+k]||{},sl=SAIL[s]?.[i+' '+k]||{},P0=at.concat(w.map(pt)),L=[],nth=[],sea=[],off=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),by=(r,p)=>RIVP[r].reduce((m,q,n)=>off(q,p)<off(RIVP[r][m],p)?n:m,0),river=j=>typeof sl[j]==='number';
 P0.forEach((p,j)=>{if(j&&river(j-1)&&river(j))P0[j]=RIVP[sl[j]][by(sl[j],p)]});
 P0.forEach((p,j)=>{const r=j?sl[j-1]:undefined;if(r!==undefined){const p0=P0[j-1];let M=warp(river(j-1)?[]:r);if(river(j-1)){const a=by(r,p0),z=by(r,p);M=(a<z?RIVP[r].slice(a,z+1):RIVP[r].slice(z,a+1).reverse()).filter(q=>off(q,p0)>4&&off(q,p)>4)}
   const a=L.length,near0=j>1&&river(j-2)||!M.length||off(M[0],p0)<12;L.push(...M);sea.push([river(j-1)&&near0?a-1:a,!river(j-1)||river(j)||M.length&&off(M.at(-1),p)<5?L.length:L.length-1])}
  else if(j&&v[j-1])L.push(...warp(v[j-1]));nth.push(L.length);L.push(p)});
 const raw=smooth(L),halt=[...(WHEN[s][i]||'').matchAll(/([\w,]+):#(\d+)/g)].flatMap(m=>m[1].split(',').at(-1)===k||m[1].split(',').includes(k)?[nth[+m[2]-1+at.length]*10]:[]).filter(n=>n>=0),far=span(raw)||1,wet=sea.map(([a,b])=>[a*10,b*10]),dist=n=>span(raw.slice(0,n+1))/far,W0=wet.map(([a,b])=>[dist(a),dist(b)]),q=bend(raw,halt,d=>W0.some(([a,b])=>d>=a&&d<=b)?4:15);
 q.stop=n=>q.far(nth[n-1+at.length]*10);if(sea.length)q.sail=wet.map(([a,b])=>[q.far(a),q.far(b)]);last=q.at(-1);return q})}}
// stopped part way at a named place: they get off their horses
// someone who stops half-way, in the open, has left the others behind: they do not step back into a group that is still near
const outside=(k,p)=>!!k&&p>0&&p<1&&!!trips[saga][k]?.[beat]&&!ST[saga][beat][4][k].some((w,n)=>typeof w==='string'&&Math.abs(trips[saga][k][beat].stop(n+1)-p)<.01);
const halted=k=>saga==='lotr'&&beat===19&&(k==='me'||k==='pi')||ST[saga][beat][4][k].some((w,n)=>typeof w==='string'&&Math.abs(trips[saga][k][beat].stop(n+1)-pg(k))<.01);
const cut=(q,t)=>{if(t>=1||q.length<2)return q;let L=0;const d=q.map((a,i)=>i?L+=Math.hypot(a[0]-q[i-1][0],a[1]-q[i-1][1]):0),g=L*t,i=Math.max(1,d.findIndex(v=>v>=g)),f=(g-d[i-1])/((d[i]-d[i-1])||1),a=q[i-1],b=q[i];return[...q.slice(0,i),[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f]]};
// People travelling by boat. The Fellowship leaves Lothlórien in three Elven boats, one behind the other; anyone else shares a single boat. water: the stops between which they are on the river
const FLEET={lotr:{11:{ks:['fr','ar','me','pi','bo'],boats:[['fr','sam','ar'],['me','pi','bo'],['legolas','gimli']],water:[1,4]}}};
const fleet=(gap,at)=>{const F=legNo('fr')?null:FLEET[saga]?.[beat],k=F?.ks[0]||leg?.ks.find(k=>pick(RIDE[saga][beat]?.[k],k)==='boat'),p=k&&at(k);if(!k||!leg?.ks.includes(k)||!(p<1))return null;
 const ks=F?.ks||[k],q=trips[saga][k][beat],len=span(q),d=p*len,[a,b]=F?F.water.map(n=>q.stop(n)*len):[-1,len+1],all=ks.flatMap(k=>onMap(saga,k,beat).map(m=>[k,m])),spot=e=>cut(q,Math.max(0,Math.min(1,e/len))).at(-1);
 return{ks,boats:(F?.boats||[null]).map((names,i)=>{const e=Math.max(Math.min(d,a),d-i*gap*Math.min(1,(len*leg.at[k][1]-d)/(gap*2.5))),u=spot(e-4),v=spot(e+4);return{i,ks,at:spot(e),dir:[v[0]-u[0],v[1]-u[1]],afloat:e>a+.5&&e<b,crew:names?all.filter(q=>names.includes(q[1])):all}})}};
// Gandalf is the Grey until he comes back from Moria, and the White from then on
const ROBES=[['#8e979f',FACE.ga],['#ffffff','<path d="M-7.600-3Q-9.500 8-7.500 13H7.500Q9.500 8 7.600-3 7-10.400 0-10.800-7-10.400-7.600-3z" fill="#dde3e8"/>'+face('#e6bd9b')+eyes('#2a1a14',1.3)+'<path d="M-6.600-1Q-7.200-9.600 0-10 7.200-9.600 6.600-1 5.600-5.800 0-7-5.600-5.800-6.600-1z" fill="#f6f8f9" stroke="#b4bfc8" stroke-width=".6"/><path d="M-5.300 3Q-2.500 2.500 0 3.400 2.500 2.500 5.300 3 5.500 9 0 12.500-5.500 9-5.300 3z" fill="#fbfcfc" stroke="#b4bfc8" stroke-width=".6"/><path d="M-3.500 3.900Q-1.500 2.900 0 4q1.500-1.100 3.500-.100" fill="none" stroke="#9aa5ae" stroke-width=".9"/>']];
const CROWN='<path d="M-6-4.200L-7.500-11-3.500-7.500 0-12 3.500-7.500 7.500-11 6-4.200Q0-6.200-6-4.200z" fill="#eef3f6" stroke="#8a95a0" stroke-width=".6"/><circle cy="-7" r="1" fill="#5fa8e0"/>';
let white=null;const robe=()=>{$('f-ar').firstChild.innerHTML=FACE.ar+(saga==='lotr'&&beat>29?CROWN:'');const w=saga==='lotr'&&beat>13;if(w===white)return false;white=w;COL.ga=ROBES[+w][0];document.querySelector('#f-ga g').innerHTML=ROBES[+w][1];return true};
const SAD={hobbit:{13:[-9,4],16:[2.5,99],17:[-9,3.4]},lotr:{5:[3,99],6:[-9,3.4],8:[2.5,99],9:[8,99],10:[-9,99],11:[1,99],20:[-9,3],23:[-9,99],26:[-9,99],27:[-9,9.4],28:[-9,99],29:[-9,6],31:[.5,5]}};
// the last line of The Hobbit offers the way on to The Lord of the Rings
const ended=()=>saga==='hobbit'&&!sel&&!leg&&beat===ST.hobbit.length-1&&talk===TALK.hobbit[beat].length-1;
const mood=()=>{{const o=$('onward'),e=ended();if(o.hidden===e){o.hidden=!e;o.style.bottom=$('dock').offsetHeight+16+'px'}}const q=SAD[saga][beat],n=leg?leg.cue:talk;$('faces').classList.toggle('sad',!!q&&n>=q[0]&&n<=q[1]);$('snow').hidden=!(ON.cr&&saga==='lotr'&&beat===8&&n>=2.5)};
const where=(k,at)=>{const pr=at??pg(k);if(!alone(k,beat)||k==='ar'&&saga==='lotr'&&beat===18&&leg?.ks.includes('lg'))return null;if(saga==='lotr'&&beat===3&&(k==='me'||k==='pi')&&!pr&&!leg?.ks.includes(k))return null; /* nobody meets them before Farmer Maggot's field */if(ONCE.includes(k)&&(!trips[saga][k][beat]||!leg?.ks.includes(k)&&!(stays(saga,k,beat)&&pr>0)))return null;if(saga==='lotr'?(k==='bo'&&beat>11)||(k==='ga'&&beat>9&&beat<14):(beat===17&&(k==='az'||k==='bl'))||(k==='az'&&beat===1&&(at??pg('co'))<1)||((k==='gg'||k==='go')&&beat!==4))return null;const t=trips[saga][k];if(t[beat])return cut(t[beat],pr).at(-1);for(let i=beat;i--;)if(t[i])return t[i].at(-1);return null};
const folk=ks=>{const n=ks.flatMap(k=>k==='co'?[...(saga==='hobbit'&&beat===1||away(saga,beat,'co','co')?[]:['Bilbo']),...(beat===17?[]:['the Dwarves'])]:crew(saga,k,beat).filter(m=>m!=='treebeard'&&!away(saga,beat,m,k)).map(m=>NAME[m]));if(ks.includes('bo')&&ks.length>1)return'The Fellowship';const t=n.length>4?n[0]+' and the others':n.length>1?n.slice(0,-1).join(', ')+' and '+n.at(-1):n[0];return t[0].toUpperCase()+t.slice(1)};
const hue=n=>{const w=speaker(n),ks=Object.keys(CREW[saga]),has=l=>l.some(m=>NAME[m]===w),k=ks.find(k=>has(crew(saga,k,beat)))||ks.find(k=>has(CREW[saga][k]));return k?COL[crew(saga,k,beat).find(m=>NAME[m]===w)||CREW[saga][k].find(m=>NAME[m]===w)]:GUEST[n][1]};
const ink=c=>{const[r,g,b]=[1,3,5].map(i=>{const v=parseInt(c.slice(i,i+2),16)/255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4}),l=.2126*r+.7152*g+.0722*b;return 1.05/(l+.05)>(l+.05)/.055?'#ffffff':'#0d1512'};
const voice=n=>`--c:${hue(n)};--t:${ink(hue(n))}`;
const pic=(m,c)=>`<i ${VILLAIN.has(m)?'class="sq" ':''}style="background:${COL[m]||c}"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#f-${m}" width="24" height="24"/></svg></i>`;
// break the scene into its steps
function plan(){const T=TALK[saga][beat],go=GO[saga][beat],movers=Object.keys(trips[saga]).filter(k=>trips[saga][k][beat]?.length>1&&(ONCE.includes(k)||where(k,1))),w=WHEN[saga][beat];
 const legs=w?w.split(' ').map(l=>{const[a,n]=l.split('@'),p=a.split(',').map(q=>q.split(':')),last=p.at(-1)[1]||'1',at={};for(const[k,t=last]of p)at[k]=[0,t[0]==='#'?trips[saga][k][beat].stop(+t.slice(1)):+t];return{ks:p.map(q=>q[0]),at,n:Math.min(T.length,+n)}}):movers.length?[{ks:movers,at:Object.fromEntries(movers.map(k=>[k,[0,1]])),n:0}]:[];
 const far={};for(const l of legs){for(const k of l.ks){l.at[k][0]=far[k]||0;far[k]=l.at[k][1]}[l.from,l.to]=l.at[l.ks[0]]}
 STEPS=[];for(let i=0;i<=T.length;i++){for(const l of legs)if(l.n===i)STEPS.push({...l,cue:i-.5});if(i<T.length)STEPS.push({say:i})}}
// who is missing from a scene, during which lines, and from which party if not all: the fallen, and Sam after he is sent home
const AWAY={hobbit:{1:{ga:[0,2.9]},4:{gollum:[-9,1.9]},9:{legolas:[[-9,5.9],[9.5,99]],tauriel:[[-9,5.9],[9.5,99]],le:[[-9,5.9],[9.5,99]]},10:{bard:[-9,3.9]},11:{radagast:[4.5,99,'ga'],az:[-9,4.4]},14:{radagast:[[-9,2.4,'ga'],[2.5,99,'gl']]},15:{co:[[-9,5.4,'bi'],[5.5,99,'co']]},16:{co:[-9,99,'co'],az:[[-9,.4],[6.5,99]],bolg:[5.5,99]},17:{co:[11.5,99]}},lotr:{2:{sam:[-9,5.9]},6:{arwen:[-9,.9],ar:[1.5,3.4],sam:[1.5,3.4],me:[1.5,3.4],pi:[1.5,3.4]},7:{legolas:[-9,-.2,'ar'],gimli:[-9,-.2,'ar']},18:{legolas:[-9,99,'ar'],gimli:[-9,99,'ar']},31:{sam:[[-9,4.4,'sa'],[4.5,99,'fr']]},23:{fr:[2.5,99],gollum:[2.5,99]},9:{ga:[12.5,99]},11:{bo:[4.5,99],me:[2,99],pi:[2,99],fr:[1.5,4.4],sam:[1.5,4.4],ar:[4.5,99],legolas:[4.5,99],gimli:[4.5,99]},12:{gollum:[-9,.9],me:[-9,4.4],pi:[-9,4.4]},13:{uruk:[[-9,-.1],[2.9,99]],treebeard:[[-9,4.9],[6.6,99]],me:[6.6,99],pi:[6.6,99]},14:{me:[-9,99],pi:[-9,99],treebeard:[-9,99]},24:{sam:[-1,99]},25:{sam:[-1,99],me:[-9,4.4],eowyn:[-9,4.4]},26:{fr:[.5,5.9],sam:[[-9,99,'fr']],gollum:[0,99]},27:{ar:[-9,3.4],legolas:[-9,3.4],gimli:[-9,3.4]},29:{gollum:[[-9,2.9],[6,99]]}}};
const away=(s,i,m,k)=>{const a=AWAY[s][i]?.[m],n=leg?leg.cue:talk;return!!a&&(a[0][0]?a:[a]).some(([from,to,p])=>n>=from&&n<=to&&(!p||p===k))};
// how far everyone is when step n begins
const before=n=>{const o={};STEPS.forEach((s,j)=>s.ks?.forEach(k=>{o[k]??=0;if(j<n)o[k]=s.at[k][1]}));return o};
const setTo=n=>{PR=before(n)};
// where line i is spoken
// Bilbo falls to Gollum's lake, far below the others
const LOST=warp([452,-12]),lost=(m,n=leg?leg.cue:talk)=>saga==='hobbit'&&beat===4&&n>=1&&(m==='co'||m==='gollum');
function spokenAt(i){const[n,,at]=TALK[saga][beat][i],me=speaker(n);if(n==='Spider')return spokenAt(i-1);if(lost(n==='Bilbo'?'co':n.toLowerCase(),i))return LOST;const ks=Object.keys(CREW[saga]).filter(k=>!ONCE.includes(k)&&crew(saga,k,beat).some(m=>NAME[m]===me)),not=k=>{const a=AWAY[saga][beat]?.[crew(saga,k,beat).find(m=>NAME[m]===me)];return a&&(a[0][0]?a:[a]).some(([from,to,p])=>i>=from&&i<=to&&(!p||p===k))},k=ks.find(k=>!not(k))||ks[0],done=STEPS.findIndex(s=>s.say===i);return(k&&where(k,before(done)[k]??1))||pt(at||hereOf(saga,beat,n,i)?.[2]||ST[saga][beat][1])}
const saying=n=>!leg&&TALK[saga][beat][talk]?.[0]===n;
// the middle of a travelling group, evened out over a stretch of its road: the view glides along instead of swinging with every bend
const midway=p=>{const w=Math.min(.3,130/Math.max(...leg.ks.map(k=>span(trips[saga][k][beat])*(leg.at[k][1]-leg.at[k][0])))),n=12;let x=0,y=0,t=0;for(let i=-n;i<=n;i++){const u=1-Math.abs(i)/(n+1);for(const k of leg.ks){const q=cut(trips[saga][k][beat],along(Math.max(0,Math.min(1,p+w*i/n)),k)).at(-1);x+=u*q[0];y+=u*q[1];t+=u}}return[x/t,y/t]};
const chasing=()=>saga==='hobbit'&&beat===1&&moving('co');
