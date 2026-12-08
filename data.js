// Maycomb board data. Units: inches. x = inches from WEST edge (0-30), z = inches from NORTH edge (0-40).
// Board: 30 in wide (west-east) x 40 in tall (north-south), north at the top.
(function(){
const EL = [];
const e = (id,name,kind,x,z,w,d,h,col,ex) => EL.push(Object.assign({id,name,kind,x,z,w,d,h,col},ex||{}));
const road = (id,name,pts,width,col,ex) => EL.push(Object.assign({id,name,kind:'road',pts,width,col},ex||{}));
const fence = (id,name,pts,h,col,style) => EL.push({id,name,kind:'fence',pts,h,col,style});
const path = (id,name,pts,col) => EL.push({id,name,kind:'path',pts,col});
const group = (id,name,members,note) => EL.push({id,name,kind:'group',members,note});
const sign = (id,name,x,z,text,dir,lvl) => EL.push({id,name,kind:'sign',x,z,w:1.1,d:0.06,h:1.8,col:'#e9dfc7',text,dir,lvl:lvl||0});
const mark = (id,name,x,z,y,col) => EL.push({id,name,kind:'marker',x,z,y:y||0.3,w:0.35,d:0.35,h:0.35,col:col||'#ffd400'});
const label = (id,name,x,z) => EL.push({id,name,kind:'label',x,z,w:0,d:0,h:0});

// ---------- ground & edges ----------
e('river','River (county line; Abbott County across it)','flat',0.6,20,1.2,40,0.05,'#4f86a8');
e('countyline','Maycomb County line (raised border round the board)','border',15,20,30,40,0.25,'#5b3f28');
e('deerspasture',"Deer's Pasture",'flat',4.7,23.4,6.6,13.2,0.04,'#b6b872');
e('schoolyardW','Schoolyard (west part)','flat',4.7,35,6.6,10,0.04,'#dcc58e',{key:true,label:'Dark schoolyard',lp:[3.2,31.4]});
e('schoolyardS','Schoolyard (behind the Radley lot)','flat',12.1,37.7,8.2,4.6,0.04,'#dcc58e');
group('schoolyard','Maycomb schoolyard (sandy)',['schoolyardW','schoolyardS']);
e('sand','Cold sand around the big oak (Scout feels it go cold near the tree)','flat',6.6,33.6,3,3,0.06,'#ead9ab',{round:true,key:true,label:'Cold sand: near the oak',lp:[5.0,32.6]});
e('sqlawn','Courthouse square lawn','flat',15,4.9,9,5,0.05,'#8fa25e');
e('lotsW','Front & back yards, west side','flat',11,23.4,6,13.2,0.03,'#93a868');
e('lotsE','Front & back yards, east side','flat',19.1,22.6,6.3,12.2,0.03,'#93a868');
e('radleylot','Radley lot: "swept" slate-gray yard, johnson grass & rabbit-tobacco','flat',11.2,33.4,6.4,4,0.05,'#86847c');
e('dump','Maycomb town dump','flat',27.6,8.55,1.4,1.9,0.12,'#6e6656');
e('woods','Woods (Bob Ewell’s kindling)','flat',28.45,5.2,3.1,4,0.04,'#3d5a35');
e('quarters','The Quarters (outside the southern town limits)','flat',25.1,38.35,9.8,3.3,0.04,'#b9744d');
e('churchyard','First Purchase churchyard: brick-hard clay','flat',23.4,38.4,2.4,3,0.06,'#a65a3a');
e('cemetery','Cemetery beside the church','flat',26.7,38.4,3.4,2.8,0.06,'#8d7f62');
e('eddy',"Barker's Eddy (creek swimming hole)",'flat',28.3,26,3.4,3,0.06,'#5c95b5');

// ---------- roads ----------
road('sqN','North road round the square',[[9.5,1.9],[20.5,1.9]],1,'#b5532f');
road('sqS','South road round the square',[[9.5,7.9],[20.5,7.9]],1,'#b5532f');
road('sqW','West road round the square (jail side)',[[10,1.4],[10,8.4]],1,'#b5532f');
road('sqE','East road round the square',[[20,1.4],[20,8.4]],1,'#b5532f');
road('mainst','Main residential street (curves at the Radley Place)',[[15,8.4],[15,29.6],[15.6,31.4],[17,33],[18.6,34.1],[19.5,35],[19.5,40]],1.5,'#b5532f');
road('sidestreet','Side street in front of the Radley house',[[8,30.7],[14.3,30.7]],1.4,'#b5532f',{key:true,label:'The road (side street)',lp:[11.8,30.7]});
road('backst','The back street (Cecil Jacobs’ long way)',[[23,8.4],[23,33.4],[20,34.6]],0.8,'#b5532f');
road('meridianhwy','Meridian highway',[[20.5,4.9],[26.2,4.9],[26.2,20],[30,20]],1.2,'#9b4a2c');
road('dumproad','Dirt road past the dump and the Ewells’',[[26.2,10.2],[29.2,10.2]],0.6,'#a87b4f');
road('lane','Narrow lane to the Negro settlement (500 yds past the Ewells’)',[[29.2,10.2],[29.2,14.6]],0.5,'#a87b4f');
road('eddyroad','Dirt road off the highway to Barker’s Eddy (~1 mi from town)',[[28.6,20],[28.6,24.6]],0.5,'#a87b4f');
road('tracks','Old sawmill tracks',[[15.2,36.45],[30,36.45]],0.4,'#4a3b30',{rail:true});
e('sidewalkW','West sidewalk (grass in the cracks)','flat',14.12,19.6,0.25,22.4,0.08,'#cfc6b4');
e('sidewalkE','East sidewalk (grass in the cracks)','flat',15.88,19.6,0.25,22.4,0.08,'#cfc6b4');
group('roads','Red-clay streets ("red slop" when it rains)',['sqN','sqS','sqW','sqE','mainst','sidestreet','backst']);
group('sidewalks','Sidewalks with grass growing on them',['sidewalkW','sidewalkE']);

// ---------- courthouse square ----------
e('courthouse','Maycomb County courthouse (early Victorian, sags)','store',15,4.8,3.6,2.4,1.6,'#ece6d8',{roof:'#8a8478'});
e('chporch','South porch: heavy 1856 pillars + Greek-revival columns','porch',15,6.3,3.2,0.7,1.6,'#d8d3c6',{cols:5});
e('chtower','Clock tower with rusty, unreliable clock','tower',15,4.4,1.0,1.0,4.4,'#e2dccd',{roof:'#6d6255'});
mark('office1','Atticus’s first office (inside courthouse): hat rack, spittoon, checkerboard, Code of Alabama',13.8,4.4,1.75,'#ffb000');
mark('courtroom','Courtroom: jury on the left under the long windows',16.3,4.6,1.75,'#ffb000');
['NW','NE','SW','SE'].forEach((k,i)=>e('oak'+k,'Live oak on the square','tree',i%2?18.6:11.4,i<2?3.2:6.6,1.4,1.4,2.2,'#4b6a3c'));
group('oaks_sq','Live oaks on the square',['oakNW','oakNE','oakSW','oakSE']);
e('mule1','Bony mule + Hoover cart in the oak shade','prop',11.8,5.8,0.9,0.4,0.45,'#6b5844');
e('mule2','Mule + wagon under a tree','prop',18.3,5.8,0.9,0.4,0.45,'#6b5844');
e('mule3','Mule + wagon under a tree','prop',11.6,3.9,0.9,0.4,0.45,'#6b5844');
group('mules','Mules, Hoover carts & wagons under the trees',['mule1','mule2','mule3']);
e('hitchrail','Iron public hitching rail (south side)','fencebox',15,7.25,5.6,0.08,0.3,'#3b3b3b');
['NW','NE','SW','SE'].forEach((k,i)=>e('mp'+k,'Monkey-puzzle bush','bush',i%2?19.2:10.8,i<2?2.7:7.1,0.5,0.5,0.6,'#2f4a2a'));
group('monkeypuzzle','Monkey-puzzle bushes on each corner',['mpNW','mpNE','mpSW','mpSE']);
e('countytoilet','County toilet (the courthouse outhouse Mr. Conner was locked in)','house',18.2,6.85,0.55,0.5,0.6,'#bba98a',{roof:'#5b4636'});
e('pic1','Picnic party','flat',12.6,4.6,0.7,0.5,0.06,'#d24b3e');
e('pic2','Picnic party','flat',17.6,3.4,0.7,0.5,0.06,'#3e6fd2');
e('pic3','Picnic party','flat',17.4,6.2,0.7,0.5,0.06,'#e2b23a');
group('picnic','Picnic parties on the square (trial day)',['pic1','pic2','pic3']);
e('blackdog','Black dog suffering in the heat','prop',16.9,6.95,0.35,0.15,0.2,'#1d1d1d');
e('flivver','Borrowed flivver backing round the square','car',20,6.4,0.4,0.8,0.35,'#2d2d2d');
e('sqlight','Street light at the corner of the square (Atticus waits here)','pole',15.95,8.3,0.1,0.1,1.6,'#444');

// store ring (outer square)
e('tribune','The Maycomb Tribune (NW corner; Mr. Underwood lives upstairs)','store',9,0.8,1.2,1.0,1.7,'#c9b79a');
mark('underwood','Mr. Underwood’s upstairs window (shotgun)',9.65,1.0,1.35);
e('jail','Maycomb Jail: red brick, steel bars, church-like windows','jail',9,2.2,1.2,1.4,2.0,'#a33b2b');
e('jailcord','Extension cord + light bulb down the jail’s side','prop',9.0,2.95,0.1,0.06,1.4,'#f1e36b');
e('tyndals','Tyndal’s Hardware','store',9,3.55,1.2,1.1,1.3,'#b8a07c');
e('jitney','Jitney Jungle (grocery)','store',9,4.75,1.2,1.1,1.2,'#c5b089');
e('storeW4','Store','store',9,5.9,1.2,1.0,1.2,'#bfae8f');
e('bank','Maycomb Bank building (Atticus’s later office)','store',9,7.25,1.2,1.5,1.8,'#d1c7b3');
e('atticuscar','Atticus’s car parked in front of the bank','car',10.05,7.2,0.4,0.75,0.35,'#20262e');
e('elmores','V. J. Elmore’s (the baton)','store',10.95,9,1.6,1.2,1.2,'#c3b08f');
e('postoffice','Post office (the post office corner)','store',13.45,9,1.6,1.2,1.3,'#d6cdb9');
e('sinkfields','Sinkfield’s Tavern (the hub Maycomb grew from)','store',16.7,9,1.8,1.2,1.4,'#b49a74');
e('storeS3','Store','store',18.7,9,1.6,1.2,1.2,'#c6b391');
e('storeSE','Store','store',21.1,9,1.2,1.2,1.2,'#bfae8f');
e('storeE1','Store','store',21.1,2.05,1.2,1.1,1.2,'#c6b391');
e('storeE2','Store','store',21.1,3.45,1.2,1.4,1.2,'#bfae8f');
e('storeE3','Store','store',21.1,6.25,1.2,1.3,1.2,'#c6b391');
e('storeE4','Store','store',21.1,7.65,1.2,1.3,1.2,'#bfae8f');
e('okcafe','O.K. Café (north side of the square)','store',12.6,0.8,1.6,1.0,1.2,'#bda684');
e('hotel','Hotel','store',14.6,0.8,1.6,1.0,1.8,'#d9cdb4');
e('drugstore','Maycomb Drugstore (window with enema bags)','store',16.6,0.8,1.6,1.0,1.3,'#c7b393');
e('barbershop','Barbershop','store',18.5,0.8,1.4,1.0,1.2,'#bfa987');
e('storeN','Store','store',20.9,0.8,1.6,1.0,1.2,'#c6b391');
group('storering','Larger square of stores around the courthouse square',['tribune','jail','tyndals','jitney','storeW4','bank','elmores','postoffice','sinkfields','storeS3','storeSE','storeE1','storeE2','storeE3','storeE4','storeN','barbershop','drugstore','hotel','okcafe']);
e('mobcar1','Car from the Meridian highway','car',10,2.7,0.4,0.75,0.35,'#3a3a3a');
e('mobcar2','Car','car',10,3.6,0.4,0.75,0.35,'#4b4038');
e('mobcar3','Car','car',10,4.5,0.4,0.75,0.35,'#2f3a33');
e('mobcar4','Car','car',10,5.4,0.4,0.75,0.35,'#403a46');
group('mobcars','Four dusty cars stopped at the jail',['mobcar1','mobcar2','mobcar3','mobcar4']);

// ---------- street to the post office corner ----------
for(let i=0;i<8;i++) e(i?'h8_'+i:'cecil',i?'House on the way to the post office corner':'Cecil Jacobs’ house (next to the post office)','house',13.2,10.15+i*0.875,0.8,0.7,0.8,'#e7e2d4',{roof:'#6b5a4a'});
group('eight','The eight houses between Mrs. Dubose’s and the post office corner',['cecil','h8_1','h8_2','h8_3','h8_4','h8_5','h8_6','h8_7']);
for(let i=0;i<8;i++) e('h8e_'+i,'House on the way to the post office corner (east side)','house',16.8,10.15+i*0.875,0.8,0.7,0.8,'#e7e2d4',{roof:'#6b5a4a'});
group('eightE','Eight small houses on the east side toward the post office corner',['h8e_0','h8e_1','h8e_2','h8e_3','h8e_4','h8e_5','h8e_6','h8e_7']);
for(let i=0;i<6;i++) e('sl'+i,'Street light','pole',i%2?15.95:14.05,10+i*3.6,0.1,0.1,1.6,'#444');
group('streetlights','Street lights all the way down the street to town',['sl0','sl1','sl2','sl3','sl4','sl5','sqlight']);

// ---------- WEST side (Finch side) ----------
e('dubose','Mrs. Dubose’s house (dog-trot hall)','house',11.4,18.2,2.2,2.0,1.5,'#e6dccb',{roof:'#5e4a3c',dogtrot:true});
e('dubose_steps','Mrs. Dubose’s steep front steps','steps',12.75,18.2,0.5,0.7,0.6,'#cfc4b0');
e('camellias','Mrs. Dubose’s camellia bushes','hedge',13.5,18.2,0.5,2.4,0.45,'#2e5a33',{flowers:'#d23b5a'});
e('rachel','Miss Rachel Haverford’s house (Dill stays here)','house',11.4,20.9,2.2,1.8,1.5,'#efe7d6',{roof:'#6a4f3d'});
e('rachel_steps','Miss Rachel’s front steps','steps',12.75,20.9,0.5,0.6,0.4,'#cfc4b0');
mark('dillswindow','Dill’s window (side of Miss Rachel’s)',11.4,21.85,0.9);
e('fishpool','Miss Rachel’s fishpool','flat',9.3,20.3,1.0,0.8,0.08,'#4f86a8',{round:true});
e('collards','Miss Rachel’s collard patch','hedge',9.3,22.0,2.4,0.6,0.2,'#557a3a');
fence('wirefence','Wire fence: Miss Rachel’s / Finch back yard',[[8,22.4],[11,22.4]],0.35,'#888','wire');
fence('lowwall','Low wall between Miss Rachel’s yard and the Finch driveway',[[11,22.4],[14,22.4]],0.25,'#bdb3a2','wall');
e('driveway','Finch driveway','flat',12.5,22.75,3,0.6,0.06,'#a99c86');
e('familycar','Atticus’s car (Finch driveway)','car',13.3,22.75,0.75,0.4,0.35,'#20262e',{rot:90});
e('finch','Finch house (Atticus, Jem, Scout, Calpurnia)','house',11.6,24.3,2.6,2.2,1.8,'#f4f1e8',{roof:'#6b4a3a'});
e('finch_porch','Finch front porch','porch',13.15,24.3,0.5,2.2,1.0,'#ddd6c6',{cols:3,alongZ:true});
e('wisteria','Wisteria vine at the end of the porch','bush',13.25,25.35,0.35,0.35,0.9,'#8a6bb3');
e('porchswing','Porch swing','prop',13.2,23.6,0.15,0.5,0.25,'#7b5a3f');
e('finchyard','Finch front yard','flat',13.7,24.3,0.55,2.8,0.05,'#9db070',{key:true,label:'Finch front yard',lp:[13.7,25.4]});
e('backsteps','Finch back steps','steps',10.05,24.3,0.5,0.7,0.35,'#cfc4b0');
e('chinaberry1','Giant chinaberry tree','tree',8.9,23.3,1.1,1.1,2.6,'#557a3a');
e('chinaberry2','Giant chinaberry tree','tree',8.9,24.9,1.1,1.1,2.6,'#557a3a');
group('chinaberry','Twin chinaberry trees',['chinaberry1','chinaberry2']);
e('treehouse','Treehouse between the chinaberries','box',8.9,24.1,0.8,0.8,0.4,'#8b6a48',{y:1.6});
fence('backfence','Finch back fence (it squeaks)',[[8,22.4],[8,25.6]],0.45,'#a08060','picket');
e('houseA','Neighbor’s house (unnamed)','house',11.6,26.7,2.0,1.6,1.4,'#e7e2d4',{roof:'#6b5a4a'});
e('furniture','Miss Maudie’s furniture + her oak rocking chair','prop',13.45,26.7,0.7,0.6,0.35,'#7a5534');
e('houseB','Neighbor’s house (unnamed)','house',11.6,28.85,2.0,1.6,1.4,'#e7e2d4',{roof:'#6b5a4a'});
e('lightpole','Light-pole on the corner (its street light)','pole',14.05,29.85,0.18,0.18,2.0,'#4a4a4a',{key:true,label:'Corner street light'});

// ---------- Radley Place ----------
e('radley','Radley house: low, once white, gone slate-gray, green shutters, rotted shingles, no screen doors','house',11.3,33.0,3.0,1.8,1.2,'#6f6f6a',{roof:'#3f3a35',shutters:'#3f6b45'});
e('radley_porch','Radley deep front porch (brown door)','porch',11.3,31.85,2.6,0.6,0.9,'#5d5c57',{cols:4});
e('radley_steps','Radley front steps','steps',11.3,31.45,0.6,0.3,0.25,'#77756d');
mark('radley_window','Long shuttered window left of the brown door (view to the post office corner)',12.3,32.05,0.75);
e('cannas','Mrs. Radley’s cannas at the porch edge','bush',10.0,31.65,0.3,0.3,0.45,'#d2502c');
fence('radley_picket','Remains of a picket fence ("drunkenly" guarding the yard)',[[8,31.42],[11.8,31.42],[12.9,31.42],[14.3,31.42]],0.35,'#9a958a','picket');
e('radley_gate','Radley gate hanging on a homemade hinge','gate',12.35,31.42,0.6,0.08,0.4,'#8d887d');
e('radoak1','Oak keeping the sun off the Radley house','tree',9.0,33.6,1.3,1.3,2.4,'#3f5a35');
e('radoak2','Oak keeping the sun off the Radley house','tree',13.8,33.5,1.3,1.3,2.4,'#3f5a35');
group('radley_oaks','Oak trees around the Radley house',['radoak1','radoak2']);
e('liveoak1','Live oak at the edge of the Radley lot','tree',8.6,31.9,1.1,1.1,2.3,'#4b6a3c');
e('liveoak2','Live oak with the knot-hole','tree',9.6,31.9,1.1,1.1,2.3,'#4b6a3c');
group('liveoaks2','Two live oaks at the edge of the Radley lot',['liveoak1','liveoak2']);
mark('knothole','Knot-hole with tinfoil (eye level)',9.6,31.6,0.55,'#e9eef2');
e('roots','Oak root growing into the road (Scout trips)','prop',9.2,31.0,0.6,0.15,0.08,'#5b4130',{key:true,label:'Root in the road (Scout trips)'});
e('radley_back','Radley back porch: 2 doors, 2 dark windows, two-by-four post, Franklin stove, hat-rack mirror','porch',11.3,34.15,3.0,0.5,0.9,'#5d5c57',{cols:2});
mark('radley_sidewin','Side window with the hanging shutter',9.75,33.1,0.85);
fence('radley_backfence','High wire fence at the rear of the Radley lot',[[8,35.35],[14.4,35.35]],0.7,'#999','wire');
e('radley_garden','Radley garden (inside the rear fence)','flat',11.4,34.85,2.8,0.8,0.08,'#6d7d44');
e('radley_outhouse','Narrow wooden outhouse','house',13.6,34.8,0.4,0.4,0.7,'#7a6047',{roof:'#4a3a2c'});
e('chickenyard','Radley chickenyard','flat',8.95,34.8,1.6,1.0,0.06,'#8f7d5c');
e('pecan1','Tall pecan tree dropping nuts into the schoolyard','tree',8.5,34.6,1.0,1.0,2.6,'#5c7a3e');
e('pecan2','Tall pecan tree','tree',9.3,35.2,1.0,1.0,2.6,'#5c7a3e');
group('chickenpecans','Radley chickenyard with tall pecan trees',['chickenyard','pecan1','pecan2']);
mark('pants','Where Jem’s pants caught on the fence',10.4,35.35,0.6,'#ff8a00');

// ---------- school ----------
e('bigoak','The big oak: single, ancient (two children can’t reach around it)','tree',6.6,33.6,2.4,2.4,3.2,'#3f5a35',{trunk:0.8,key:true,label:'BIG OAK (single, ancient)',lp:[6.6,35.0]});
fence('schoolfence','Fence between the schoolyard and Deer’s Pasture',[[1.4,30],[8,30]],0.35,'#999','wire');
e('grammarschool','Maycomb grammar school','store',11.2,37.6,4.4,2.4,1.8,'#a85a3e');
e('highschool','High school with the auditorium (lights blazing)','store',4.0,37.8,4.4,3.2,2.1,'#9c4f38',{lit:true,key:true,label:'High school auditorium (pageant)'});
mark('attackspot','The attack: past the oak, a few yards from the road',7.6,32.4,0.3,'#ff3b30');
Object.assign(EL[EL.length-1],{key:true,label:'ATTACK: a few yards from the road'});

// ---------- EAST side (Maudie side) ----------
e('avery','Boarding house where Mr. Avery lives','house',18.6,18.2,2.2,1.8,2.0,'#e9e4d6',{roof:'#6a5646'});
e('avery_porch','Mr. Avery’s porch (sneezing till nine)','porch',17.25,18.2,0.5,1.8,1.0,'#d8d0bf',{cols:3,alongZ:true});
e('stephanie','Miss Stephanie Crawford’s house','house',18.6,24.0,2.0,1.8,2.2,'#ede3cf',{roof:'#5c4a3d'});
mark('stephanie_window','Miss Stephanie’s upstairs window',17.55,24.0,1.7);
e('maudie','Miss Maudie Atkinson’s house (tin roof; burns down)','house',18.6,26.9,2.2,1.8,2.2,'#f6f3ea',{roof:'#b9bec4'});
e('maudie_porch','Miss Maudie’s upstairs porch + pillar (Mr. Avery slides down)','porch',17.25,26.9,0.5,1.8,2.0,'#e3ddcf',{cols:3,alongZ:true});
mark('maudie_room','Upstairs front room where Miss Caroline boards',17.5,26.4,1.75);
e('azalea1','Miss Maudie’s azaleas','bush',16.6,26.1,0.45,0.45,0.4,'#e06aa0');
e('azalea2','Miss Maudie’s azaleas','bush',16.6,27.7,0.45,0.45,0.4,'#e06aa0');
group('azaleas','Miss Maudie’s azaleas (keep out!)',['azalea1','azalea2']);
e('mpecan1','Miss Maudie’s pecan tree','tree',20.9,26.3,1.1,1.1,2.6,'#5c7a3e');
e('mpecan2','Miss Maudie’s pecan tree','tree',21.4,27.7,1.1,1.1,2.6,'#5c7a3e');
group('maudie_pecans','Miss Maudie’s pecan trees (east of her house)',['mpecan1','mpecan2']);
e('hydrant','Fire hydrant (hose bursts)','prop',16.15,25.6,0.15,0.15,0.3,'#c8312b');
e('roofman1','Man on the next roof beating out sparks','prop',18.6,24.0,0.15,0.15,0.35,'#2b2b2b',{y:2.7});
e('roofman2','Man on the next roof beating out sparks','prop',18.6,29.6,0.15,0.15,0.35,'#2b2b2b',{y:2.0});
group('roofmen','Men on the adjacent roofs with blankets',['roofman1','roofman2']);
e('houseE2','Neighbor’s house (unnamed)','house',18.6,29.6,2.0,1.6,1.5,'#e7e2d4',{roof:'#6b5a4a'});
e('truck1','Maycomb fire truck (pushed back to town)','car',15,24.6,0.5,1.1,0.45,'#c8312b');
e('truck2','Abbottsville fire truck','car',15,26.2,0.5,1.1,0.45,'#d1442f');
e('truck3','Clark’s Ferry fire truck (60 miles away)','car',15,27.8,0.5,1.1,0.45,'#b8352a');
group('firetrucks','Three fire trucks in front of Miss Maudie’s',['truck1','truck2','truck3']);

// ---------- south edge, Quarters ----------
mark('mark500','About 500 yards past the Radley Place (squeezed to fit)',19.5,35.6,0.3,'#ff8a00');
e('harryj','Harry Johnson’s house (drives the Mobile bus; owns Tim Johnson)','house',21.6,35.2,1.4,1.0,1.1,'#e2dccb',{roof:'#6b5a4a'});
label('townlimits','Southern town limits',17,36.1);
e('firstpurchase','First Purchase African M.E. Church: paint-peeled frame','house',23.4,38.6,1.6,2.2,1.5,'#d9d2c4',{roof:'#6d6255'});
e('steeple','Steeple and bell (the only ones in Maycomb)','tower',23.4,37.35,0.6,0.6,3.4,'#d9d2c4',{roof:'#6d6255'});
mark('church_int','Inside: kerosene lamps, pine benches, oak pulpit, “God Is Love” banner, print of The Light of the World',23.4,38.9,1.6,'#ffb000');
e('grave1','Grave: colored glass & Coca-Cola bottles','prop',25.6,37.6,0.3,0.15,0.3,'#8b8b85');
e('grave2','Grave with a lightning rod','prop',26.6,38.2,0.3,0.15,0.5,'#8b8b85');
e('grave3','Infant grave with candle stumps','prop',27.6,38.9,0.25,0.12,0.25,'#8b8b85');
e('grave4','Crumbling tombstone','prop',25.8,39.3,0.3,0.15,0.35,'#8b8b85');
group('graves','Graves: tombstones, glass, bottles, lightning rods, candles',['grave1','grave2','grave3','grave4']);
e('calhouse','Calpurnia’s house (assumed: in the Quarters)','house',21.3,39.1,1.0,0.8,0.8,'#cdb89a',{roof:'#5b4636'});
e('qcabin1','Cabin in the Quarters','house',29.1,37.6,0.9,0.7,0.7,'#a88d6b',{roof:'#5b4636'});
e('qcabin2','Cabin in the Quarters','house',29.1,39.2,0.9,0.7,0.7,'#a88d6b',{roof:'#5b4636'});

// ---------- east band: dump, Ewells, settlement, Link Deas, Barker's Eddy ----------
e('linkstore','Link Deas’s store','store',24.5,7.0,1.4,1.2,1.2,'#b9a07a');
e('linkhouse','Link Deas’s house','house',24.5,11.4,1.4,1.2,1.2,'#e2dccb',{roof:'#6b5a4a'});
e('spring','Spring at one end of the dump (Ewells’ water)','flat',26.95,7.7,0.5,0.5,0.08,'#5aa0c8',{round:true});
e('ewellyardflat','Ewells’ dirty yard','flat',29.15,8.6,1.5,2.1,0.06,'#7d6e58');
e('ewellcabin','Ewell cabin: plank + corrugated iron, flattened-tin-can roof, on 4 limestone lumps, open windows','house',29.15,8.3,1.0,0.9,0.8,'#7b6b55',{roof:'#9aa0a6',stilts:true});
fence('ewellfence','Fence of tree limbs, broomsticks & tool heads with barbed wire',[[28.4,7.5],[29.9,7.5],[29.9,9.65],[28.4,9.65],[28.4,7.5]],0.4,'#6b5a45','limbs');
e('crazygate','The Ewells’ crazy gate','gate',28.9,9.65,0.5,0.08,0.4,'#6b5a45');
e('modelt','Model-T Ford on blocks','car',28.75,9.1,0.35,0.6,0.3,'#2a2a2a');
e('dentistchair','Discarded dentist’s chair','prop',29.6,9.2,0.2,0.2,0.3,'#d9d9d9');
e('icebox','Ancient icebox','prop',29.6,7.9,0.2,0.2,0.35,'#ecebe4');
e('junk','Old shoes, table radios, picture frames, fruit jars + orange chickens','prop',28.8,7.9,0.3,0.25,0.12,'#c47a33');
group('ewellyard','Ewell yard junk',['ewellyardflat','modelt','dentistchair','icebox','junk']);
e('geraniums','Six slop jars of red geraniums along the fence','hedge',29.15,7.62,1.2,0.15,0.2,'#a33',{flowers:'#ff2a2a'});
for(let i=0;i<3;i++) e('scabin'+i,'Cabin in the Negro settlement','house',27.8+(i%2)*1.4,15.4+i*1.1,1.0,0.8,0.7,'#a88d6b',{roof:'#5b4636'});
e('settlementflat','Negro settlement (Tom Robinson’s home)','flat',28.6,16.5,2.8,3.6,0.04,'#a98d61');
group('settlement','The little settlement beyond the dump (Tom & Helen Robinson)',['settlementflat','scabin0','scabin1','scabin2']);
e('cottonwagon','Cotton wagon on the highway (a ride to the Eddy)','car',27.4,20,0.9,0.45,0.4,'#7a5534',{rot:90});

// ---------- west edge: signs, Dew-Drop ----------
sign('sign_meridian','Finger-post: Meridian, Miss.',2.4,10.0,'Meridian, Miss. (Meridian highway)','W',0);
sign('sign_junction','Finger-post: Maycomb Junction / Abbott County',2.4,10.0,'Maycomb Junction 14 mi • Abbott County, across the river','W',1);
sign('sign_abbottsville','Finger-post: Abbottsville',2.4,10.0,'Abbottsville: Sunday bus, picture show','W',2);
sign('sign_landing','Finger-post: Finch’s Landing',2.4,10.0,'Finch’s Landing 20 mi','W',3);
sign('sign_clarks','Finger-post: Clark’s Ferry',1.9,7.4,'Clark’s Ferry 60 mi','W',0);
sign('sign_mobile','Finger-post: Mobile',18.3,38.0,'Mobile (Harry Johnson’s bus)','S',0);
sign('sign_hounds','Finger-post: county hounds',18.3,38.0,'County hounds 10 mi out the road','S',1);
e('dewdrop','Dew-Drop Inn & Fishing Camp (riverside gambling hall)','house',2.6,13.0,1.6,1.2,1.0,'#b49a74',{roof:'#5b4636'});

// ---------- zone labels ----------
label('zone_business','Business section (up the street past Mrs. Dubose’s)',11.5,13.5);
label('eddylabel','Barker\u2019s Eddy',28.3,25.2);
label('zone_south','Southern neighborhood (the kids’ old territory)',11,27.4);

// ---------- routes (shown when a quote needs them) ----------
path('boundary','Summer boundary: within calling distance of Calpurnia',[[8.1,16.9],[16.1,16.9],[16.1,31.6],[8.1,31.6],[8.1,16.9]],'#ff8a00');
path('telescope','Line of sight: treehouse to schoolyard (two-power telescope)',[[8.9,24.1],[5.2,32.5]],'#ffd400');
path('route_kidsrun','Kids’ run up the sidewalk to meet Atticus',[[13.9,24.3],[14.1,23.5],[14.1,10],[13.9,9.7]],'#ff8a00');
path('route_upstreet','Up the street past Mrs. Dubose’s to the business section',[[15.9,24.6],[15.9,9.7],[16,8.6]],'#ffd400');
path('route_atticus','Atticus’s walk: bank → home (4 trips a day ≈ 2 miles)',[[9.7,7.4],[10.3,7.9],[15,7.9],[14.6,8.6],[14.6,24.3],[13.9,24.3]],'#5ad1ff');
path('route_cecil','Cecil Jacobs’ long way round (1 mile a day)',[[13.65,10.15],[14.6,9.8],[15,7.9],[23,7.9],[23,33.4],[20,34.6],[19.5,35.9],[16.4,36],[13.6,37.3]],'#c86bff');
path('route_escape','Escape from the Radley back yard',[[10.2,35.6],[7.4,34.6],[5.4,31],[5.4,29.4],[8,24.3],[10.05,24.3]],'#ff3b30');
path('route_jem','Jem goes back for his pants',[[10.05,24.3],[7.6,24.6],[5.8,28],[5.8,31.5],[6.5,35.9],[10.4,35.6]],'#c86bff');
path('route_cal','Atticus drives Calpurnia home',[[13.3,22.75],[14.6,22.9],[14.6,29.6],[15.3,31.6],[18.9,34.6],[19.2,38.6],[20.6,39.1]],'#5ad1ff');
path('route_tim','Tim Johnson walks the inner rim of the curve',[[19.0,36.5],[18.9,35.2],[17.5,34.2],[15.8,32.6],[15.0,31.4],[14.6,30.4]],'#ff3b30');
path('route_mob','Four cars: Meridian hwy → around the square → past the bank → jail',[[26.2,4.9],[20,4.9],[20,7.9],[10,7.9],[10,2.4]],'#ff3b30');
path('route_kidsjail','Kids’ dash: across the square → Jitney Jungle door → Tyndal’s door',[[14.6,8.2],[12.6,6.4],[11,5],[9.7,4.75],[9.7,3.55]],'#ffd400');
path('route_south','Folks from the south end of the county pass the Finch house',[[19.5,40],[19.5,35],[17,33],[15.4,30.8],[15.4,24.3],[15.4,9]],'#ffd400');
path('route_helenshort','Helen’s short way (the public road past the Ewells’)',[[28.4,16.2],[29.2,14.6],[29.2,10.4],[26.2,10.4],[25.3,11.4]],'#ff3b30');
path('route_helenlong','Helen’s long way round (nearly a mile extra)',[[28.2,16.6],[28,19.6],[26.4,19.6],[26.4,11.8],[25.3,11.6]],'#5ad1ff');
path('route_tomfamily','Off the highway, by the dump, past the Ewells’, down the lane',[[26.2,8],[26.2,10.2],[29.2,10.2],[29.2,15.4],[28.4,15.6]],'#ffd400');
path('route_pageant','Pageant night, way there: home → corner → past the Radley Place → schoolyard → big oak → high school',[[13.9,24.3],[14.1,25],[14.1,29.6],[13,30.7],[9.2,30.9],[7.9,31.2],[7.7,33.2],[6.4,35.4],[4.9,36.2]],'#c86bff');
Object.assign(EL[EL.length-1],{key:true,label:'Way there',lp:[8.2,34.3]});
path('route_return','Pageant night, way back: auditorium → dark schoolyard → cold sand → big oak → toward the road (attack)',[[3.4,36.2],[4.4,34.9],[5.4,34.0],[6.4,32.9],[7.6,32.4],[7.95,31.6]],'#ff3b30');
Object.assign(EL[EL.length-1],{key:true,label:'Way back',lp:[3.6,34.4]});
path('route_boo','Boo Radley carries Jem home: road → corner → across the Finch front yard',[[7.6,32.4],[8.4,30.8],[13.4,30.7],[14.1,29.6],[14.1,25.4],[13.6,24.8]],'#ff8a00');
Object.assign(EL[EL.length-1],{key:true,label:'Man carries Jem home',lp:[14.1,27.6]});
path('route_escort','Scout walks Boo home: down the sidewalk → corner → gate → porch',[[13.4,24.3],[14.1,24.9],[14.1,29.8],[12.4,30.9],[12.35,31.5],[11.3,31.8]],'#5ad1ff');
path('viewline','View from the Radley porch up the street to town',[[12.3,32.0],[14.6,29.5],[15,10],[13.5,9.6]],'#ffd400');

// ---------- insides of the important buildings (lift-off roofs) ----------
// item: [name ('' = no label), kind, dx (east +), dz (south +), w, d, h, color, y, source, extra]
// source: 'qN' = from quote N, 'book' = from the novel but not in our quotes, 'guess' = layout guess
const S = (id,o) => Object.assign(EL.find(x=>x.id===id), o);
const IN = (id, items, o) => S(id, Object.assign({inside: items.map(r=>({n:r[0],k:r[1],dx:r[2],dz:r[3],w:r[4],d:r[5],h:r[6],col:r[7],y:r[8]||0,src:r[9]||'',ex:r[10]||{}}))}, o||{}));
IN('courthouse',[
 ['','wall',-0.6,0,0.05,2.3,1.6,'#d8d1c1'],
 ['Atticus’s first office','rug',-1.18,0,1.1,2.2,0.01,'#b9a888',0,'q1'],
 ['Hat rack','pole',-1.6,-0.9,0.06,0.06,0.55,'#5a4330',0,'q1'],
 ['Spittoon','cyl',-1.6,0.85,0.14,0.14,0.1,'#b08a3c',0,'q1'],
 ['Checkerboard (on a little table)','table',-1.05,0.25,0.32,0.32,0.28,'#6b4a33',0,'q1',{top:'#2a2a2a'}],
 ['','box',-1.69,-0.25,0.08,0.5,0.32,'#6b5440'],
 ['Unsullied Code of Alabama','box',-1.6,-0.25,0.12,0.18,0.06,'#8a1f1f',0.32,'q1'],
 ['Courtroom','rug',0.6,0,2.3,2.2,0.01,'#a99878',0,'book'],
 ['Judge’s bench','box',1.55,0.2,0.3,0.9,0.45,'#6b4a33',0,'book'],
 ['Witness chair','chair',1.25,-0.35,0.16,0.16,0.26,'#6b4a33',0,'book'],
 ['Jury box: on the left, under the long windows','box',0.85,-0.95,1.0,0.28,0.22,'#7a5a3e',0,'q69'],
 ['Long windows','pane',0.85,-1.17,1.1,0.03,0.7,'#cfe7ff',0.6,'q69'],
 ['Counsel tables','box',0.62,0.2,0.5,0.22,0.22,'#7a5a3e',0,'book'],
 ['','box',0.62,0.62,0.5,0.22,0.22,'#7a5a3e'],
 ['Spectator benches','rows',-0.05,0,0.12,1.9,0.15,'#8a6a48',0,'book',{n:2,sx:0.22}],
 ['Colored balcony (Jem, Scout & Dill watch the trial)','floor',-0.4,0,0.36,2.2,0.04,'#8a6a48',1.0,'book']
],{inNote:'In the book the courtroom is upstairs; it is shown on one floor here so you can see it.'});
IN('firstpurchase',[
 ['Pine benches for pews','rows',-0.38,-0.62,0.5,0.1,0.12,'#d8b67a',0,'q52',{n:5,sz:0.28}],
 ['','rows',0.38,-0.62,0.5,0.1,0.12,'#d8b67a',0,'',{n:5,sz:0.28}],
 ['Rough oak pulpit','box',0,0.8,0.3,0.2,0.35,'#7a5534',0,'q52'],
 ['“God Is Love” banner (faded pink silk)','pane',0,1.03,0.8,0.02,0.28,'#e8a6b8',0.75,'q52'],
 ['Print of Hunt’s The Light of the World','pane',0.74,0.45,0.02,0.25,0.3,'#c9a35a',0.7,'q52'],
 ['Kerosene lamps on brass brackets','lamp',-0.7,-0.6,0.08,0.08,0.08,'#ffd36b',0.9,'q52'],
 ['','lamp',-0.7,0.3,0.08,0.08,0.08,'#ffd36b',0.9],['','lamp',0.7,-0.6,0.08,0.08,0.08,'#ffd36b',0.9],['','lamp',0.7,-0.05,0.08,0.08,0.08,'#ffd36b',0.9]
],{inNote:'Unceiled and unpainted inside (quote 52). The door is at the steeple (north) end.'});
IN('finch',[
 ['','wall',0,0,0.05,2.1,1.8,'#ece6d8'],['','wall',-0.62,0,1.25,0.05,1.8,'#ece6d8'],['','wall',-0.62,-0.52,0.05,1.05,1.8,'#ece6d8'],
 ['Living room (front, by the porch)','rug',0.62,0,1.1,2.0,0.01,'#9c5c48',0,'book'],
 ['Atticus’s chair + reading lamp (he reads the paper after supper)','chair',0.85,-0.6,0.3,0.3,0.3,'#5b3b2a',0,'book'],
 ['','lamp',1.1,-0.85,0.1,0.1,0.1,'#ffd36b',0.45],
 ['Jem’s room','bed',-0.95,-0.6,0.3,0.6,0.15,'#d9d4c4',0,'book'],
 ['Scout’s room: Dill hides under her bed (ch. 14)','bed',-0.3,-0.6,0.3,0.6,0.15,'#e7d9c9',0,'book'],
 ['Kitchen (Calpurnia’s)','box',-0.95,0.78,0.4,0.25,0.3,'#3a3a3a',0,'book']
]);
IN('radley',[
 ['','wall',-0.28,-0.38,0.05,0.95,1.2,'#5d5a54'],['','wall',0.28,-0.38,0.05,0.95,1.2,'#5d5a54'],['','wall',0,0.1,2.9,0.05,1.2,'#5d5a54'],
 ['Front hall behind the brown door','rug',0,-0.4,0.5,0.85,0.01,'#4a3a30',0,'q91'],
 ['Front room behind the long shuttered window','rug',0.85,-0.4,1.1,0.8,0.01,'#5a4a3c',0,'q91'],
 ['Living room: Boo cutting Tribune items for his scrapbook (ch. 1)','chair',-0.85,-0.4,0.28,0.28,0.28,'#4a3a2c',0,'book'],
 ['','table',-0.5,-0.4,0.25,0.2,0.2,'#5a4330',0,'',{top:'#d9d4c4'}]
],{inNote:'Nobody in the book describes the inside of the Radley house except Boo’s scrapbook scene, so most of this layout is a guess.'});
IN('jail',[
 ['Stairs up to the cells','box',-0.35,0.42,0.3,0.45,0.45,'#7a6047',0,'need'],
 ['Second floor','floor',-0.2,-0.1,0.8,1.1,0.04,'#7a6a5a',1.0,'need'],
 ['Tom Robinson’s cell','bars',-0.2,-0.2,0.6,0.6,0.6,'#222',1.04,'book'],
 ['Cot','bed',-0.3,-0.25,0.2,0.4,0.08,'#bbbbbb',1.04,'book'],
 ['2nd-floor window the extension cord runs out of','pane',0,0.69,0.25,0.02,0.3,'#ffe27a',1.3,'q62']
]);
IN('tribune',[
 ['Printing press','box',-0.15,0.1,0.4,0.3,0.35,'#2b2b2b',0,'book'],
 ['Upstairs: Mr. Underwood lives above the office','floor',0.15,0,0.75,0.9,0.04,'#7a6a5a',0.95,'q61'],
 ['Mr. Underwood’s bed','bed',0.25,0.18,0.2,0.4,0.08,'#dddddd',0.99,'q61'],
 ['Window over the street to the jail (his shotgun)','pane',0.58,-0.1,0.02,0.25,0.3,'#cfe7ff',1.15,'q65'],
 ['','box',0.42,-0.1,0.28,0.03,0.03,'#333',1.1]
]);
IN('maudie',[
 ['Upstairs floor (front half)','floor',-0.45,0,1.1,1.7,0.04,'#c8bca6',1.1,'need'],
 ['Miss Caroline’s upstairs front room','bed',-0.7,0.35,0.3,0.55,0.12,'#e6e0d2',1.14,'q17'],
 ['Parlor: her heavy oak rocking chair','chair',0.35,-0.45,0.28,0.28,0.32,'#7a5534',0,'q36'],
 ['Kitchen: where she bakes her cakes','table',0.5,0.4,0.45,0.35,0.25,'#8b6a48',0,'book'],
 ['','cyl',0.5,0.4,0.16,0.16,0.1,'#f2e3c8',0.27],
 ['Stairs','box',0.85,-0.05,0.25,0.4,0.5,'#8b6a48',0,'need']
]);
IN('dubose',[
 ['','wall',0,-0.3,2.1,0.05,1.5,'#ddd2c0'],['','wall',0,0.3,2.1,0.05,1.5,'#ddd2c0'],
 ['Dog-trot hall: open hall straight through, front to back','rug',0,0,2.1,0.55,0.01,'#a08a6a',0,'q45'],
 ['Her bedroom: Jem reads Ivanhoe to her here','bed',-0.45,-0.65,0.35,0.5,0.15,'#e6e0d2',0,'book'],
 ['Jem’s reading chair','chair',0.05,-0.65,0.2,0.2,0.22,'#6b4a33',0,'book'],
 ['Kitchen (Jessie, who looks after her)','box',0.5,0.65,0.4,0.25,0.3,'#3a3a3a',0,'book']
]);
IN('rachel',[
 ['','wall',0,0.2,2.1,0.05,1.5,'#e6decd'],
 ['Dill’s room by the side window','bed',0,0.55,0.5,0.25,0.12,'#e6e0d2',0,'q58']
]);
IN('highschool',[
 ['Stage: the pageant “Maycomb County: Ad Astra Per Aspera”','box',-1.6,-0.3,0.9,2.2,0.25,'#6b4a33',0,'book'],
 ['Scout’s ham costume','cyl',-1.5,-0.1,0.22,0.22,0.3,'#d98b7a',0.25,'book'],
 ['','wall',-1.6,0.87,0.9,0.05,2.1,'#c9b8a0'],
 ['Backstage: Scout falls asleep and misses her cue','rug',-1.6,1.2,0.9,0.6,0.01,'#8a7a62',0,'book'],
 ['Auditorium seats','rows',-0.6,0,0.12,2.4,0.15,'#7a5a3e',0,'book',{n:8,sx:0.35}]
]);
IN('grammarschool',[
 ['','wall',0,0,0.05,2.3,1.8,'#d8c8b0'],
 ['Miss Caroline’s first-grade classroom','rug',-1.05,0,2.0,2.2,0.01,'#a09078',0,'book'],
 ['Teacher’s desk','box',-1.8,0,0.25,0.5,0.25,'#6b4a33',0,'book'],
 ['Pupils’ desks','rows',-1.3,-0.7,0.18,0.18,0.18,'#8b6a48',0,'book',{n:4,sx:0.32,m:4,mz:0.45}]
]);
IN('ewellcabin',[
 ['One room; the windows are just holes in the walls','rug',0,0,0.85,0.75,0.01,'#6e5e48',0,'q70']
]);
IN('bank',[
 ['Atticus’s later office (desk)','box',0,0.25,0.4,0.25,0.22,'#6b4a33',0,'q60']
]);
S('office1',{in:'courthouse',x:13.85,z:4.8,y:0.5}); S('courtroom',{in:'courthouse',x:15.85,z:3.85,y:0.35});
S('church_int',{in:'firstpurchase',y:0.95}); S('maudie_room',{in:'maudie',x:17.9,z:27.0,y:1.3});
S('chtower',{lidOf:'courthouse'}); S('steeple',{lidOf:'firstpurchase'});
// ---------- Meridian highway side of town (moved west: Meridian is beyond the river) ----------
S('meridianhwy',{name:'Meridian highway (leaves town west, over the river)',pts:[[10,8.2],[9.6,8.95],[8.3,9.0],[0,9.0]],width:0.9});
e('bridge','Bridge: the Meridian highway crosses the river into Abbott County','box',0.6,9.0,1.5,1.0,0.12,'#6b5440');
S('dumproad',{pts:[[5.0,9.0],[5.0,15.6]]}); S('lane',{pts:[[5.0,15.6],[3.7,15.6]]});
S('eddyroad',{pts:[[4.0,9.0],[4.0,6.2]]}); S('eddy',{x:3.1,z:4.9,w:3.8,d:2.6}); S('eddylabel',{x:3.1,z:4.6});
S('dewdrop',{x:2.4,z:1.6}); S('cottonwagon',{x:6.0,z:9.0,rot:0});
S('linkstore',{x:7.2,z:7.9,w:1.4,d:1.0}); S('linkhouse',{x:7.0,z:10.3,w:1.4,d:1.0});
S('dump',{x:6.5,z:12.0,w:1.9,d:1.6}); S('spring',{x:7.2,z:11.45});
S('ewellyardflat',{x:6.4,z:14.1,w:1.8,d:2.0}); S('ewellcabin',{x:6.5,z:14.05});
S('ewellfence',{pts:[[5.5,13.1],[7.3,13.1],[7.3,15.1],[5.5,15.1],[5.5,13.1]]});
S('crazygate',{x:5.5,z:14.4,w:0.5,d:0.08}); S('modelt',{x:5.95,z:14.65}); S('dentistchair',{x:7.0,z:14.8}); S('icebox',{x:7.0,z:13.55}); S('junk',{x:5.95,z:13.55});
S('geraniums',{x:6.4,z:13.25,w:1.2,d:0.15});
S('woods',{x:9.4,z:13.7,w:4.0,d:5.2});
S('settlementflat',{x:2.6,z:15.0,w:2.4,d:3.2}); S('scabin0',{x:2.1,z:14.0,w:0.9,d:0.7}); S('scabin1',{x:3.2,z:15.0,w:0.9,d:0.7}); S('scabin2',{x:2.1,z:16.0,w:0.9,d:0.7});
S('route_mob',{pts:[[1.5,9.0],[8.3,9.0],[9.6,8.95],[10,8.2],[10,2.4]],name:'Four cars: in on the Meridian highway → into the square → past the bank → jail'});
S('route_tomfamily',{pts:[[8,9.0],[5.0,9.0],[5.0,15.6],[3.7,15.6],[3.2,15.1]]});
S('route_helenshort',{pts:[[3.2,15.0],[3.8,15.6],[5.0,15.6],[5.0,10.3],[6.2,10.3]]});
S('route_helenlong',{pts:[[2.0,14.2],[1.6,13.2],[1.6,9.5],[5.6,9.5],[6.3,9.9]]});

// ---------- why each piece is here (evidence) ----------
// pos = why it sits where it does; ev = backing for pieces no quote points at
const WHY = {
 finch:'West side of the street: the moon rises in the east behind Miss Maudie’s pecan trees (q26), so her side is east and the Finch side is west.',
 rachel:'Next door north of the Finches (q6) and the first of the two doors to Mrs. Dubose (q5); her yard meets the Finch driveway (q25).',
 dubose:'Two doors north of the Finches (q5, q21, q45), on the way up the street to town (q44).',
 houseA:'One of the two houses between the Finches and the Radley Place, which is three doors south (q5). Miss Maudie’s furniture goes to a yard across the street from her (q36).',
 houseB:'The other house between the Finches and the Radley Place, three doors south (q5).',
 radley:'Three doors south of the Finches (q5), jutting into the curve (q8), across the side street from the corner (q15).',
 maudie:'Across the street and one door down from the Finches (q17), on the east side (q26).',
 stephanie:'On Miss Maudie’s side; seen with Miss Maudie’s from the Radley porch (q91) and next to her (q38, men on the adjacent roofs). Directly across from the Finches is an inference.',
 houseE2:'Miss Maudie’s other neighbor: men stood on the adjacent roofs during the fire (q38).',
 avery:'Across the street from Mrs. Dubose (q27).',
 postoffice:'Where the street reaches the square: the kids run up the street to it (q18, q46), and it is eight houses past Mrs. Dubose’s (q60).',
 cecil:'At the far end of the street, next door to the post office (q21).',
 eight:'Eight houses between Mrs. Dubose’s and the post office corner (q60).',
 eightE:'Added at your request so both sides of the street have small houses. The book only counts the eight on the Finch side (q60).',
 lotsW:'Yards: front yards (q89), back yard with the treehouse (q7), yards across the street (q36).',
 lotsE:'Yards on Miss Maudie’s side (q24, q36).',
 deerspasture:'Directly behind the Finch house, between it and the schoolyard (q32, q33).',
 schoolyardW:'Adjoins the back of the Radley lot (q9); entered from the road in front of the Radley Place (q85).',
 bigoak:'The schoolyard’s one oak, near the Radley lot (q31, q86), a few yards from the road (q88).',
 grammarschool:'School grounds adjoin the back of the Radley lot (q9).',
 highschool:'Beyond the grammar school (q77); its lights are seen in the distance from the oak (q86).',
 sidestreet:'Runs in front of the Radley house from the corner (q15, q20).',
 lightpole:'On the corner just before the Radley Place (q8, q14, q92).',
 courthouse:'In the middle of the square (q2, q3).', chporch:'South side of the courthouse (q68).',
 hitchrail:'South side of the square (q60).', countytoilet:'South side of the square (q60).',
 tribune:'Northwest corner of the square (q61).',
 jail:'Wedged between Tyndal’s Hardware and the Tribune office (q61); the cars reach it after passing the bank (q63).',
 tyndals:'Next to the jail (q61); the kids hide in its door near the jail (q64).',
 jitney:'Across the street from the square, a dash away from Tyndal’s door (q64).',
 bank:'On the west side of the square: the cars pass it before reaching the jail (q63); seen on rounding the corner of the square (q60).',
 okcafe:'North side of the square (q48).',
 meridianhwy:'Leaves town to the west over the river: Meridian is where Dill’s train started for Maycomb Junction, which is across the river in Abbott County (q23, q56). Real Meridian, Miss. is northwest of this part of Alabama. The cars come into the square from it (q63).',
 bridge:'The highway has to cross the river to reach Abbott County and Meridian (q23, q56).',
 river:'West edge: Abbott County is across the river (q56) and Finch’s Landing, 20 mi west (q1), is a river landing in the book (ch. 1).',
 eddy:'At the end of a dirt road off the Meridian highway, about a mile from town (q75).',
 eddyroad:'Off the Meridian highway (q75).',
 dump:'Down a dirt road off the highway (q70, q76).',
 dumproad:'Runs from the highway past the dump and the Ewells’ (q70, q76).',
 ewellcabin:'Behind the town dump (q53, q70), on the dirt road (q76).',
 settlement:'About 500 yards past the Ewells’ down the lane (q40, q70).', lane:'Leads on past the Ewells’ to the cabins (q70, q76).',
 linkhouse:'Toward town from the settlement, so Helen’s public road runs past the Ewells’ (q78–q80).',
 linkstore:'Not far from his house (q80), on the highway near town.',
 woods:'Beside the Ewell place; Bob Ewell comes in from the woods to the fence (q71).',
 spring:'At one end of the dump (q72).',
 dewdrop:'On the river: a riverside gambling hall (q11).',
 cottonwagon:'Cotton wagons give rides along the Meridian highway (q75).',
 quarters:'Outside the southern town limits, across the old sawmill tracks (q50).',
 tracks:'Between the town and the Quarters (q50).',
 harryj:'Southern edge of town (q42).',
 calhouse:'An assumption: the quote only says Atticus drove her home (q34).',
 qcabin1:'Homes in the Quarters (q50).', qcabin2:'Homes in the Quarters (q50).',
 backst:'Cecil’s way round by the back street and town (q22). Which side of the main street it runs on is a layout choice.',
 maudie_pecans:'Behind Miss Maudie’s house, on the east side (q26).',
 sign_meridian:'Points west along the Meridian highway (see the highway note: q23, q56, q63).',
 sign_junction:'Maycomb Junction is in Abbott County (q23), across the river (q56), 14 miles out (q57): west.',
 sign_abbottsville:'Abbottsville is in Abbott County, across the river (q11, q56): west.',
 sign_landing:'Maycomb is twenty miles east of Finch’s Landing, so the Landing is west (q1).',
 sign_clarks:'Sixty miles away (q39). A ferry is a river crossing, so it stands by the river; the book does not give a direction.',
 sign_mobile:'Points south: Harry Johnson drives the Mobile bus and lives on the southern edge of town (q42), and real Mobile is south of this part of Alabama.',
 sign_hounds:'Ten miles out the road (q81). The book does not say which road, so it shares the south finger-post.',
 eddylabel:'Names Barker’s Eddy (q75).',
 jailchair:'From the book (ch. 15): Atticus sits by the jail door under the light on the extension cord (q62).',
 firstpurchase:'In the Quarters (q50).',
 mark500:'About 500 yards beyond the Radley Place (q41), squeezed to fit.',
 zone_business:'The business section up the street past Mrs. Dubose’s (q44).', zone_south:'The southern neighborhood (q44).',
 townlimits:'The southern town limits (q50).'
};
Object.entries(WHY).forEach(([id,t]) => { const x = EL.find(y=>y.id===id); if (x && t) x.pos = t; });

e('jailchair','Atticus’s chair + light by the jail door (from the book)','prop',9.8,2.25,0.18,0.18,0.28,'#6b4a33');
Object.entries(WHY).forEach(([id,t]) => { const x = EL.find(y=>y.id===id); if (x && t) x.pos = t; });

// ---------- east side: highway south to Mobile, the dump road, Ewells, settlement, Link Deas ----------
road('mobilehwy','Highway south toward Mobile (the dump road turns off it)',[[20.5,4.9],[24,4.9],[24,32.4],[20.6,34.7]],1.2,'#9b4a2c');
S('dumproad',{pts:[[24.6,24.3],[29.4,24.3]]}); S('lane',{pts:[[29.4,24.3],[29.4,32.9]]});
S('linkhouse',{x:25.5,z:23.4,w:1.2,d:0.9}); S('linkstore',{x:22.85,z:22.6,w:1.0,d:1.2});
S('dump',{x:27.15,z:23.05,w:1.5,d:1.7}); S('spring',{x:26.65,z:22.45});
S('ewellyardflat',{x:29.0,z:23.0,w:1.6,d:2.0}); S('ewellcabin',{x:29.0,z:22.9});
S('ewellfence',{pts:[[28.2,22.0],[29.8,22.0],[29.8,24.0],[28.2,24.0],[28.2,22.0]]});
S('crazygate',{x:28.7,z:24.0}); S('modelt',{x:28.45,z:23.65}); S('dentistchair',{x:29.6,z:23.7}); S('icebox',{x:29.6,z:22.25}); S('junk',{x:28.55,z:22.3});
S('geraniums',{x:29.0,z:22.12,w:1.2,d:0.15});
S('woods',{x:28.2,z:20.8,w:3.6,d:2.0});
S('settlementflat',{x:28.4,z:34.4,w:3.2,d:3.2,name:'Negro settlement beside the Quarters (Tom & Helen Robinson)'});
S('scabin0',{x:27.6,z:33.6}); S('scabin1',{x:29.1,z:34.4}); S('scabin2',{x:27.6,z:35.4});
S('harryj',{x:22.6,z:35.7});
e('cottonfield','Link Deas’s cotton field (where Tom Robinson works)','flat',27.45,12.7,5.1,13.4,0.06,'#c9c08a',{cotton:true});
S('route_tomfamily',{pts:[[24.0,16.0],[24.0,24.3],[29.4,24.3],[29.4,32.9],[28.6,33.5]]});
S('route_helenshort',{pts:[[28.2,33.6],[29.4,32.9],[29.4,24.6],[26.1,24.6],[25.5,23.95]]});
S('route_helenlong',{pts:[[26.9,34.4],[23.5,33.0],[24.0,32.4],[24.0,25.0],[24.9,24.6],[25.1,24.0]]});
path('route_tom','Tom Robinson’s daily walk to Link Deas’s field, past the Ewells’ (book, ch. 19)',[[28.4,33.6],[29.4,32.9],[29.4,24.6],[24.3,24.6],[24.3,18.0],[25.6,17.5]],'#5ad1ff');

// ---------- west side: the back street, a bigger Deer's Pasture ----------
S('backst',{name:'The back street (Cecil Jacobs’ way home, behind the Finch side)',pts:[[2.4,9.45],[2.4,31.2]]});
S('deerspasture',{x:5.5,z:20.0,w:5.0,d:20.0});
S('schoolfence',{pts:[[3.0,30],[8,30]]});
['sign_meridian','sign_junction','sign_abbottsville','sign_landing'].forEach(id=>S(id,{x:1.6,z:10.0}));
e('lotsNW','Yards behind the houses toward the post office (west side)','flat',11,13.2,6,7.2,0.03,'#93a868');
e('lotsNE','Yards behind the houses toward the post office (east side)','flat',19.1,13.2,6.3,7.2,0.03,'#93a868');
S('route_cecil',{pts:[[9.0,37.0],[7.0,35.6],[2.4,31.2],[2.4,9.3],[8.3,9.0],[9.6,8.95],[10.4,7.95],[15,7.9],[14.6,9.0],[14.1,10.15],[13.65,10.15]]});

const WHY2 = {
 backst:'Cecil gets home from school "by the back street an’ all the way around by town" (q22) to avoid the Radley Place and Mrs. Dubose (q21). So it runs behind the Finch side, past Deer’s Pasture, from the schoolyard up to the Meridian highway into town, then round by the square to the post office corner and his house.',
 route_cecil:'School → back street → into town → round by the square → post office corner → home, never passing the Radley Place or Mrs. Dubose’s (q21, q22).',
 deerspasture:'Directly behind the Finch house, between it and the schoolyard (q32, q33). How far north it runs is a layout choice.',
 mobilehwy:'The quotes put the dump road off "the highway" (q70, q76) without naming it; only Barker’s Eddy is off the Meridian highway (q75). This is the road south toward Mobile: Harry Johnson drives the Mobile bus and lives on the southern edge of town (q42).',
 dump:'Down a dirt road off the highway (q70, q76).',
 dumproad:'From the highway past the dump and the Ewells’ (q70, q76).',
 ewellcabin:'Behind the town dump (q53, q70), at the end of the dirt road (q76).',
 lane:'On past the Ewells’ about 500 yards to the cabins (q70).',
 settlement:'About 500 yards past the Ewells’ down the lane (q40, q70). Placed beside the Quarters: the book never says they are the same place, but Tom’s family belongs to First Purchase (the church takes up a collection for Helen, ch. 12). An interpretation.',
 linkhouse:'On the dirt road toward the highway, so Helen’s public road from the settlement passes the Ewells’ (q78–q80).',
 linkstore:'Not far from his house (q80), where the dirt road meets the highway.',
 woods:'Beside the Ewell place; Bob Ewell comes in from the woods to the fence (q71).',
 spring:'At one end of the dump (q72).',
 cottonfield:'From the book (ch. 19): Tom works for Link Deas and passes the Ewell place going to and from the field.',
 route_tom:'From the book (ch. 19): Tom passes the Ewell place every day on his way to and from Link Deas’s field.',
 harryj:'Southern edge of town (q42), by the highway south.',
 lotsNW:'Yards behind the houses on the way to the post office corner (q60).', lotsNE:'Yards behind the small houses you asked for on the east side.',
 sign_meridian:'Points west where the Meridian highway crosses the river (q23, q56, q63).'
};
Object.entries(WHY2).forEach(([id,t]) => S(id,{pos:t}));

// ---------- the Radley Place at the bend, facing up the whole street (q8, q91) ----------
S('mainst',{pts:[[15,8.4],[15,29.6],[15.9,30.6],[17.6,30.9],[19,31.8],[19.5,33.4],[19.5,40]]});
const RPV = [14.9,33.4], RT = 15;
S('radley',{x:14.9,z:33.4,turn:RT,pivot:RPV}); S('radley_porch',{x:14.9,z:32.25,turn:RT,pivot:RPV}); S('radley_steps',{x:14.9,z:31.85,turn:RT,pivot:RPV});
S('radley_window',{x:15.9,z:32.45,turn:RT,pivot:RPV}); S('cannas',{x:13.6,z:32.05,turn:RT,pivot:RPV});
S('radley_back',{x:14.9,z:34.55,turn:RT,pivot:RPV}); S('radley_sidewin',{x:13.35,z:33.5,turn:RT,pivot:RPV});
S('radleylot',{x:12.9,w:9.8});
S('radley_picket',{pts:[[8,31.42],[14.6,31.42],[15.8,31.42],[17.8,31.42]]}); S('radley_gate',{x:15.2,z:31.42});
S('radley_backfence',{pts:[[8,35.35],[17.8,35.35]]});
S('radley_garden',{x:11.9,z:34.85,w:2.4}); S('radley_outhouse',{x:17.1,z:34.7});
S('radoak1',{x:11.4,z:33.4}); S('radoak2',{x:17.3,z:33.2});
S('route_tim',{pts:[[18.9,37.0],[18.9,34.0],[18.3,32.4],[17.2,31.7],[15.6,31.4],[14.8,30.6]]});
S('route_south',{pts:[[19.5,40],[19.5,33.4],[19,31.8],[17.6,30.9],[15.4,30.4],[15.4,24.3],[15.4,9]]});
S('route_cal',{pts:[[13.3,22.75],[14.6,22.9],[14.6,29.6],[15.9,30.4],[17.6,30.6],[19.2,31.6],[19.8,33.4],[19.2,38.6],[20.6,39.1]]});
S('route_escort',{pts:[[13.4,24.3],[14.1,24.9],[14.1,29.8],[15.2,30.9],[15.2,31.5],[15.3,31.9]]});
S('viewline',{name:'View up the street to the post office corner (from the long shuttered window)',pts:[[16.1,32.6],[15.4,29.5],[15.1,10],[13.6,9.4]]});
path('view_maudie','View from the Radley porch: Miss Maudie’s',[[15.2,32.1],[17.4,26.9]],'#ffd400');
path('view_stephanie','View from the Radley porch: Miss Stephanie’s',[[15.2,32.1],[17.5,24.0]],'#ffd400');
path('view_finch','View from the Radley porch: the Finch porch swing',[[15.2,32.1],[13.3,23.7]],'#ffd400');
path('view_rachel','View from the Radley porch: Miss Rachel’s',[[15.2,32.1],[12.6,20.9]],'#ffd400');
path('view_dubose','View from the Radley porch: Mrs. Dubose’s',[[15.2,32.1],[12.6,18.2]],'#ffd400');
group('radleyviews','Everything Scout sees from the Radley porch',['viewline','view_maudie','view_stephanie','view_finch','view_rachel','view_dubose']);
const WHY3 = {
 radley:'Three doors south of the Finches (q5). It juts into the sharp curve at the end of the street, so walking south you face its porch (q8). It is turned 15° to face up the street: from its porch Scout sees the street lights to town, Miss Maudie’s, Miss Stephanie’s, the Finch porch swing, Miss Rachel’s and Mrs. Dubose’s, and from the shuttered window the post office corner (q91).',
 radley_porch:'Faces up the street (q8, q91).',
 radleyviews:'The view from the Radley porch (q91).',
 mainst:'Runs straight to the Radley Place, then bends sharply around it (q8).',
 radley_gate:'Straight across the side street from the corner light-pole (q15, q92).'
};
Object.entries(WHY3).forEach(([id,t]) => S(id,{pos:t}));

// ---------- road types: highway, residential street, dirt road ----------
['sqN','sqS','sqW','sqE','mainst'].forEach(id=>S(id,{rtype:'street'}));
['sidestreet','backst'].forEach(id=>S(id,{rtype:'side'}));
['meridianhwy','mobilehwy'].forEach(id=>S(id,{rtype:'highway',width:1.1}));
['dumproad','lane','eddyroad'].forEach(id=>S(id,{rtype:'dirt',width:0.5}));
S('tracks',{rtype:'rail'});
window.MAYCOMB_ROADTYPES = [
 {t:'highway',name:'Highway',look:'Gray gravel with pale shoulders',width:'1.1 in',ids:['meridianhwy','mobilehwy'],ev:'Roads out of town to other places: the Meridian highway the cars come in on (q63), where you catch a ride on a cotton wagon or from a passing motorist (q75); "the highway" the dump road turns off (q70, q76).'},
 {t:'street',name:'Main street',look:'Wide red clay, sidewalks along the neighborhood',width:'1.5 in (1 in round the square)',ids:['mainst','sqN','sqS','sqW','sqE'],ev:'The main residential street the Finches live on (q4) and the streets round the square; Maycomb’s streets turn to "red slop" in the rain, with grass on the sidewalks (q2).'},
 {t:'side',name:'Side and back streets',look:'Narrow, paler clay, no sidewalks',width:'1 in (side), 0.8 in (back)',ids:['sidestreet','backst'],ev:'The side street in front of the Radley house (q15, q20) and the back street Cecil takes (q22): smaller streets off the main one.'},
 {t:'dirt',name:'Dirt road (off-road)',look:'Narrow tan dirt with wheel ruts',width:'0.5 in',ids:['dumproad','lane','eddyroad'],ev:'"A dirt road ran from the highway past the dump" (q70), the "narrow lane" to the cabins (q76), and the dirt road to Barker’s Eddy (q75).'}
];

// ---------- tighter Radley lot, angled Radley house and high school, oak by the Radley lot ----------
S('sidestreet',{pts:[[9.0,30.5],[14.3,30.5]],width:1.0,lp:[11.0,30.5]});
S('mainst',{pts:[[15,8.4],[15,29.6],[15.7,30.2],[17.4,30.35],[18.9,31.2],[19.5,33.0],[19.5,40]]});
const RPV2 = [14.5,33.0], RT2 = 25;
[['radley',14.5,33.0],['radley_porch',14.5,31.85],['radley_steps',14.5,31.45],['radley_window',15.5,32.05],['cannas',13.5,31.75],['radley_back',14.5,34.15],['radley_sidewin',12.95,33.1]].forEach(([id,x,z])=>S(id,{x,z,turn:RT2,pivot:RPV2}));
S('radleylot',{x:14.7,z:33.625,w:5.4,d:5.05});
S('radley_picket',{pts:[[12.0,31.1],[14.7,31.1],[15.7,31.1],[17.4,31.1]]}); S('radley_gate',{x:15.2,z:31.1});
S('radley_backfence',{pts:[[12.0,36.15],[17.4,36.15]]});
S('radley_garden',{x:15.0,z:35.65,w:2.4,d:0.7}); S('radley_outhouse',{x:17.0,z:35.75});
S('radoak1',{x:16.6,z:34.6}); S('radoak2',{x:17.0,z:33.3});
S('chickenyard',{x:12.85,z:35.3,w:1.5,d:1.4}); S('pecan1',{x:12.45,z:35.0}); S('pecan2',{x:13.1,z:35.8});
S('liveoak1',{x:12.25,z:31.6}); S('liveoak2',{x:12.9,z:31.6}); S('knothole',{x:12.9,z:31.3}); S('roots',{x:12.6,z:30.75});
S('pants',{x:13.9,z:36.15});
S('schoolyardW',{x:6.7,z:35,w:10.6,d:10}); S('schoolyardS',{x:14.4,z:38.1,w:4.8,d:3.8});
S('bigoak',{x:10.0,z:33.6,lp:[10.0,35.3]}); S('sand',{x:10.0,z:33.6,lp:[7.9,33.4]});
S('attackspot',{x:9.2,z:31.9});
S('highschool',{x:5.0,z:36.9,turn:25,pivot:[5.0,36.9]});
S('route_pageant',{pts:[[13.9,24.3],[14.1,25],[14.1,29.6],[13,30.5],[9.6,30.6],[8.6,31.2],[8.6,33.0],[7.0,34.6],[5.8,35.3]],lp:[7.6,32.2]});
S('route_return',{pts:[[5.6,35.6],[7.0,35.0],[8.6,34.4],[9.4,33.1],[9.3,32.3],[9.2,31.95],[9.5,31.1]],lp:[8.0,35.8]});
S('route_boo',{pts:[[9.2,31.9],[9.8,30.8],[13.4,30.5],[14.1,29.6],[14.1,25.4],[13.6,24.8]]});
S('route_escape',{pts:[[13.9,36.3],[11.4,35.0],[9.0,32.6],[6.0,31],[5.4,29.4],[8,24.3],[10.05,24.3]]});
S('route_jem',{pts:[[10.05,24.3],[7.6,24.6],[5.8,28],[5.8,31.5],[9.5,35.6],[13.9,36.3]]});
S('route_tim',{pts:[[18.9,37.0],[18.9,33.6],[18.4,31.7],[17.2,30.9],[15.8,30.8],[14.8,30.5]]});
S('route_south',{pts:[[19.5,40],[19.5,33.0],[18.9,31.2],[17.4,30.35],[15.4,30.0],[15.4,24.3],[15.4,9]]});
S('route_cal',{pts:[[13.3,22.75],[14.6,22.9],[14.6,29.6],[15.7,30.1],[17.4,30.2],[19.2,31.0],[19.8,33.0],[19.2,38.6],[20.6,39.1]]});
S('route_escort',{pts:[[13.4,24.3],[14.1,24.9],[14.1,29.8],[15.2,30.6],[15.2,31.1],[15.16,31.6]]});
S('viewline',{pts:[[15.8,32.5],[15.4,29.5],[15.1,10],[13.6,9.4]]});
['view_maudie','view_stephanie','view_finch','view_rachel','view_dubose'].forEach(id=>{ const x=EL.find(y=>y.id===id); x.pts[0]=[15.1,31.75]; });
S('radley',{pos:'Three doors south of the Finches (q5). It juts into the sharp curve at the end of the street, so walking south you face its porch (q8). It is turned 25° to face up the street: from its porch Scout sees the street lights to town, Miss Maudie’s, Miss Stephanie’s, the Finch porch swing, Miss Rachel’s and Mrs. Dubose’s, and from the shuttered window the post office corner (q91).'});
S('highschool',{pos:'Beyond the grammar school (q77); its auditorium lights are seen in the distance from the oak (q86). Turned 25° to face across the schoolyard toward the oak and the Radley lot.'});
S('bigoak',{pos:'The schoolyard’s one oak, right by the Radley lot (q31, q86), a few yards from the road (q88).'});

// ---------- Link Deas by his cotton field, highway south re-routed ----------
S('mobilehwy',{pts:[[20.5,4.9],[24,4.9],[24,26.4],[21.6,28.6],[19.5,33.0]]});
S('cottonfield',{x:28.2,z:12.3,w:3.6,d:12.6});
S('linkhouse',{x:25.5,z:12.3,w:1.2,d:0.9}); S('linkstore',{x:22.85,z:12.3,w:1.0,d:1.2});
S('harryj',{x:22.4,z:34.6});
S('route_helenshort',{pts:[[28.2,33.6],[29.4,32.9],[29.4,24.6],[24.3,24.6],[24.3,12.8],[24.9,12.4]]});
S('route_helenlong',{pts:[[27.0,35.6],[24.0,36.0],[20.4,35.6],[19.6,33.4],[21.6,28.6],[23.6,26.4],[23.6,12.8],[24.9,12.4]]});
S('route_tom',{pts:[[28.4,33.6],[29.4,32.9],[29.4,24.6],[24.3,24.6],[24.3,19.0],[26.8,18.3]]});
S('route_tomfamily',{pts:[[24.0,20.0],[24.0,24.3],[29.4,24.3],[29.4,32.9],[28.6,33.5]]});
S('linkhouse',{pos:'Beside his cotton field on the highway, on the town side of the Ewells’. The quotes say Helen’s public road to his house passes the Ewells’ (q78–q80) and his store is not far from it (q80); in the book Tom passes the Ewell place to reach Link’s field (ch. 19). Nothing puts the house right next to the Ewells, so it stands by his field, about 12 in. (roughly a third of a mile) up the road.'});
S('linkstore',{pos:'Not far from his house (q80), across the highway.'});
S('cottonfield',{pos:'From the book (ch. 19): Tom works for Link Deas and passes the Ewell place going to and from the field, so the field lies past the Ewells’ on the way toward town, by Link’s house.'});
S('route_helenlong',{pos:'Avoiding the public road past the Ewells’ means going round by the Quarters road and the highway, nearly a mile out of her way (q78).'});
S('mobilehwy',{pos:'The quotes put the dump road off "the highway" (q70, q76) without naming it; only Barker’s Eddy is off the Meridian highway (q75). This road runs from the square past Link Deas’s and the dump road and joins the road south toward Mobile, where Harry Johnson, the Mobile bus driver, lives on the southern edge of town (q42).'});

window.MAYCOMB_EL = EL;

// ---------- the 92 quotes ----------
// [n, student, page, opening words, short tag, details to show, element ids]
const Q = [
[1,'Nihaar','5','Maycomb, some twenty miles east','Finch’s Landing, county seat, Atticus’s first office',['Signpost: Finch’s Landing 20 mi west','Courthouse = county seat','Inside the courthouse: hat rack, spittoon, checkerboard, unused Code of Alabama'],['sign_landing','courthouse','office1']],
[2,'Nihaar','5–6','Maycomb was an old town','Tired old town in the heat',['Red-clay streets ("red slop")','Grass on the sidewalks','Sagging courthouse','Black dog in the heat','Bony mules + Hoover carts under the live oaks'],['roads','sidewalks','courthouse','blackdog','mules','oaks_sq']],
[3,'Nihaar','6','People moved slowly then.','The square, its stores, the county line',['Courthouse square people amble across','Stores around the square','Board border = Maycomb County boundary'],['sqlawn','storering','countyline']],
[4,'Nihaar','6','We lived on the main','Finch house on the main street',['Finch house on the main residential street'],['finch','mainst']],
[5,'Nihaar','7','[O]ur summertime boundaries (within calling','The kids’ summer boundaries',['Mrs. Dubose two doors north','Radley Place three doors south','Dashed boundary line'],['boundary','dubose','rachel','houseA','houseB','radley']],
[6,'Nihaar','7','[She] heard something next door','Miss Rachel’s collard patch',['Collard patch next door','Wire fence between the yards'],['collards','wirefence']],
[7,'Nihaar','8','Routine contentment was: improving','The treehouse',['Treehouse resting between two giant chinaberry trees in the back yard'],['treehouse','chinaberry']],
[8,'Nihaar','9','The Radley Place fascinated Dill.','The Radley Place up close',['Light-pole on the corner','House juts into a sharp curve','Low house, once white, now slate-gray; deep porch; green shutters','Rain-rotted shingles; oaks block the sun','Broken picket fence; "swept" yard with johnson grass and rabbit-tobacco','Radley gate'],['lightpole','mainst','radley','radley_porch','radley_oaks','radley_picket','radleylot','radley_gate']],
[9,'Nihaar','9','[H]e would cut across','Schoolyard behind the Radley lot',['Sidewalk opposite the Radley Place','School grounds touch the back of the Radley lot','Pecan trees in the Radley chickenyard'],['sidewalkE','schoolyard','grammarschool','chickenpecans']],
[10,'Nihaar','10','The shutters and doors of','Shut tight on Sundays',['Shutters and doors closed','Front steps','No screen doors'],['radley','radley_steps']],
[11,'Nihaar','10','[T]hey hung around the barbershop','Where young Boo\u2019s gang went',['Barbershop on the square','Bus to Abbottsville / picture show','Dew-Drop Inn & Fishing Camp on the river'],['barbershop','sign_abbottsville','dewdrop']],
[12,'Nihaar','11','[T]he boys backed around the','The flivver and Mr. Conner',['Borrowed flivver backing round the square','Courthouse outhouse where Mr. Conner was locked in'],['flivver','countytoilet']],
[13,'Nihaar','12','My memory came alive to','Mrs. Radley’s cannas',['Front door, edge of porch','Cannas being watered'],['radley_porch','cannas']],
[14,'Nihaar','14','This was enough to make','Jem at the light-pole',['Corner light-pole','Gate on its homemade hinge'],['lightpole','radley_gate']],
[15,'Nihaar','16','We left the corner, crossed','Crossing the side street',['Side street running in front of the Radley house','Stop at the gate'],['sidestreet','radley_gate']],
[16,'Nihaar','17','Hours of winter had found','Spying from the treehouse',['Treehouse looks over the schoolyard','Telescope sightline'],['treehouse','telescope','schoolyard']],
[17,'Nihaar','18','[Miss Caroline] boarded across the','Miss Maudie’s, across and one door down',['Miss Maudie’s house across the street, one door down','Her upstairs front room'],['maudie','maudie_room']],
[18,'Nihaar','31','[W]hen Jem and I raced','Racing to meet Atticus',['Run up the sidewalk','Atticus rounds the post office corner'],['route_kidsrun','postoffice']],
[19,'Nihaar','33','Atticus stood up and walked','The wisteria',['Finch front porch','Wisteria vine at the end of the porch'],['finch_porch','wisteria']],
[20,'Nihaar','37','Two live oaks stood at','The knot-hole tree',['Two live oaks on the Radley lot edge','Roots make the side-road bumpy','Knot-hole with tinfoil'],['liveoaks2','knothole','sidestreet']],
[21,'Nihaar','39','Cecil Jacobs, who lived at','Cecil Jacobs’ mile',['Cecil’s house next to the post office','His 1-mile detour around the Radley Place and Mrs. Dubose','Mrs. Dubose two doors up'],['cecil','postoffice','route_cecil','dubose']],
[22,'Nihaar','39','Cecil goes by the back','The back street',['Back street all the way around by town'],['backst','route_cecil']],
[23,'Nihaar','40','[H]e had ridden the train','Dill’s train ride',['Meridian → Maycomb Junction (in Abbott County)'],['sign_junction']],
[24,'Nihaar','47','Jem and I had always','Miss Maudie’s yard',['Her yard','Her azaleas'],['maudie','azaleas']],
[25,'Nihaar','56','Jem asked him if we','Miss Rachel’s fishpool',['Fishpool','Low wall between Miss Rachel’s yard and the Finch driveway'],['fishpool','lowwall','driveway']],
[26,'Nihaar','56','He pointed to the east.','Moonrise',['Moon rising in the east behind Miss Maudie’s pecan trees'],['maudie_pecans']],
[27,'Nihaar','57','Mr. Avery boarded across the','Mr. Avery’s porch',['Boarding house across from Mrs. Dubose','Porch where he sits and sneezes'],['avery','avery_porch']],
[28,'Nihaar','58','We thought it was better','Under the back fence',['High wire fence at the rear of the Radley lot','Large garden','Narrow wooden outhouse'],['radley_backfence','radley_garden','radley_outhouse']],
[29,'Nihaar','58–59','The back of the Radley','The Radley back porch',['Ramshackle porch the width of the house','Two doors, two dark windows','Two-by-four post','Franklin stove + hat-rack mirror'],['radley_back']],
[30,'Nihaar','59','We crept to the side','The side window',['Window with the hanging shutter (sill taller than Jem)'],['radley_sidewin']],
[31,'Nihaar','60','Jem held the bottom wire','Jem caught in the fence',['Bottom wire of the back fence','Schoolyard’s solitary oak','Where Jem’s pants were left'],['radley_backfence','bigoak','pants']],
[32,'Nihaar','60','We ran across the schoolyard','The escape home',['Across the schoolyard','Under the fence into Deer’s Pasture','Over the Finch back fence to the back steps'],['route_escape','schoolfence','deerspasture','backfence','backsteps']],
[33,'Nihaar','64','He went the back way','Jem goes back',['Through Deer’s Pasture, across the schoolyard, around to the fence','Back fence squeaks'],['route_jem','deerspasture','backfence']],
[34,'David','77','Calpurnia glanced up at the','Atticus drives Calpurnia home',['Atticus’s car','Drive to Calpurnia’s house'],['familycar','route_cal','calhouse']],
[35,'David','78','When the men attached its','The hydrant',['Hydrant; the hose bursts'],['hydrant']],
[36,'David','78','The men of Maycomb, in','Saving Miss Maudie’s furniture',['Furniture carried to a yard across the street','Her oak rocking chair'],['furniture','maudie']],
[37,'David','79','I looked up to see','Mr. Avery slides down the pillar',['Upstairs porch','Pillar he slides down'],['maudie_porch']],
[38,'David','80','Miss Maudie’s tin roof quelled','The house collapses',['Tin roof','Men on the neighboring roofs with blankets'],['maudie','roofmen','houseE2']],
[39,'David','80','They pushed the Maycomb fire','Three fire trucks',['Maycomb truck pushed back to town','Abbottsville truck','Clark’s Ferry truck (60 mi away)'],['firetrucks','sign_clarks']],
[40,'David','86','He lives in that little','Tom Robinson’s home',['Settlement beyond the town dump'],['settlement','dump']],
[41,'David','105','We had gone about five','500 yards past the Radley Place',['Marker about 500 yards beyond the Radley Place (squeezed to fit the board)'],['mark500']],
[42,'David','105','Tim Johnson was the property','Harry Johnson’s house',['Mobile bus driver','Southern edge of town'],['harryj','sign_mobile']],
[43,'David','108','Tim Johnson came into sight','The mad dog’s path',['Inner rim of the curve, alongside the Radley house'],['route_tim']],
[44,'David','114','When we were small, Jem','Southern neighborhood vs. business section',['Southern neighborhood','Up the street past Mrs. Dubose’s to the business section'],['zone_south','zone_business','route_upstreet','dubose']],
[45,'David','114','Mrs. Dubose lived alone except','Mrs. Dubose’s house',['Two doors up from the Finches','Steep front steps','Dog-trot hall'],['dubose','dubose_steps']],
[46,'David','115','Jem, having survived Boo Radley','Running to the post office corner',['Miss Rachel’s front steps (where they used to wait)','Run to the post office corner'],['rachel_steps','route_kidsrun','postoffice']],
[47,'David','116','I had long had my','The baton',['V. J. Elmore’s store'],['elmores']],
[48,'David','117','I was terrified. The O.K.','O.K. Café',['North side of the square'],['okcafe']],
[49,'David','118','He did not begin to','The camellias',['Mrs. Dubose’s camellia bushes'],['camellias']],
[50,'Nitish','134','First Purchase African M.E. Church','First Purchase Church',['In the Quarters, outside the southern town limits','Across the old sawmill tracks','Paint-peeled frame building','Steeple and bell'],['firstpurchase','steeple','quarters','tracks','townlimits']],
[51,'Nitish','134–135','The churchyard was brick-hard clay','Churchyard and cemetery',['Brick-hard clay churchyard','Crumbling tombstones; colored glass & Coca-Cola bottles','Lightning rods; candle stumps on infant graves'],['churchyard','cemetery','graves']],
[52,'Nitish','136','First Purchase was unceiled and','Inside First Purchase',['Kerosene lamps on brass brackets','Pine benches','Rough oak pulpit','“God Is Love” banner + Hunt print'],['church_int']],
[53,'Nitish','147','The tribe of which Burris','The Ewells’ plot',['Same plot behind the dump for three generations'],['ewellcabin','dump']],
[54,'Nitish','148','Maycomb grew and sprawled out','Sinkfield’s Tavern',['The hub the town grew out from'],['sinkfields']],
[55,'Nitish','153','We would see only a','The drugstore window',['Maycomb Drugstore window','Countrywomen in a Hoover cart'],['drugstore','mules']],
[56,'Nitish','159','His infallible sense of direction','Abbott County across the river',['River = county line','Abbott County on the far side'],['river','sign_junction']],
[57,'Nitish','159','[G]ot off at Maycomb Junction.','Dill’s walk',['Maycomb Junction 14 mi; he walked 10–11 of them'],['sign_junction']],
[58,'Nitish','169','We leaped over the driveway','Dill’s window',['Driveway wall','Through Miss Rachel’s side yard to Dill’s window'],['lowwall','dillswindow']],
[59,'Nitish','169','In Maycomb he walked to','Atticus’s walk to work',['Office and back 4 times a day ≈ 2 miles'],['route_atticus']],
[60,'Nitish','169–170','We went by Mrs. Dubose’s','Night walk to town',['Mrs. Dubose’s empty house; camellias in weeds','Eight more houses to the post office corner','Monkey-puzzle bushes; iron hitching rail; county toilet','Larger square of stores','Atticus’s office in the Maycomb Bank building; car parked in front'],['dubose','camellias','eight','postoffice','monkeypuzzle','hitchrail','countytoilet','storering','bank','atticuscar']],
[61,'Nitish','170–171','Mr. Underwood not only ran','The Tribune and the jail',['Tribune office on the NW corner; Underwood lives above','Jail wedged between Tyndal’s Hardware and the Tribune','Red brick, thick steel bars, church-like windows'],['tribune','jail','tyndals']],
[62,'Nitish','171','A long extension cord ran','Atticus’s light at the jail',['Extension cord from a 2nd-floor window down the side of the jail'],['jailcord']],
[63,'Nitish','171','We were taking a short','The four cars',['Cars from the Meridian highway','Around the square, past the bank, stop at the jail'],['route_mob','mobcars','meridianhwy','sign_meridian','bank']],
[64,'Nitish','171','We streaked across the square','Hiding in doorways',['Jitney Jungle door','Tyndal’s Hardware door'],['route_kidsjail','jitney','tyndals']],
[65,'Nitish','175','Mr. Underwood and a double-barreled','Underwood’s shotgun',['Window above the Tribune office'],['underwood','tribune']],
[66,'Nitish','180','People from the south end','Trial-day traffic',['Folks from the south end pass the Finch house'],['route_south','finch']],
[67,'Nitish','182','There was no room at','Trial day on the square',['Hitching rail full','Mules and wagons under every tree','Picnic parties'],['hitchrail','mules','picnic']],
[68,'Nitish','184–185','The Maycomb County courthouse was','The courthouse’s two faces',['Heavy south-porch pillars left from the 1856 fire','Early Victorian from the north','Greek-revival columns + clock tower with a rusty clock'],['courthouse','chporch','chtower']],
[69,'Nitish','187','The jury sat to the','The courtroom',['Jury on the left, under the long windows'],['courtroom']],
[70,'Jayden','193–195','Maycomb’s Ewells lived behind the','The Ewell place',['Cabin behind the dump: planks + corrugated iron, flattened-tin-can roof, 4 limestone lumps, open windows','Fence of limbs, broomsticks, tool heads, barbed wire','Yard: Model-T on blocks, dentist’s chair, icebox, shoes, radios, frames, jars, chickens','Six slop jars of red geraniums','Dirt road from the highway past the dump to the settlement 500 yds on'],['ewellcabin','ewellfence','ewellyard','geraniums','dumproad','lane','settlement','dump']],
[71,'Jayden','196','‘I was comin’ in from','Coming in from the woods',['Woods with kindling','The fence'],['woods','ewellfence']],
[72,'Jayden','208','[T]he family hauled its water','The spring',['Spring at one end of the dump; cleared area round it'],['spring','dump']],
[73,'Jayden','236','[T]hey’d overrun the drugstore, the','Supper-time crowds',['Drugstore','O.K. Café','Hotel'],['drugstore','okcafe','hotel']],
[74,'Jayden','242','‘It ain’t right,’ he muttered','Atticus under the street light',['Corner of the square','Street light'],['sqlight']],
[75,'Nathan','273','Barker’s Eddy is at the','Barker’s Eddy',['Dirt road off the Meridian highway, ~1 mile from town','Creek','Rides on cotton wagons'],['eddy','eddyroad','meridianhwy','cottonwagon']],
[76,'Nathan','274','They turned off the highway','Drive to Helen Robinson’s',['Off the highway, by the dump, past the Ewells’, down the lane'],['route_tomfamily','dumproad','lane','settlement']],
[77,'Nathan','277','School started, and so did','Back to school',['Daily trips past the Radley Place','High school beyond the grammar school'],['radley','grammarschool','highschool']],
[78,'Nathan','285','[Helen] had to walk nearly','Helen’s long way',['Nearly a mile out of her way to avoid the Ewells'],['route_helenlong']],
[79,'Nathan','285–286','Mr. Link closed his store...and','Link Deas walks Helen home',['Link’s store','The short way past the Ewells’','The crazy gate'],['linkstore','route_helenshort','crazygate']],
[80,'Nathan','286','Helen went to work next','Helen on the public road',['Public road to Link Deas’s house','His store not far from his house'],['route_helenshort','linkhouse','linkstore']],
[81,'Nathan','289','Nothing less than the bloodhounds','The county hounds',['Mr. Tate goes 10 miles out the road'],['sign_hounds']],
[82,'Nathan','292','The street light on the','Shadows on the Radley house',['Corner street light','Radley house'],['lightpole','radley']],
[83,'Nathan','292','‘You know Atticus wouldn’t let','Around the corner and across the yard',['Route to the schoolhouse'],['route_pageant','highschool']],
[84,'Nathan','293','We turned the corner and','The root',['Root growing in the road'],['roots']],
[85,'Nathan','293','We were in front of','Into the schoolyard',['In front of the Radley Place','Off the road into the schoolyard'],['route_pageant','schoolyard']],
[86,'Nathan','293','The tree was a single','The ancient oak',['Single ancient oak near the Radley lot','High school auditorium lights in the distance'],['bigoak','highschool','route_pageant']],
[87,'Nathan','300','I felt the sand go','The sand by the oak',['Cold sand underfoot on the way back means they are near the big oak'],['sand','bigoak','route_return']],
[88,'Nathan','300','Think we’re almost to the','Almost to the road',['Almost to the big oak on the way back','A few yards past it is the road','From the road they can see the street light','Attack spot between the oak and the road'],['bigoak','route_return','attackspot','sidestreet','lightpole']],
[89,'Nathan','302','By the time I reached','The man in the front yard',['Man carrying Jem across the Finch front yard'],['route_boo','finchyard']],
[90,'Nathan','319–320','[I]f Miss Stephanie Crawford was','Walking Boo home',['Miss Stephanie’s upstairs window','Down the sidewalk'],['stephanie_window','route_escort','sidewalkW']],
[91,'Nathan','320','I turned to go home.','The view from the Radley porch',['Street lights to town','Miss Maudie’s, Miss Stephanie’s, the Finch porch swing, Miss Rachel’s, Mrs. Dubose’s','Brown door; long shuttered window','Post office corner in sight'],['radley_porch','radley_window','radleyviews','streetlights','maudie','stephanie','porchswing','rachel','dubose','postoffice']],
[92,'Nathan','320','We came to the street','Boo’s front gate',['Street light on the corner','Radley front gate','Steps up to the porch'],['lightpole','radley_gate','radley_steps']]
];
window.MAYCOMB_STORY = [
 ['way there','Leave the Finch house for the pageant',['finch','finchyard','route_pageant'],[83]],
 ['way there','Down the sidewalk to the corner street light',['lightpole','route_pageant'],[82]],
 ['way there','Turn the corner — Scout trips on the oak root in the road',['roots','liveoaks2','sidestreet'],[84]],
 ['way there','In front of the Radley Place, turn off the road into the schoolyard',['radley','schoolyardW','route_pageant'],[85]],
 ['way there','Pass the big oak: single, ancient, near the Radley lot',['bigoak'],[86]],
 ['way there','The high school auditorium, lights blazing',['highschool'],[83,86]],
 ['way back','Leave the auditorium into the dark schoolyard',['highschool','schoolyardW','route_return'],[]],
 ['way back','Cold sand underfoot: they are near the big oak',['sand','bigoak','route_return'],[87]],
 ['way back','Almost to the tree; a few yards on is the road and the street light',['bigoak','sidestreet','lightpole','route_return'],[88]],
 ['way back','The attack, between the oak and the road',['attackspot','bigoak'],[88]],
 ['way back','A man carries Jem home across the Finch front yard',['route_boo','finchyard','finch'],[89]]
].map(r=>({part:r[0],t:r[1],a:r[2],q:r[3]}));
window.MAYCOMB_Q = Q.map(r=>({n:r[0],s:r[1],p:r[2],open:r[3],tag:r[4],det:r[5],a:r[6]}));
})();
