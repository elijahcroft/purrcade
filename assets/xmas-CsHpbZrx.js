import{t as e}from"./catalog-CO8qnGoq.js";var t=.5,n={x:-5.5,i0:1,i1:4,j1:2},r={x:-4,z:-4.56,i0:5,i1:6,j0:0,j1:1,free:3},i={x:.25,w:3.9,y:1.02,h:1.92},a={x:6,z:-4.38,w:1.6,d:1.2,i0:24,i1:27,j0:0,j1:3,solid:1},o=1.92,s=Math.PI,c=[`curl`,`sleep`,`curl`,`loaf`],l=[`loaf`,`curl`,`sit`,`groom`,`yawn`],u=[`sit`,`loaf`,`groom`],d=[[`cats`,`Cats`],[`seats`,`Seats`],[`tables`,`Tables`],[`things`,`Things`],[`lamps`,`Lamps`],[`walls`,`Walls`],[`floors`,`Floors`]],f=[{id:`box`,kind:`cats`,name:`Cardboard Box`,cost:25,lv:1,pts:1,w:2,d:2,h:.42,desc:`One cat fits. Two cats also fit.`,cats:[{x:-.19,z:0,rim:.33,front:.3,ry:0,p:[`inbox`],t:[14,32],fav:3},{x:.19,z:0,rim:.33,front:.3,ry:0,p:[`inbox`],t:[12,26],fav:2}]},{id:`nest`,kind:`cats`,name:`Knitted Cat Bed`,cost:30,lv:1,pts:1,w:2,d:2,h:.28,desc:`Round, soft and always taken.`,cats:[{x:0,z:0,y:.13,ry:.3,p:c,t:[22,50],fav:2}]},{id:`bowl`,kind:`cats`,name:`Food Bowl`,cost:30,lv:1,pts:1,w:1,d:1,h:.14,use:`bowl`,desc:`Fill it and see who comes running.`},{id:`bag`,kind:`cats`,name:`Big Paper Bag`,cost:35,lv:1,pts:1,w:2,d:2,h:.6,desc:`It came with something in it. Nobody remembers what.`,cats:[{x:0,z:.06,y:.025,ry:0,p:[`hide`,`loaf`],t:[12,28],fav:2}]},{id:`post`,kind:`cats`,name:`Scratching Post`,cost:40,lv:1,pts:1,w:1,d:2,h:.98,desc:`Better this than the sofa.`,cats:[{x:0,z:.02,y:.055,ry:s,p:[`scratch`],t:[5,9],fav:2}]},{id:`milk`,kind:`cats`,name:`Milk Saucer`,cost:45,lv:2,pts:1,w:1,d:1,h:.1,desc:`Fresh milk, all day.`,cats:[{x:0,z:.46,y:0,ry:s,p:[`drink`],t:[6,11],out:1,fav:1.4},{x:.46,z:0,y:0,ry:-s/2,p:[`drink`],t:[6,11],out:1}]},{id:`mouse`,kind:`cats`,name:`Toy Mouse`,cost:60,lv:2,pts:1,w:1,d:1,h:.2,use:`mouse`,desc:`Wind it up and let it go.`},{id:`basket`,kind:`cats`,name:`Laundry Basket`,cost:90,lv:2,pts:1,w:2,d:2,h:.5,desc:`Clean and warm, until a cat gets in.`,cats:[{x:0,z:0,rim:.46,front:.31,ry:0,p:[`inbox`,`curl`],t:[16,36],fav:2.4}]},{id:`tunnel`,kind:`cats`,name:`Play Tunnel`,cost:120,lv:3,pts:2,w:4,d:2,h:.66,desc:`In at one end, out at the other.`,cats:[{x:.74,z:0,y:.04,ry:s/2,p:[`hide`,`loaf`],t:[8,18],thru:-1,fav:1.6},{x:-.74,z:0,y:.04,ry:-s/2,p:[`loaf`,`hide`],t:[8,18],thru:1}]},{id:`radiator`,kind:`cats`,name:`Warm Radiator`,cost:150,lv:3,pts:2,w:3,d:1,h:.74,desc:`The best seat in winter.`,cats:[{x:-.34,z:0,y:.75,ry:.1,p:[`loaf`,`curl`,`sleep`],t:[24,50],fav:2},{x:.34,z:0,y:.75,ry:-.1,p:[`loaf`,`curl`,`sleep`],t:[24,50]}]},{id:`hammock`,kind:`cats`,name:`Cat Hammock`,cost:180,lv:4,pts:2,w:3,d:2,h:.72,desc:`Swings a little with every breath.`,cats:[{x:0,z:0,y:.37,ry:s/2,p:[`curl`,`sleep`],t:[26,55],fav:2}]},{id:`tree`,kind:`cats`,name:`Cat Tree`,cost:240,lv:4,pts:2,w:2,d:2,h:1.8,desc:`Whoever sits on top is in charge.`,cats:[{x:.22,z:.2,y:.64,ry:.3,p:l,t:[14,34]},{x:-.24,z:.08,y:1.16,ry:-.2,p:l,t:[14,34]},{x:.06,z:-.18,y:1.72,ry:.1,p:[`proud`,`loaf`,`curl`,`proud`],t:[18,40],fav:2}]},{id:`windowseat`,kind:`cats`,name:`Window Seat`,cost:280,lv:5,pts:2,w:6,d:2,h:.62,use:`sit`,desc:`Room for two and a row of cats.`,seats:[{x:-.42,z:.12,y:.5,ry:0},{x:.42,z:.12,y:.5,ry:0}],cats:[{x:-1.1,z:-.08,y:.52,ry:.4,p:l,t:[16,40]},{x:1.1,z:-.08,y:.52,ry:s-.3,p:[`loaf`,`sit`,`curl`],t:[16,40],fav:1.4},{x:0,z:-.2,y:.52,ry:-.2,p:c,t:[16,40]}]},{id:`sofa`,kind:`seats`,name:`Small Sofa`,cost:90,lv:1,pts:2,w:4,d:2,h:.92,use:`sit`,desc:`Two people, side by side.`,seats:[{x:-.4,z:.16,y:.47,ry:0},{x:.4,z:.16,y:.47,ry:0}],cats:[{x:-.4,z:.06,y:.48,ry:.25,p:l,t:[16,40],seat:0},{x:.4,z:.06,y:.48,ry:-.25,p:l,t:[16,40],seat:1},{x:.02,z:-.33,y:.9,ry:.1,p:[`loaf`,`sit`,`loaf`],t:[14,30]}]},{id:`cushion`,kind:`seats`,name:`Floor Cushion`,cost:40,lv:1,pts:1,w:2,d:2,h:.2,use:`sit`,desc:`For sitting, or for being sat on by a cat.`,seats:[{x:0,z:.16,y:.18,ry:0}],cats:[{x:0,z:0,y:.185,ry:-.3,p:l,t:[16,40],seat:0}]},{id:`bean`,kind:`seats`,name:`Bean Bag`,cost:110,lv:2,pts:1,w:2,d:2,h:.7,use:`sit`,desc:`Easy to sit down in. Hard to get out of.`,seats:[{x:0,z:.22,y:.34,ry:0}],cats:[{x:0,z:.06,y:.44,ry:.2,p:c,t:[18,44],seat:0,fav:1.4}]},{id:`chair`,kind:`seats`,name:`Reading Chair`,cost:160,lv:3,pts:2,w:2,d:2,h:1.02,use:`sit`,desc:`High back, deep seat, one good book.`,seats:[{x:0,z:.18,y:.47,ry:0}],cats:[{x:0,z:.08,y:.48,ry:.2,p:c,t:[18,44],seat:0}]},{id:`tent`,kind:`seats`,name:`Blanket Tent`,cost:380,lv:5,pts:3,w:4,d:4,h:1.7,use:`sit`,desc:`Everything is better in a tent.`,seats:[{x:-.38,z:.22,y:.17,ry:0},{x:.38,z:.22,y:.17,ry:0}],cats:[{x:0,z:-.1,y:.17,ry:.1,p:c,t:[20,48],fav:1.6},{x:.2,z:1.2,y:0,ry:-.3,p:[`flop`,`loaf`,`sploot`],t:[10,24],out:1}]},{id:`longsofa`,kind:`seats`,name:`Big Soft Sofa`,cost:460,lv:5,pts:3,w:6,d:2,h:.96,use:`sit`,desc:`Long enough for everybody.`,seats:[{x:-.42,z:.16,y:.47,ry:0},{x:.42,z:.16,y:.47,ry:0}],cats:[{x:-1.05,z:.06,y:.48,ry:.4,p:c,t:[18,44]},{x:1.05,z:.06,y:.48,ry:-.4,p:l,t:[18,44]},{x:-.42,z:.06,y:.48,ry:.1,p:l,t:[14,30],seat:0},{x:.5,z:-.35,y:.94,ry:-.1,p:[`loaf`,`sit`],t:[14,30]}]},{id:`kotatsu`,kind:`seats`,name:`Kotatsu`,cost:540,lv:6,pts:3,w:4,d:4,h:.52,use:`sit`,desc:`A warm table with a blanket. You will not want to get up.`,top:.5,topCells:[1,1,2,2],seats:[{x:-.42,z:-.66,y:.14,ry:0},{x:.42,z:-.66,y:.14,ry:0}],cats:[{x:-.5,z:.96,y:0,ry:.2,p:[`curl`,`sleep`,`flop`],t:[20,50],out:1,fav:1.6},{x:.5,z:.96,y:0,ry:-.3,p:[`loaf`,`curl`],t:[20,50],out:1},{x:-1.12,z:.1,y:0,ry:-s/2,p:[`sleep`,`curl`],t:[20,50],out:1}]},{id:`swing`,kind:`seats`,name:`Swing Seat`,cost:680,lv:7,pts:3,w:4,d:2,h:1.86,use:`sit`,desc:`Back and forth, back and forth.`,seats:[{x:-.38,z:.14,y:.52,ry:0},{x:.38,z:.14,y:.52,ry:0}],cats:[{x:.05,z:.04,y:.53,ry:.2,p:c,t:[18,44],seat:0}]},{id:`tub`,kind:`seats`,name:`Bathtub`,cost:820,lv:8,pts:3,w:4,d:2,h:.66,use:`bath`,desc:`Warm water and far too much foam.`,seats:[{x:-.44,z:0,y:.2,ry:s/2-.7},{x:.44,z:0,y:.2,ry:-s/2+.7}],cats:[{x:0,z:0,rim:.6,front:.3,ry:0,p:[`inbox`],t:[12,26],seat:0},{x:1.02,z:.62,y:0,ry:-2.2,p:[`sit`,`beg`,`sit`],t:[8,16],out:1}]},{id:`bed`,kind:`seats`,name:`Big Bed`,cost:950,lv:8,pts:4,w:5,d:5,h:1.05,use:`bed`,desc:`For two people and as many cats as possible.`,seats:[{x:-.44,z:.12,y:.58,ry:0,lie:1},{x:.44,z:.12,y:.58,ry:0,lie:1}],cats:[{x:0,z:.82,y:.6,ry:.2,p:[`curl`,`sleep`,`loaf`],t:[30,70],fav:2},{x:-.72,z:.92,y:.6,ry:.5,p:c,t:[30,70]},{x:.72,z:.92,y:.6,ry:-.5,p:c,t:[30,70]},{x:0,z:.16,y:.6,ry:.1,p:[`curl`,`loaf`],t:[30,70]},{x:-.46,z:-.62,y:.64,ry:.2,seat:0,p:c,t:[30,70]},{x:.46,z:-.62,y:.64,ry:-.2,seat:1,p:c,t:[30,70]}]},{id:`stool`,kind:`tables`,name:`Side Table`,cost:45,lv:1,pts:1,w:1,d:1,h:.5,top:.5,desc:`Just big enough for one small thing.`},{id:`coffee`,kind:`tables`,name:`Coffee Table`,cost:80,lv:2,pts:1,w:3,d:2,h:.38,top:.38,topCells:[0,0,3,2],desc:`Low, round and happy to be sat on.`,cats:[{x:.3,z:0,y:.385,ry:.2,p:u,t:[8,18],topcat:1}]},{id:`cupboard`,kind:`tables`,name:`Low Cupboard`,cost:210,lv:3,pts:2,w:4,d:1,h:.72,top:.72,desc:`Two doors and a long flat top.`,cats:[{x:0,z:0,y:.725,ry:.1,p:u,t:[10,22],topcat:1}]},{id:`shelf`,kind:`tables`,name:`Bookshelf`,cost:300,lv:4,pts:2,w:3,d:1,h:1.9,desc:`Lots of books, and a gap for one cat.`,cats:[{x:.3,z:.02,y:.8,ry:0,p:[`curl`,`loaf`,`loaf`,`sleep`],t:[20,46],fav:1.8},{x:-.3,z:0,y:1.91,ry:.1,p:[`loaf`,`sit`,`proud`],t:[14,30]}]},{id:`dining`,kind:`tables`,name:`Table for Two`,cost:340,lv:4,pts:3,w:5,d:3,h:.66,use:`sit`,desc:`Two chairs, two cups of cocoa.`,seats:[{x:-.78,z:0,y:.44,ry:s/2},{x:.78,z:0,y:.44,ry:-s/2}],cats:[{x:.02,z:-.16,y:.635,ry:0,p:u,t:[7,14],cup:1,fav:1.8},{x:-.78,z:0,y:.45,ry:s/2,p:u,t:[10,22],seat:0}]},{id:`plant`,kind:`things`,name:`Potted Plant`,cost:55,lv:1,pts:1,w:1,d:1,h:.9,use:`plant`,desc:`Water it and it grows.`},{id:`kettle`,kind:`things`,name:`Cocoa Kettle`,cost:70,lv:2,pts:1,w:1,d:1,h:.4,small:1,use:`kettle`,desc:`It whistles when the cocoa is ready.`},{id:`radio`,kind:`things`,name:`Radio`,cost:120,lv:2,pts:1,w:1,d:1,h:.42,small:1,use:`radio`,desc:`Four stations. One of them is silence.`},{id:`globe`,kind:`things`,name:`Snow Globe`,cost:130,lv:3,pts:1,w:1,d:1,h:.4,small:1,use:`globe`,desc:`A very small winter.`},{id:`clawtoy`,kind:`things`,name:`Little Claw Machine`,cost:0,lv:99,from:`turn`,pts:2,w:1,d:1,h:.66,desc:`You two were in there once.`},{id:`musicbox`,kind:`things`,name:`Music Box`,cost:240,lv:5,pts:2,w:1,d:1,h:.4,small:1,use:`musicbox`,desc:`Turn the handle and the cats go quiet.`},{id:`tank`,kind:`things`,name:`Fish Tank`,cost:560,lv:6,pts:3,w:3,d:1,h:1.14,use:`tank`,desc:`Three slow fish and a full audience.`,cats:[{x:-.3,z:.62,y:0,ry:s,p:[`sit`,`beg`,`wiggle`,`sit`],t:[10,24],out:1,fav:1.6},{x:.34,z:.62,y:0,ry:s+.2,p:[`sit`,`loaf`,`boop`],t:[10,24],out:1},{x:0,z:0,y:1.16,ry:.2,p:[`loaf`,`curl`],t:[16,34]}]},{id:`fire`,kind:`things`,name:`Fireplace`,cost:900,lv:7,pts:4,w:4,d:1,h:1.2,top:1.2,use:`fire`,desc:`Cats lie down in front of it and forget the time.`,cats:[{x:-.55,z:.86,y:0,ry:2.8,p:[`flop`,`sleep`,`curl`,`sploot`],t:[24,60],out:1,fav:2.4},{x:.05,z:.98,y:0,ry:s,p:[`loaf`,`curl`,`sleep`],t:[24,60],out:1,fav:2},{x:.62,z:.84,y:0,ry:3.5,p:[`sleep`,`flop`,`loaf`],t:[24,60],out:1,fav:1.6}]},{id:`piano`,kind:`things`,name:`Piano`,cost:1400,lv:9,pts:4,w:3,d:2,h:1.12,use:`piano`,desc:`You can play it. So can they.`,seats:[{x:0,z:.34,y:.42,ry:s,piano:1}],cats:[{x:-.54,z:-.02,y:.655,ry:s/2,p:[`keys`],t:[9,15],keys:1,fav:3},{x:.2,z:-.33,y:1.13,ry:.1,p:[`loaf`,`sit`,`curl`],t:[14,34]}]},{id:`lamp`,kind:`lamps`,name:`Floor Lamp`,cost:50,lv:1,pts:1,w:1,d:1,h:1.6,use:`lamp`,light:[0,1.36,0],desc:`Warm light for one corner.`},{id:`mushroom`,kind:`lamps`,name:`Little Lamp`,cost:65,lv:2,pts:1,w:1,d:1,h:.42,small:1,use:`lamp`,light:[0,.32,0],desc:`Stands on a table and glows.`},{id:`candles`,kind:`lamps`,name:`Three Candles`,cost:75,lv:3,pts:1,w:1,d:1,h:.34,small:1,use:`lamp`,light:[0,.34,0],desc:`They smell faintly of honey.`},{id:`lantern`,kind:`lamps`,name:`Paper Lantern`,cost:170,lv:4,pts:2,w:1,d:1,h:.78,use:`lamp`,light:[0,.44,0],desc:`A small moon that stays in.`},{id:`moonlamp`,kind:`lamps`,name:`Moon Lamp`,cost:0,lv:99,from:`bedtime`,pts:2,w:1,d:1,h:.62,small:1,use:`lamp`,light:[0,.34,0],desc:`For twelve quiet nights. It never sets.`},{id:`fig`,kind:`lamps`,name:`Fig Tree`,cost:190,lv:4,pts:2,w:2,d:2,h:2,desc:`Taller than both of you.`},{id:`aqualamp`,kind:`lamps`,name:`Aquarium Lamp`,cost:320,lv:6,pts:2,w:1,d:1,h:1.02,use:`lamp`,light:[0,.6,0],desc:`Fish made of light swim round and round.`},{id:`minivan`,from:`sofa`,kind:`cats`,name:`Little Moving Van`,cost:0,lv:1,pts:2,w:3,d:2,h:.74,desc:`It delivers one cat at a time.`,cats:[{x:.24,z:0,y:.33,ry:.2,p:c,t:[24,50],fav:2.4},{x:-.42,z:0,y:.75,ry:-.2,p:[`proud`,`loaf`,`sit`],t:[14,30]}]},{id:`rocker`,from:`sofa`,kind:`seats`,name:`Rocking Chair`,cost:0,lv:1,pts:2,w:2,d:2,h:1.12,use:`sit`,desc:`It came all the way without waking anybody.`,seats:[{x:0,z:.12,y:.47,ry:0}],cats:[{x:0,z:.04,y:.48,ry:.2,p:c,t:[20,46],seat:0,fav:1.8}]},{id:`gramophone`,from:`sofa`,kind:`things`,name:`Gramophone`,cost:0,lv:1,pts:2,w:2,d:2,h:1.42,use:`musicbox`,desc:`One old record. The cats know it by heart.`},{id:`boatbed`,from:`sofa`,kind:`cats`,name:`Boat Bed`,cost:0,lv:1,pts:3,w:4,d:2,h:.6,desc:`Three cats fit. It does not float.`,cats:[{x:-.42,z:0,y:.3,ry:.5,p:c,t:[26,60],fav:2},{x:.12,z:0,y:.3,ry:-.2,p:c,t:[26,60],fav:1.6},{x:.6,z:0,y:.3,ry:-.9,p:[`loaf`,`sleep`,`curl`],t:[26,60]}]},{id:`greatsofa`,from:`sofa`,kind:`seats`,name:`Very Long Sofa`,cost:0,lv:1,pts:4,w:8,d:2,h:.96,use:`sit`,desc:`You know how heavy it is.`,seats:[{x:-.42,z:.16,y:.47,ry:0},{x:.42,z:.16,y:.47,ry:0}],cats:[{x:-1.5,z:.06,y:.48,ry:.4,p:c,t:[18,44],fav:1.4},{x:1.5,z:.06,y:.48,ry:-.4,p:c,t:[18,44],fav:1.4},{x:-.98,z:.06,y:.48,ry:.1,p:l,t:[18,44]},{x:1,z:.06,y:.48,ry:-.1,p:l,t:[18,44]},{x:-.42,z:.06,y:.48,ry:.1,p:l,t:[14,30],seat:0},{x:.3,z:-.35,y:.94,ry:-.1,p:[`loaf`,`sit`],t:[14,30]}]},{id:`picture`,kind:`walls`,name:`Hill Picture`,cost:40,lv:1,pts:1,w:2,d:1,h:.7,layer:`wall`,desc:`The view from somewhere nice.`},{id:`photo`,kind:`walls`,name:`Photo Frame`,cost:65,lv:1,pts:1,w:2,d:1,h:.7,layer:`wall`,desc:`Shows your last picture from the photo booth.`},{id:`wallshelf`,kind:`walls`,name:`Wall Shelf`,cost:85,lv:2,pts:1,w:3,d:1,h:.6,layer:`wall`,desc:`A few books and a small green friend.`},{id:`clock`,kind:`walls`,name:`Wall Clock`,cost:95,lv:3,pts:1,w:2,d:1,h:.74,layer:`wall`,desc:`It is right, all day long.`},{id:`steps`,kind:`walls`,name:`Cat Steps`,cost:160,lv:4,pts:2,w:4,d:1,h:1.2,layer:`wall`,desc:`Three boards, up to the best view.`,cats:[{x:-.62,z:.24,y:-.9,ry:.2,p:u,t:[12,28]},{x:.02,z:.24,y:-.4,ry:0,p:l,t:[14,30]},{x:.66,z:.24,y:.1,ry:-.2,p:[`proud`,`loaf`,`curl`],t:[16,36],fav:1.8}]},{id:`hatshelf`,kind:`walls`,name:`Hat Shelf`,cost:200,lv:5,pts:2,w:4,d:1,h:.6,layer:`wall`,desc:`Your four newest hats, in a row.`},{id:`rug`,kind:`floors`,name:`Wool Rug`,cost:60,lv:1,pts:1,w:6,d:4,h:0,layer:`rug`,desc:`Soft under four paws.`},{id:`runner`,kind:`floors`,name:`Long Runner`,cost:80,lv:2,pts:1,w:8,d:2,h:0,layer:`rug`,desc:`Good for running starts.`},{id:`round`,kind:`floors`,name:`Round Rug`,cost:110,lv:3,pts:1,w:5,d:5,h:0,layer:`rug`,desc:`Rings of wool, like a tree.`},{id:`patch`,kind:`floors`,name:`Patchwork Rug`,cost:260,lv:6,pts:2,w:8,d:6,h:0,layer:`rug`,desc:`Big enough for the whole family.`}],p=Object.fromEntries(f.map(e=>[e.id,e])),m=[{id:`cream`,name:`Cream Stripes`,cost:0,lv:1},{id:`dots`,name:`Peach Dots`,cost:60,lv:1},{id:`sage`,name:`Sage Boards`,cost:90,lv:2},{id:`leaves`,name:`Leaves`,cost:140,lv:3},{id:`gingham`,name:`Butter Check`,cost:180,lv:4},{id:`clouds`,name:`Clouds`,cost:240,lv:5},{id:`tulips`,name:`Tulips`,cost:320,lv:6},{id:`night`,name:`Night Sky`,cost:450,lv:8}],h=[{id:`honey`,name:`Honey Boards`,cost:0,lv:1},{id:`pale`,name:`Pale Boards`,cost:80,lv:1},{id:`check`,name:`Kitchen Check`,cost:120,lv:2},{id:`carpet`,name:`Rose Carpet`,cost:170,lv:3},{id:`tatami`,name:`Straw Mats`,cost:220,lv:4},{id:`parquet`,name:`Parquet`,cost:300,lv:6},{id:`terra`,name:`Terracotta`,cost:380,lv:7}],g=Object.fromEntries(m.map(e=>[e.id,e])),_=Object.fromEntries(h.map(e=>[e.id,e])),v=[0,7,13,20,28,37,47,58,70,82],y=[0,30,50,80,110,150,200,260,330,500],b=e=>12+(e-1),x=[[`rug`,11,7,0],[`sofa`,12,4,0],[`lamp`,17,4,0],[`nest`,18,8,0],[`box`,6,6,0],[`box`,8,5,0]];function S(){let e={items:[],store:{},held:{girl:null,boy:null},paper:`cream`,floor:`honey`,papers:[`cream`],floors:[`honey`],cats:[],best:1,seq:1,seen:{}};for(let[t,n,r,i]of x)e.items.push({u:e.seq++,id:t,x:n,z:r,r:i});return e}function ee(e){let t=S();if(!e||!Array.isArray(e.items))return t;let n={...t,...e,store:{...e.store},held:{girl:null,boy:null},cats:[...e.cats||[]],seen:{...e.seen}};n.items=e.items.filter(e=>p[e.id]).map(e=>({...e}));for(let e in n.store)p[e]&&n.store[e]>0||delete n.store[e];for(let t of[`girl`,`boy`])e.held?.[t]&&p[e.held[t].id]&&C(n,e.held[t].id);return g[n.paper]||(n.paper=`cream`),_[n.floor]||(n.floor=`honey`),n}var C=(e,t,n=1)=>{e.store[t]=(e.store[t]||0)+n,e.store[t]<=0&&delete e.store[t]},w=(e,t)=>t&1&&e.layer!==`wall`?[e.d,e.w]:[e.w,e.d],te=(e,n)=>{let[r,i]=w(e,n.r);return{x:-7+(n.x+r/2)*t,z:e.layer===`wall`?-5:-5+(n.z+i/2)*t}},ne=(e,t,n)=>n===0?[e,t]:n===1?[t,-e]:n===2?[-e,-t]:[-t,e],re=(e,n)=>[Math.floor((e- -7)/t),Math.floor((n- -5)/t)],T=e=>e.layer||`floor`,E=(e,t,n,r,i,a,o,s)=>e<i+o&&e+n>i&&t<a+s&&t+r>a;function ie(e,t){if(!e.top)return null;let[n,r,i,a]=e.topCells||[0,0,e.w,e.d],o=t.r;return o===0?[t.x+n,t.z+r,i,a]:o===2?[t.x+e.w-n-i,t.z+e.d-r-a,i,a]:o===1?[t.x+r,t.z+e.w-n-i,a,i]:[t.x+e.d-r-a,t.z+n,a,i]}function D(e,t){if(!p[t.id].small)return null;for(let n of e.items){let e=p[n.id],r=!e.small&&ie(e,n);if(r&&E(t.x,t.z,1,1,...r))return n}return null}var ae=(e,t)=>e.items.some(n=>n!==t&&p[n.id].small&&D(e,n)===t);function O(e,o,s,c,l){let u=p[o],d=T(u),[f,m]=w(u,l);if(d===`wall`){if(s<n.i1+1||s+f>28)return`wall`;let r=-7+s*t;if(r+f*.5>i.x-i.w/2-.1&&r<i.x+i.w/2+.1)return`window`;if(u.h>1&&s+f>a.i0)return`case`;for(let t of e.items){let e=p[t.id],[n,r]=w(e,t.r);if(!(t.x>=s+f||t.x+n<=s)&&(e.layer===`wall`||e.h>1.3&&t.z<1))return`full`}return null}if(s<0||c<0||s+f>28||c+m>19)return`wall`;if(d!==`rug`){if(E(s,c,f,m,n.i0,0,n.i1-n.i0+1,n.j1+1)||E(s,c,f,m,0,0,1,2))return`door`;if(E(s,c,f,m,r.i0,r.j0,r.i1-r.i0+1,r.free+1))return`book`;if(E(s,c,f,m,a.i0,a.j0,a.i1-a.i0+1,a.j1+1))return`case`;if(u.h>1.3&&c<1&&e.items.some(e=>p[e.id].layer===`wall`&&e.x<s+f&&e.x+p[e.id].w>s))return`full`}else if(E(s,c,f,m,r.i0,r.j0,r.i1-r.i0+1,r.j1-r.j0+1))return`book`;for(let t of e.items){let e=p[t.id];if(T(e)!==d)continue;let[n,r]=w(e,t.r);if(E(s,c,f,m,t.x,t.z,n,r)){if(u.small&&!e.small){let n=ie(e,t);if(n&&s>=n[0]&&c>=n[1]&&s<n[0]+n[2]&&c<n[1]+n[3])continue}return`full`}}return null}var k=e=>e.items.some(e=>{let t=p[e.id];return t&&![`rug`,`wall`].includes(T(t))&&E(0,0,1,2,e.x,e.z,...w(t,e.r))})?{x:-4.69,z:-4.72,px:-4.75,pz:-3.85,i:4,s:.84}:{x:-6.6,z:-4.68,px:-6.45,pz:-3.85,i:0,s:1};function A(e,t){let n=new Uint8Array(532).fill(1),i=(e,t,r,i)=>{for(let a=Math.max(0,t);a<Math.min(19,t+i);a++)for(let t=Math.max(0,e);t<Math.min(28,e+r);t++)n[a*28+t]=0};i(r.i0,r.j0,r.i1-r.i0+1,r.j1-r.j0+1),a.solid&&i(a.i0,a.j0,a.i1-a.i0+1,a.j1),i(k(e).i,0,1,1);for(let n of t?[...e.items,t]:e.items){let e=p[n.id];T(e)===`floor`&&i(n.x,n.z,...w(e,n.r))}let o=[31],s=e=>{n[e]===1&&(n[e]=2,o.push(e))};for(n[o[0]]=2;o.length;){let e=o.pop(),t=e%28;t>0&&s(e-1),t<27&&s(e+1),e>=28&&s(e-28),e<504&&s(e+28)}return n}var oe=e=>{let t=0;for(let n of e)n===1&&t++;return t};function se(e,t,n=[]){let i=p[t.id];if(T(i)!==`floor`||i.small&&D(e,t))return!1;let o=A(e,t),[s,c]=w(i,t.r);if(o[(r.j1+1)*28+r.i0]!==2&&o[(r.j1+1)*28+r.i1]!==2||o[a.j1*28+a.i0+1]!==2)return!0;for(let[e,r]of n){let[n,i]=re(e,r);if(!(n<0||i<0||n>=28||i>=19)&&o[i*28+n]===1&&!E(n,i,1,1,t.x,t.z,s,c))return!0}return oe(o)>oe(A(e))+12}var ce={wall:`It does not fit there`,window:`That would cover the window`,full:`Something is in the way`,door:`Keep the door free`,book:`Keep the catalogue free`,case:`Keep that corner free`,way:`Nobody could get past`};function le(e){let t=Math.min(24,e.cats.length);for(let n of new Set(e.items.map(e=>e.id)))t+=p[n].pts;return t+(e.paper===`cream`?0:1)+(e.floor===`honey`?0:1)}var ue=e=>{let t=le(e);return v.filter(e=>t>=e).length};function de(e,t){let n=e.home,r=(e.games?.bedtime?.stars||[]).filter(Boolean).length;n&&(r>=5&&!n.seen.caps&&(n.seen.caps=1,t.push({e:`prize`,what:`caps`})),r>=12&&!n.seen.moonlamp&&(n.seen.moonlamp=1,C(n,`moonlamp`),t.push({e:`prize`,what:`moonlamp`})))}function et(e,t,n,r=Date.now()){let i=e.home,a=t.who===`boy`?`boy`:`girl`,o=(e,t)=>n.push({e:`home`,k:e,by:a,...t}),s=i.held[a];switch(t.do){case`buy`:{let n=(t.kind===`paper`?g:t.kind===`floor`?_:p)[t.id];if(!n||n.from)return`what`;if(n.lv>i.best)return`level`;if(t.kind===`paper`||t.kind===`floor`){let r=i[t.kind+`s`];if(r.includes(n.id))return`already`;if(e.tickets<n.cost)return`tickets`;e.tickets-=n.cost,r.push(n.id),i[t.kind]=n.id,o(t.kind,{id:n.id,bought:1});break}if(e.tickets<n.cost)return`tickets`;if(i.items.length+Object.values(i.store).reduce((e,t)=>e+t,0)>=90)return`many`;e.tickets-=n.cost,s?C(i,n.id):i.held[a]={u:i.seq++,id:n.id,r:0},o(`buy`,{id:n.id,u:s?0:i.held[a].u});break}case`take`:if(s)return`hands`;if(!i.store[t.id])return`gone`;C(i,t.id,-1),i.held[a]={u:i.seq++,id:t.id,r:0},o(`take`,{id:t.id});break;case`pick`:{if(s)return`hands`;let e=i.items.findIndex(e=>e.u===t.u);if(e<0)return`gone`;let n=i.items[e];if(ae(i,n))return`top`;i.items.splice(e,1),i.held[a]={u:n.u,id:n.id,r:n.r,...n.n?{n:n.n}:{},...n.w?{w:n.w}:{}},o(`pick`,{id:n.id,u:n.u});break}case`place`:{if(!s)return`empty`;let e={...s,x:t.x|0,z:p[s.id].layer===`wall`?0:t.z|0,r:p[s.id].layer===`wall`?0:t.r&3},n=O(i,e.id,e.x,e.z,e.r);if(n)return n;if(se(i,e,t.at))return`way`;i.items.push(e),i.held[a]=null,o(`place`,{id:e.id,u:e.u});break}case`store`:if(!s)return`empty`;C(i,s.id),i.held[a]=null,o(`store`,{id:s.id,quiet:t.quiet});break;case`paper`:case`floor`:if(!i[t.do+`s`].includes(t.id))return`what`;if(i[t.do]===t.id)return`already`;i[t.do]=t.id,o(t.do,{id:t.id});break;case`set`:{let e=i.items.find(e=>e.u===t.u);if(!e)return`gone`;e.n=Math.max(0,Math.min(9,t.n|0)),o(`set`,{id:e.id,u:e.u,n:e.n});break}case`water`:{let e=i.items.find(e=>e.u===t.u);if(!e||e.id!==`plant`)return`gone`;let n=(e.n||0)<4&&r-(e.w||0)>72e4;n&&(e.n=(e.n||0)+1,e.w=r),o(`water`,{id:e.id,u:e.u,grew:n});break}case`movein`:if(!e.cats[t.cat]||t.cat===`mochi`)return`who`;if(i.cats.includes(t.cat))return`already`;if(i.cats.length>=b(i.best))return`full`;i.cats.push(t.cat),o(`movein`,{cat:t.cat});break;case`moveout`:{let e=i.cats.indexOf(t.cat);if(e<0)return`who`;i.cats.splice(e,1),o(`moveout`,{cat:t.cat});break}case`seen`:i.seen[t.id]=!0;break;default:return`unknown`}for(let t=ue(i);i.best<t;){i.best++;let t=y[i.best-1];e.tickets+=t,n.push({e:`home`,k:`level`,n:i.best,tickets:t})}return null}var tt=(e,t)=>e.filter(e=>e.lv<=t+1&&!e.from).sort((e,t)=>e.lv-t.lv||e.cost-t.cost),nt={x:10.2,z:-2.3},rt={x:1.62,z:.92},it={cushion:{name:`Cushion`,r:.24,h:.1,top:!0,text:`Soft. Things stay where they land.`},block:{name:`Block`,r:.19,h:.28,top:!0,turn:!0,text:`Puts somebody up high.`},ramp:{name:`Slide`,r:.27,h:.54,turn:!0,text:`Put the low end at the chute.`},pegs:{name:`Pegs`,r:.25,h:.34,turn:!0,text:`In the way, on purpose.`},spin:{name:`Turntable`,r:.34,h:.07,top:!0,text:`Goes round and round.`},tramp:{name:`Trampoline`,r:.27,h:.13,top:!0,turn:!0,text:`What falls on it hops on, the way it points.`},bowl:{name:`Bowl`,r:.27,h:.06,wall:.17,top:!0,text:`Hard to push out of.`}},at=Object.keys(it),ot=.19,st=.18,ct={x:e.chute.maxX+.02,z:e.chute.minZ-.02},lt=[`#E8705F`,`#F0C465`,`#7FAE8E`,`#6FA3B8`,`#EBA3A0`,`#FBF4E8`],ut=[`#FBF4E8`,`#E8705F`,`#F0C465`,`#6FA3B8`,`#7FAE8E`,`#4B3B37`],dt=[`Coral`,`Butter`,`Sage`,`Blue`,`Pink`,`Cream`],en=[`Cream`,`Coral`,`Butter`,`Blue`,`Sage`,`Dark`],tn=[null,{k:`tokens`,n:5},{k:`tokens`,n:10},{k:`tickets`,n:25},{k:`tickets`,n:100}],nn=[`heart`,`flower`,`star`,`sun`,`moon`,`leaf`,`cherry`,`drop`],rn=[[50,46],[22,34],[78,34],[24,72],[76,72],[50,80],[50,16],[36,54]],an=[{id:`soft`,name:`Soft landing`,text:`Cushions and company`,g:[38,6],parts:[[`cushion`,38,6,0],[`cushion`,-12,-44,0],[`cushion`,74,58,0]],cats:[[-12,-44],[-70,-52],[74,58],[82,-52],[0,56],[36,-70]]},{id:`round`,name:`Merry-go-round`,text:`It never sits still`,g:[36,-8],parts:[[`spin`,24,-8,0],[`cushion`,-66,-50,0],[`block`,80,52,0]],cats:[[-66,-50],[80,52],[84,-60],[30,62],[-14,-72]]},{id:`guard`,name:`Well guarded`,text:`Nobody gets past them`,g:[30,-30],parts:[[`block`,30,-30,0],[`pegs`,30,26,0],[`pegs`,-20,-32,2]],cats:[[72,-8],[66,-66],[8,-72],[-62,-48],[66,54],[8,62]]},{id:`hop`,name:`Last hop`,text:`Let go a little early`,g:[58,-48],parts:[[`bowl`,58,-48,0],[`tramp`,-16,58,6],[`tramp`,-66,6,0],[`cushion`,76,50,0]],cats:[[76,50],[4,-56],[-62,-62],[30,10]]},{id:`none`,name:`Empty box`,text:`Start from nothing`,g:[30,0],parts:[],cats:[]}],on=[`I made this for you. I also slept in it for a while.`,`You came back today. I counted. That is one time, and it was the right one.`,`I pushed a cup off the counter for you. Tofu says it does not count as a present. I say it does.`,`Whenever you walk past I look up. You may have thought that was about food. It was not only about food.`,`This box was very good. I gave it away anyway. Think about what that means.`,`You have the best lap in the arcade. We held a vote.`,`I do not know what day it is. I hope it is a good one for you.`,`If you had a hard day: sit on the floor. One of us will come.`,`I wanted to give you the moon. It is a lamp. I checked.`,`Thank you for getting me out of the machine. I was not stuck. But thank you.`,`I wrote this with my foot. It took all morning. Hello.`,`You drop the claw next to us a lot. We think you do it on purpose, to say hi.`,`Please drink some water. I had some of yours already, it is fine.`,`I told the others you are mine. They told me you are theirs. We have agreed to share.`,`I practised purring for you. The good one, with the wobble in it.`,`There was a mouse in here first. It was a toy mouse. I kept it. Sorry.`,`You are allowed to do nothing for a bit. I am an expert, ask me anything.`,`When you laugh at the screen my ears go warm. That is all.`,`I saved you the sunny spot. Then I lay in it. It is warm for you now.`,`I like you more than the red dot, and the red dot is very fast.`,`Somebody is glad that you exist. It is me, and I have friends who agree.`,`I was going to write something clever. Then I saw a string.`,`You may keep the ribbon. I have already chewed it a little, so that you think of me.`,`It is nice here when you are here. When you are not, it is mostly naps.`,`Nobody asked me to do this. I just thought of you.`],j=[`girl`,`boy`],M=1.7,sn=3.3,N=.24,cn=.3,ln=5.4,un=1.6,P={sofa:{name:`Sofa`,hl:.98,hw:.48,tip:.33,arm:.4,wake:1,pace:1,seats:[[-.52,.41,.1],[.5,.41,.1],[0,.41,.12],[.26,.72,-.36]]},tub:{name:`Bathtub`,hl:.94,hw:.48,tip:.31,arm:.4,wake:1.25,pace:1,seats:[[-.34,.36,0],[.34,.36,0]],tub:1},piano:{name:`Piano`,hl:.82,hw:.4,tip:.4,arm:.42,wake:1.15,pace:.88,seats:[[-.4,1.09,-.1],[.38,1.09,-.1],[0,.69,.24]],piano:1},long:{name:`Very Long Sofa`,hl:1.66,hw:.48,tip:.33,arm:.4,wake:.9,pace:.96,seats:[[-1.18,.41,.1],[-.4,.41,.1],[.38,.41,.1],[1.16,.41,.1],[0,.72,-.36]]}},F=e=>2*(P[e].hl+P[e].arm),dn={sleepy:.55,hungry:.9,brave:.85,shy:1.25,clumsy:1,proud:1.05,cuddly:.85,curious:1.2,lively:1.25,dreamy:.7,naughty:1.1,kind:.9,bossy:1.1},I=(e,t,n)=>Math.max(t,Math.min(n,e)),L=Math.hypot,er=e=>Math.atan2(Math.sin(e),Math.cos(e)),R=e=>e===`girl`?`boy`:`girl`,z=[{name:`Just down the road`,c:`sofa`,n:2,w:`o4 g0,2.4 o5 g.8,2.2 o4`},{name:`Two garden gates`,c:`sofa`,n:2,w:`o3 g-1.3,1.9 o4.4 g1.3,1.9 o4.4 g-.6,1.9 o3`},{name:`The postbox`,c:`sofa`,n:3,w:`o2.6 p0 o3.4 p-1.4 p1.6 o3.4 g0,1.9 o3.4 p.6 o3.4 g-1.2,1.9 o3.4 p.2 o3.4 p-1.7 p1.2 o3.4 g.8,1.9 o3.4 p-.4 o3.4 g-.4,1.9 o3`},{name:`Round the hedge`,c:`sofa`,n:3,w:`o3 h-2,2 o3.2 h2,2 o4.6 g0,1.9 o4 p0 o3.6 h1.8,2 o3.2 h-1.8,2 o4.2 g1,1.9 o3.6 p-.3 o3.4`},{name:`A slippery bit`,c:`sofa`,n:3,w:`o2.6 i.4,2.2,1.7 o4.4 g.8,1.9 o3.4 i-.9,1.9,1.5 o3.6 p0 o3.6 g-1.2,1.9 o3.6 i0,2.6,2.2 o4.6 h1.6,2.1 o3.8 p.4 o3.6 g0,1.9 o3`},{name:`On its side`,c:`sofa`,n:3,w:`o4 t0 o5 g1.2,1.9 o4.4 t-.5 o4.6 p.2 o3.8 g-1.2,1.9 o4.4 t1 o3.6`},{name:`The duck family`,c:`sofa`,n:3,w:`o3 g-1,1.9 o3.4 d o4.4 g1,1.9 o3.6 p0 o3.6 d o4.2 h-1.7,2 o3.4 h1.7,2 o3.8 d o3.6`},{name:`Three steps`,c:`sofa`,n:3,w:`o2.6 s3.4 o4 g0,1.8 o3.4 s1.6 o3.6 p0 o3.4 g1.2,1.9 o3.4 s2.6 o3`},{name:`The bathtub`,c:`tub`,n:1,w:`o2.6 p0 o3 h1.9,2 o3.1 h-1.9,2 o4 g.5,1.9 o3.4 d o4 p-.4 o3.6 t0 o4 g-1,1.9 o3.4 i.4,2.2,1.8 o3.4`},{name:`A little shower`,c:`sofa`,n:3,w:`o3 w0 o4 g-1.4,1.8 o3.6 w.8 o4 g.6,1.8 o3.8 p0 o3.6 w-.6 o4 h1.7,2 o3.4 g-.6,1.8 o3.2`},{name:`A very long sofa`,c:`long`,n:4,w:`o4 g0,2 o4.6 r0 o4.8 g1,2 o4.8 g-1,2 o4.8 r.4 o4.8 g.6,2 o4.8 i0,2.6,2 o4.2`},{name:`Zigzag`,c:`sofa`,n:3,w:`o2.6 h-2,1.9 o3 h2,1.9 o3 h-2,1.9 o3 h2,1.9 o3.8 p0 o3.6 h-2,1.9 o3 h2,1.9 o3 h-2,1.9 o3.4`},{name:`The piano`,c:`piano`,n:2,w:`o2.6 p.2 o3.2 g-1.2,1.7 o3.4 p-1.2 p1.2 o3.4 g.8,1.7 o3.4 p0 o3.4 i.3,2.2,1.8 o4 g-1,1.7 o3.4 h1.7,2 o3.6 p-.3 o3`},{name:`Ducks on ice`,c:`sofa`,n:3,w:`o2.6 i0,2.6,2 o3.4 d o3.4 h1.8,1.9 o3.4 d o3.6 i-.6,2,1.6 o3.8 g1,1.9 o3.6 d o3.8 i.2,2.4,2 o3.6 p0 o3`},{name:`The tub goes upstairs`,c:`tub`,n:2,w:`o2.6 s2.8 o3 t.5 o3.4 s2.8 o3.4 g-1,1.9 o3.4 p0 o3 s2.2 o3`},{name:`The long way round`,c:`long`,n:4,w:`o3.4 h-1.7,2.4 o4.5 h1.7,2.4 o4.6 r0 o4.6 g0,1.9 o4.6 h1.7,2.4 o4.5 h-1.7,2.4 o4.4 r-.4 o4.2`},{name:`Through the garden`,c:`sofa`,n:4,w:`o2.6 r-.2 o3.2 w-1.2 o3 t1.5 o3.4 p0 o3 g-1.4,1.7 o3.4 d o3.4 r.3 o3.2 w.8 o3.2 g1,1.7 o3`,tip:1},{name:`A piano on the ice`,c:`piano`,n:3,w:`o2.6 i0,2.4,2.2 o4 h-1.6,2 o4 s2.6 o3.4 i.6,2,1.6 o3.4 g.9,1.7 o3.4 p0 o3.4 d o3.4 g-1,1.7 o3`},{name:`Everybody is out`,c:`long`,n:5,w:`o4.8 d o4.6 g-.8,2 o4 w1 o4.8 d o4.6 g.8,2 o4.4 r0 o4.6 g-.6,2 o3.6`},{name:`Moving day`,c:`sofa`,n:4,w:`o2.4 p0 o2.8 h-1.9,1.8 o3 h1.9,1.8 o3 d o3 s2.6 o2.8 t0 o3.2 i.4,2,1.6 o3.4 w-.6 o3.6 g1.2,1.8 o3.2 p0 o3`,tip:1}],tr=z.length+1,nr=tr-1,rr=[{id:`minivan`,ways:5},{id:`rocker`,ways:10},{id:`gramophone`,ways:15},{id:`boatbed`,ways:20},{id:`greatsofa`,stars:45}],ir=e=>{let t=z.reduce((t,n,r)=>t+ +!!e?.[r],0),n=z.reduce((t,n,r)=>t+(e?.[r]||0),0);return rr.filter(e=>e.ways?t>=e.ways:n>=e.stars).map(e=>e.id)};function ar(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}function or(e){let t=ar(e*7919+13),n=e=>e[Math.floor(t()*e.length)],r=e=>Math.round(e*10)/10,i=t()<.5?-1:1,a=n([`sofa`,`sofa`,`tub`,`piano`,`long`]),o=a===`long`,s=[],c=[],l=0,u=i,d={g:()=>`g${r((u=-u)*(.4+t()))},${o?2:1.8}`,h:()=>(u=-u,`h${1.8*u},${o?2.4:1.9} o${o?4.5:3} h${-1.8*u},${o?2.4:1.9}`),p:()=>o?`r0`:`p${r(t()-.5)}`,i:()=>`i${r(t()-.5)},2.2,1.8`,t:()=>`t${Math.round((t()-.5)*8)/4}`,s:()=>`s2.8`,d:()=>`d`,w:()=>`w${r(t()*1.6-.8)}`};for(;l<9;){let e=n(Object.keys(d).filter(e=>!c.slice(-3).includes(e)&&(!o&&a!==`piano`||e!==`t`)));c.push(e),s.push(`o${o?4:3.2}`,d[e]()),l+=e===`h`?2:1}return s.push(`o${o?4:3.2}`),{name:`Today's way`,c:a,n:P[a].seats.length>3?4:a===`sofa`?3:2,w:s.join(` `),tip:+(!o&&a!==`piano`&&t()<.35)}}var sr=(e,t=0)=>z[e]||or(t),B=new Map;function cr(e,t=0){let n=e<z.length?e:`d`+t;if(B.has(n))return B.get(n);let r=sr(e,t),i={key:n,stage:e,def:r,name:r.name,cargo:r.c,n:r.n,solid:[],items:[],tips:[],ice:[],ducks:[],wet:[],steps:[],par:0},a=3.9+P[r.c].hl,o=4,s=(e,t,n,r)=>{for(let[o,s]of[[-3,t-n/2],[t+n/2,3]])s-o>.05&&i.solid.push({k:e,x:a,z:(o+s)/2,hw:r,hd:(s-o)/2});i.items.push({k:e,x:a,z:t,gap:n})};for(let e of r.w.split(` `)){let t=e[0],[n=0,r=0,c=0]=e.slice(1).split(`,`).map(Number);t===`o`?(a+=n,o+=n/M*1.1):t===`g`?(s(`fence`,n,r,.1),o+=1.3+Math.abs(n)*.5):t===`h`?(s(`hedge`,n,r,.34),a+=.3,o+=3.2):t===`p`?(i.solid.push({k:`post`,x:a,z:n,r:.27}),i.items.push({k:`post`,x:a,z:n}),o+=.8):t===`r`?(i.solid.push({k:`round`,x:a,z:n,r:.95}),i.items.push({k:`round`,x:a,z:n}),o+=1.6):t===`i`?(i.ice.push({x:a,z:n,rx:r,rz:c}),i.items.push({k:`ice`,x:a,z:n,rx:r,rz:c}),o+=1):t===`t`?(s(`arch`,n,.92,.16),i.tips.push({x:a,z:n}),o+=4.2):t===`s`?(i.steps.push({x0:a,x1:a+n+1.8,h:.42}),i.items.push({k:`steps`,x:a,x1:a+n+1.8,h:.42}),a+=n+1.8,o+=(n+1.8)/M*1.2+2.6):t===`d`?(i.ducks.push({x:a}),i.items.push({k:`ducks`,x:a}),o+=2.6):t===`w`&&(i.wet.push({x:a,z:n,r:1.35,p:i.wet.length*2.3}),i.items.push({k:`wet`,x:a,z:n,r:1.35}),o+=1.8)}i.L=a;let c=r.tip?.92:1.8,l=-.5;i.door={x:a,z:l,gap:c,tip:!!r.tip};for(let[e,t]of[[-3,l-c/2],[l+c/2,3]])i.solid.push({k:`house`,x:a,z:(e+t)/2,hw:.14,hd:(t-e)/2});r.tip&&(i.tips.push({x:a,z:l}),o+=4.2),i.X=a+ln+(r.c===`long`?1.2:0),i.goal={x:a+(i.X-a)/2+.35,z:-.95},o+=3.9411764705882355;let u=i.X/2;return i.solid.push({k:`edge`,x:u,z:-3.5,hw:u+1,hd:.5},{k:`edge`,x:u,z:3.5,hw:u+1,hd:.5},{k:`van`,x:-.4,z:0,hw:1,hd:3},{k:`house`,x:i.X+.3,z:0,hw:.3,hd:3},{k:`house`,x:(a+i.X)/2,z:-2.9,hw:(i.X-a)/2,hd:.5}),i.start={x:1.15+F(r.c)/2,z:0},i.par=Math.round(o*1.1),i.pace=P[r.c].pace,B.size>40&&B.clear(),B.set(n,i),i}function V(e,t){for(let n of e.steps)if(t>n.x0&&t<n.x1){let e=Math.min(Math.floor((t-n.x0)/.3)+1,Math.floor((n.x1-t)/.3)+1,3);return n.h*e/3}return 0}var lr=(e,t)=>e.steps.some(e=>t>e.x0-.1&&t<e.x0+.9||t>e.x1-.9&&t<e.x1+.1),ur=(e,t,n)=>e.ice.some(e=>((t-e.x)/e.rx)**2+((n-e.z)/e.rz)**2<1),dr=(e,t)=>(t+e.p)%6.4<2.7,ei=(e,t)=>(t+e.p+1.5)%6.4<4.2,H={pen:0,nx:0,nz:0,t:0};function U(e,t,n,r,i,a,o){let s=e-o.x,c=t-o.z;if(H.pen=0,o.r){let e=-(s*n+c*r),t=-(-s*r+c*n),l=I(e,-i,i),u=I(t,-a,a),d=l-e,f=u-t,p=L(d,f);if(p>=o.r)return 0;if(H.pen=o.r-p,p<1e-6)H.nx=-r,H.nz=n;else{let e=d/p,t=f/p;H.nx=e*n-t*r,H.nz=e*r+t*n}return H.t=l,H.pen}if(Math.abs(s)>o.hw+i+a||Math.abs(c)>o.hd+i+a)return 0;let l=9,u=Math.abs(n),d=Math.abs(r),f=o.hw+i*u+a*d-Math.abs(s);if(f<=0)return 0;l=f,H.nx=Math.sign(s)||1,H.nz=0,H.t=u<.2?I(-(s*n+c*r),-i,i):-i*Math.sign(n*H.nx);let p=o.hd+i*d+a*u-Math.abs(c);if(p<=0)return 0;p<l&&(l=p,H.nx=0,H.nz=Math.sign(c)||1,H.t=d<.2?I(-(s*n+c*r),-i,i):-i*Math.sign(r*H.nz));let m=s*n+c*r,h=i+o.hw*u+o.hd*d-Math.abs(m);if(h<=0)return 0;if(h<l-.001){l=h;let e=Math.sign(m)||1;H.nx=n*e,H.nz=r*e,H.t=-i*e}let g=-s*r+c*n,_=a+o.hw*d+o.hd*u-Math.abs(g);if(_<=0)return 0;if(_<l-.001){l=_;let a=Math.sign(g)||1;H.nx=-r*a,H.nz=n*a;let s=o.x+o.hw*Math.sign(H.nx),c=o.z+o.hd*Math.sign(H.nz);H.t=I((s-e)*n+(c-t)*r,-i,i)}return H.pen=l}function W(e,t,n,r,i,a){let o=Math.cos(r),s=Math.sin(r);for(let r of e.solid)if(U(t,n,o,s,i,a,r)>0)return!0;return!1}function G(e,t,n=N){for(let r of e.solid){if(r.r){let e=t.x-r.x,i=t.z-r.z,a=L(e,i),o=r.r+n-a;o>0&&(t.x+=e/(a||1)*o,t.z+=i/(a||1)*o);continue}let e=t.x-r.x,i=t.z-r.z,a=Math.abs(e)-r.hw,o=Math.abs(i)-r.hd;if(!(a>=n||o>=n)){if(a>0&&o>0){let r=L(a,o);r<n&&(t.x+=Math.sign(e)*a/r*(n-r),t.z+=Math.sign(i)*o/r*(n-r))}else a>o?t.x+=Math.sign(e||1)*(n-a):t.z+=Math.sign(i||1)*(n-o)}}}function ti(e,t,n){return n.x=(e.x+t.x)/2,n.z=(e.z+t.z)/2,n.a=Math.atan2(t.z-e.z,t.x-e.x),n}function ni(e,t,n,r,i,a,o,s){let c=P[e.cargo],l=F(e.cargo),u=L(i,a),d=u>1?1/u:1;i*=d,a*=d,t.run=u>.92&&i*t.vx+a*t.vz>1.2?Math.min(3,(t.run||0)+s):Math.max(0,(t.run||0)-s*6);let f=ur(e,t.x,t.z),p=M*c.pace*(t.run>1.7?1+.32000000000000006*I((t.run-1.7)/.7,0,1):1)*(lr(e,t.x)?.62:1)*(o?.72:1),m=1-Math.exp(-s*(f?1.5:10));t.vx+=(i*p-t.vx)*m,t.vz+=(a*p-t.vz)*m,t.ice=f;let h=n.x-t.x,g=n.z-t.z,_=L(h,g)||1,v=h/_,y=g/_,b=-(t.vx*v+t.vz*y),x=b+(n.vx*v+n.vz*y),S=(_-l)/cn;if(t.pull=t.push=0,S>0&&x>0&&b>0){let e=S>1?b:Math.min(b,x*S);t.vx+=v*e,t.vz+=y*e,t.pull=I(S,0,1)*I(+e,0,1)}else if(S<0&&x<0&&b<0){let e=Math.min(-b,-x*I(-S,0,1));t.vx-=v*e,t.vz-=y*e,t.push=I(-S,0,1)*I(+e,0,1)}t.x+=t.vx*s,t.z+=t.vz*s;let ee=o?c.tip:c.hw;for(let i=0;i<3;i++){G(e,t);let i=(t.x+n.x)/2,a=(t.z+n.z)/2;h=n.x-t.x,g=n.z-t.z,_=L(h,g)||1;let o=-h/_*r,s=-g/_*r,u=!1;for(let n of e.solid){if(U(i,a,o,s,c.hl,ee,n)<=0)continue;u=!0;let e=.5+r*H.t/l,d=1-e,f=H.pen*e/(e*e+d*d);t.x+=H.nx*f,t.z+=H.nz*f;let p=t.vx*H.nx+t.vz*H.nz;if(p<0){let n=Math.min(1,e*1.7);t.vx-=H.nx*p*n,t.vz-=H.nz*p*n,t.run=0}}if(!u)break}return t}function ri(e,t,n,r,i,a){let o=L(r,i),s=o>1?1/o:1,c=1-Math.exp(-a*(ur(e,t.x,t.z)?2:11)),l=sn*(lr(e,t.x)?.7:1),u=P[e.cargo];t.vx+=(r*s*l-t.vx)*c,t.vz+=(i*s*l-t.vz)*c,t.x+=t.vx*a,t.z+=t.vz*a,t.run=t.pull=t.push=0;for(let r=0;r<2;r++){G(e,t);let r=Math.cos(n.a),i=Math.sin(n.a),a=t.x-n.x,o=t.z-n.z,s=a*r+o*i,c=-a*i+o*r,l=Math.abs(s)-u.hl,d=Math.abs(c)-u.hw;if(l<.24&&d<.24){let e=s,a=c;l>d?e=Math.sign(s||1)*(u.hl+N):a=Math.sign(c||1)*(u.hw+N),t.x=n.x+e*r-a*i,t.z=n.z+e*i+a*r}}return t}var K=(e,t,n,r={})=>{let i=F(t)/2*n;return r.x=e.x+Math.cos(e.a)*i,r.z=e.z+Math.sin(e.a)*i,r},ii=class{constructor(e,t,n=()=>{},r=Math.random){this.W=e,this.say=n,this.R=r,this.t=0,this.up=!0,this.p={x:e.start.x,z:0,a:0},this.end={girl:-1,boy:1},this.hold={girl:!1,boy:!1},this.ask={girl:-9,boy:-9},this.tip=0,this.bumps=0,this.woke=0,this.last=new Map,this.v={x:0,z:0,w:0},this.over=!1,this.shake=0,this.fresh=!0,this.quiet=0,this.cats=t.slice(0,e.n).map((e,t)=>({...e,i:t,st:`on`,s:0,t:0,x:0,z:0,w:null,light:dn[e.nature]??1})),this.ducks=e.ducks.map((e,t)=>({x:e.x,u:0,dir:t%2?-1:1,wait:1.5+t*2,q:0,hit:!1}))}get loose(){return this.cats.find(e=>e.st===`out`||e.st===`back`||e.st===`head`||e.st===`held`||e.st===`up`)}get stars(){return Math.max(1,+!this.woke+ +(this.t<=this.W.par)+ +!this.bumps)}zone(e=this.p,t=.75){let n=F(this.W.cargo)/2+t;return this.W.tips.find(t=>Math.abs(e.x-t.x)<n)}home(e=this.p){let t=this.W.goal;return Math.abs(e.x-t.x)<1.25&&Math.abs(e.z-t.z)<1.45}aim(e,t,n,r=this.p){if(this.over)return null;let i=this.W,a=P[i.cargo];if(this.up){let t=this.cats.some(e=>e.st!==`on`);return!this.tip&&this.zone(r)&&!t?{k:`tip`,text:`Tip it`,hot:!0,wait:this.t-this.ask[e]<un}:this.tip&&W(i,r.x,r.z,r.a,a.hl,a.hw)?null:{k:`down`,text:`Put it down`,hot:t||this.home(r)}}if(this.hold[e])return{k:`let`,text:`Let go`};let o=this.cats.find(t=>(t.st===`held`||t.st===`head`)&&t.w===e),s=Math.abs((t-r.x)*Math.cos(r.a)+(n-r.z)*Math.sin(r.a))-a.hl,c=Math.abs(-(t-r.x)*Math.sin(r.a)+(n-r.z)*Math.cos(r.a))-a.hw,l=Math.max(s,c);if(o)return l<1?{k:`back`,i:o.i,text:`Put it back`,hot:!0}:null;let u=null,d=1.15;for(let e of this.cats)if(e.st===`out`){let r=L(e.x-t,e.z-n);r<d&&(d=r,u=e)}if(u)return{k:`pick`,i:u.i,text:`Pick it up`,hot:!0};let f=0,p=1;for(let a of[-1,1]){let o=K(r,i.cargo,a),s=L(o.x-t,o.z-n);s<p&&!(this.hold[R(e)]&&this.end[R(e)]===a)&&(p=s,f=a)}return f?this.cats.find(e=>e.st!==`on`)?{k:`no`,text:`Fetch the cat first`,off:!0}:{k:`hold`,e:f,i:f,text:`Lift`}:null}act(e,t,n){if(this.over)return;this.W;let r=this.cats[n];if(t===`down`&&this.up)return this._down();t===`tip`&&this.up&&!this.tip&&this.zone()?(this.ask[e]=this.t,this.say(`ask`,{w:e}),this.t-this.ask[R(e)]<1.6&&(this.tip=1,this.say(`tip`,{on:1}))):this.up||(t===`hold`&&!this.hold[e]&&!(this.hold[R(e)]&&this.end[R(e)]===n)?(this.hold[e]=!0,this.end[e]=n,this.say(`hold`,{w:e,e:n}),this.hold[R(e)]&&(this.up=!0,this.fresh=!0,this.hold.girl=this.hold.boy=!1,this.quiet=.6,this.say(`up`,{e:this.end.girl}))):t===`let`&&this.hold[e]?(this.hold[e]=!1,this.say(`let`,{w:e})):t===`pick`&&r?.st===`out`?(r.st=`held`,r.w=e,r.t=0,this.say(`pick`,{i:n,w:e})):t===`back`&&(r?.st===`held`||r?.st===`head`)&&r.w===e&&(r.st=`on`,r.s=.25,r.t=0,r.w=null,this.say(`back`,{i:n,w:e})))}_down(){this.up=!1,this.tip=0,this.hold.girl=this.hold.boy=!1;let e=this.p,t=this.home()&&!this.loose;t&&(this.over=!0,this.at=this.t),this.say(`down`,{x:q(e.x),z:q(e.z),a:q(e.a),home:+!!t})}stir(e,t=null){for(let n of this.cats)if(n.st===`on`){let r=P[this.W.cargo].seats[n.i],i=t==null?1:1.15-.5*I(Math.abs(r[0]-t)/1.6,0,1);n.s+=e*i*n.light*P[this.W.cargo].wake}}step(e,t){if(this.over)return;let n=this.W,r=P[n.cargo],i=this.p;this.t+=e,this.quiet=Math.max(0,this.quiet-e);let a=0;if(this.up){let o=this.end.girl<0?t.girl:t.boy,s=this.end.girl<0?t.boy:t.girl,c=i.x,l=i.z,u=i.a;ti(o,s,i);let d=1-Math.exp(-e*14),f=this.v;this.fresh?(f.x=f.z=f.w=0,this.fresh=!1):(f.x+=((i.x-c)/e-f.x)*d,f.z+=((i.z-l)/e-f.z)*d,f.w+=(er(i.a-u)/e-f.w)*d);let p=L(f.x,f.z),m=Math.cos(i.a),h=Math.sin(i.a),g=(this.tip?r.tip:r.hw)+.035;this.tip&&!this.zone(i,.9)&&(this.tip=0,this.say(`tip`,{on:0}));for(let e=0;e<n.solid.length;e++){if(U(i.x,i.z,m,h,r.hl+.035,g,n.solid[e])<=0)continue;let t=this.last.get(e)??-9;if(this.last.set(e,this.t),this.t-t<.6||this.quiet>0)continue;let a=f.x-h*H.t*f.w,o=f.z+m*H.t*f.w,s=-(a*H.nx+o*H.nz);s>.42&&this._bump(e,s,H.t,i.x+m*H.t-H.nx*r.hw*.8,i.z+h*H.t-H.nz*r.hw*.8)}let _=Math.abs(V(n,o.x)-V(n,s.x))/F(n.cargo);a=Math.max(0,p-2.16)*.16+Math.max(0,Math.abs(f.w)-1.25)*.12+_*1.05+(this.tip?.075:0),this.sp=p,this.tilt=_;for(let e of n.wet)if(dr(e,this.t)){let t=I((e.x-i.x)*m+(e.z-i.z)*h,-r.hl,r.hl);L(i.x+m*t-e.x,i.z+h*t-e.z)<e.r&&(a+=.42,this.t-(e.said??-9)>2&&(e.said=this.t,this.say(`wet`,{x:e.x,z:e.z})))}}this.shake=a;for(let n of this.cats)if(n.t+=e,n.st===`on`)n.s=Math.max(0,n.s+(a>.01?a*n.light*r.wake:this.up?-.022:-.36)*e),n.s>=1&&this._wake(n);else if(n.st===`up`)n.t>2.3&&(n.st=`head`,n.t=0,this.say(`head`,{i:n.i,w:n.w}));else if(n.st===`head`)this.up||(n.t=Math.min(n.t,1.5)),n.t>4&&this._off(n,t[n.w]);else if(n.st===`out`&&n.t>16)n.st=`back`,n.t=0,this.say(`home`,{i:n.i});else if(n.st===`back`){let t=i.x-n.x,r=i.z-n.z,a=L(t,r);a<.55?(n.st=`on`,n.s=.3,this.say(`back`,{i:n.i,w:null})):(n.x+=t/a*3.4*e,n.z+=r/a*3.4*e)}for(let n of this.ducks)this._duck(n,e,t)}_bump(e,t,n,r,i){let a=I(t/2.2,0,1);this.bumps++,this.stir(.24+.36*a,n),this.quiet=.35,this.say(`bump`,{q:q(a),x:q(r),z:q(i),at:q(n),k:this.W.solid[e].k,n:this.bumps})}_wake(e){e.st=`up`,e.t=0,e.s=1,this.woke++;let t=P[this.W.cargo].seats[e.i][0]<0?-1:1,n=this.cats.some(t=>t.w&&t!==e&&t.st!==`on`)?j.find(t=>!this.cats.some(n=>n!==e&&n.w===t&&n.st!==`on`))||`girl`:this.end.girl===t?`girl`:`boy`;e.w=n,this.say(`wake`,{i:e.i,w:n})}_off(e,t){let n=null;for(let e=0;e<24&&!n;e++){let r=this.R()*6.283,i=1+e*.02,a=t.x+Math.cos(r)*i,o=t.z+Math.sin(r)*i;this._free(t,a,o)&&(n=[a,o])}e.st=`out`,e.t=0,[e.x,e.z]=n||[t.x,t.z],this.say(`off`,{i:e.i,x:q(e.x),z:q(e.z),w:e.w}),e.w=null}_free(e,t,n){let r=P[this.W.cargo],i=this.p;for(let r=.25;r<=1;r+=.25){let i={x:e.x+(t-e.x)*r,z:e.z+(n-e.z)*r},a=i.x,o=i.z;if(G(this.W,i,.28),L(i.x-a,i.z-o)>.01)return!1}let a=Math.cos(i.a),o=Math.sin(i.a),s=Math.abs((t-i.x)*a+(n-i.z)*o),c=Math.abs(-(t-i.x)*o+(n-i.z)*a);return s>r.hl+.3||c>r.hw+.3}_duck(e,t,n){if(e.wait>0){e.wait-=t,e.on=!1;return}e.on=!0;let r=J(e),i=this.p,a=P[this.W.cargo],o=Math.cos(i.a),s=Math.sin(i.a);e.q=Math.max(0,e.q-t),e.off=Math.max(0,(e.off||0)-t);let c=!1;for(let t=0;t<4&&!e.off;t++){let l=e.x,u=r-e.dir*t*.42;if(Math.abs(u)>3)continue;let d=Math.max(0,Math.abs((l-i.x)*o+(u-i.z)*s)-a.hl),f=Math.max(0,Math.abs(-(l-i.x)*s+(u-i.z)*o)-a.hw);(L(d,f)<.3||!t&&L(d,f)<.55&&(i.z-u)*e.dir>0)&&(c=!0);for(let e of j)L(n[e].x-l,n[e].z-u)<.42&&(c=!0)}c?((e.no=(e.no||0)+t)>3.4&&(e.no=0,e.dir*=-1,e.u=7.4-e.u,e.off=4),e.q<=0&&(e.q=1.15,this.stir(.15),e.hit||(e.hit=!0,this.bumps++),this.say(`quack`,{x:q(e.x),z:q(r)}))):(e.u+=t*.95,e.u>9&&(e.u=0,e.dir*=-1,e.wait=4.5,e.hit=!1,e.no=0))}pack(){let e=this.p;return[q(this.t),+!!this.up,this.tip,q(e.x),q(e.z),q(e.a),this.cats.map(e=>[e.st,q(e.s),q(e.x),q(e.z),e.w,q(e.t)]),this.ducks.map(e=>[q(e.u),e.dir,q(e.wait),+!!e.on,q(e.q)]),this.bumps,this.woke,this.end.girl,+!!this.hold.girl,+!!this.hold.boy,q(this.shake)]}unpack(e){this.t=e[0],this.up=!!e[1],this.tip=e[2],this.up||(this.p.x=e[3],this.p.z=e[4],this.p.a=e[5]),e[6].forEach((e,t)=>{let n=this.cats[t];n&&([n.st,n.s,n.x,n.z,n.w,n.t]=e)}),e[7].forEach((e,t)=>{let n=this.ducks[t];n&&([n.u,n.dir,n.wait,n.on,n.q]=e)}),this.bumps=e[8],this.woke=e[9],this.end.girl=e[10],this.end.boy=-e[10],this.hold.girl=!!e[11],this.hold.boy=!!e[12],this.shake=e[13]}},q=e=>Math.round(e*1e3)/1e3,J=e=>(e.u-3-.7)*e.dir,Y=.25,X=12,Z=new Map;function ai(e){if(Z.has(e.key))return Z.get(e.key);let t=P[e.cargo],n=F(e.cargo)/2,r=Math.ceil(e.X/Y)+1,i=Math.round(6/Y)+1,a=r*i*X,o=new Uint8Array(a),s=new Uint8Array(a),c=new Int32Array(a).fill(1e9),l=(e,t,n)=>(e*i+t)*X+n,u={x:0,z:0},d=(t,n)=>(u.x=t,u.z=n,G(e,u,.26),L(u.x-t,u.z-n)<.012),f=(t,n)=>(u.x=t,u.z=n,G(e,u,.4),L(u.x-t,u.z-n)<.012);for(let a=0;a<r;a++){let r=a*Y,c=e.tips.some(e=>Math.abs(r-e.x)<n+.55),u={solid:e.solid.filter(e=>Math.abs(e.x-r)<(e.r||e.hw)+n+.7)};for(let e=0;e<i;e++)for(let i=0;i<X;i++){let p=-3+e*Y,m=i*Math.PI/X,h=Math.cos(m),g=Math.sin(m);if(d(r+h*n,p+g*n)&&d(r-h*n,p-g*n)&&!W(u,r,p,m,t.hl+.02,(c?t.tip:t.hw)+.05)){let d=l(a,e,i);o[d]=1,!W(u,r,p,m,t.hl+.2,(c?t.tip:t.hw)+.2)&&f(r+h*n,p+g*n)&&f(r-h*n,p-g*n)||(s[d]=c?2:7)}}}let p=[],m=(e,t)=>{e<c[t]&&(c[t]=e,(p[e]||=[]).push(t))};for(let t=0;t<r;t++)for(let n=0;n<i;n++)if(Math.abs(t*Y-e.goal.x)<.5&&Math.abs(-3+n*Y-e.goal.z)<.5)for(let e of[0]){let r=l(t,n,e);o[r]&&m(0,r)}let h=[];for(let e of[-1,0,1])for(let t of[-1,0,1])if(e||t)for(let n of[0,-1,1])h.push([e,t,n,(e&&t?7:5)+(n?3:0)]);h.push([0,0,1,6],[0,0,-1,6]);for(let e=0;e<p.length;e++)for(let t of p[e]||[]){if(c[t]!==e)continue;let n=t%X,a=(t-n)/X,u=a%i,d=(a-u)/i;for(let[a,c,f,p]of h){let h=d+a,g=u+c;if(h<0||g<0||h>=r||g>=i)continue;let _=l(h,g,(n+f+X)%X);o[_]&&m(e+p+s[t],_)}}let g={W:e,nx:r,nz:i,ok:o,far:c,tight:s,M:h,id:l};return Z.size>6&&Z.clear(),Z.set(e.key,g),g}var oi=(e,t,n,r)=>{let i=I(Math.round(t/Y),0,e.nx-1),a=I(Math.round((n+3)/Y),0,e.nz-1),o=(Math.round(r/Math.PI*X)%X+X)%X,s=-1,c=1e9;for(let t=0;t<=2&&s<0;t++)for(let n=-t;n<=t;n++)for(let r=-t;r<=t;r++)for(let l=-Math.min(t,1);l<=Math.min(t,1);l++){let t=i+n,u=a+r;if(t<0||u<0||t>=e.nx||u>=e.nz)continue;let d=e.id(t,u,(o+l+X)%X),f=e.far[d]+(Math.abs(n)+Math.abs(r))*3+Math.abs(l)*3;e.ok[d]&&f<c&&(c=f,s=d)}return s};function si(e,t,n,r=4){let i=oi(e,t.x,t.z,t.a);if(i<0||e.far[i]>=1e9)return null;let a=e.W,o=P[a.cargo],s=n=>{let r=n%X,i=(n-r)/X,a=i%e.nz,o=r*Math.PI/X;for(;o-t.a>Math.PI/2;)o-=Math.PI;for(;o-t.a<-Math.PI/2;)o+=Math.PI;return{x:(i-a)/e.nz*Y,z:-3+a*Y,a:o}},c=s(i),l=i;for(let n=0;n<r&&e.far[i];n++){let r=i%X,l=(i-r)/X,u=l%e.nz,d=(l-u)/e.nz,f=-1,p=e.far[i];for(let[t,n,i,a]of e.M){let o=d+t,s=u+n;if(o<0||s<0||o>=e.nx||s>=e.nz)continue;let c=e.id(o,s,(r+i+X)%X);e.ok[c]&&e.far[c]+a+e.tight[c]<=p&&(p=e.far[c]+a+e.tight[c]-.01,f=c)}if(f<0)break;i=f;let m=s(i),h=!0;if(n)for(let e of[.33,.67]){let n=t.x+(m.x-t.x)*e,r=a.tips.some(e=>Math.abs(n-e.x)<F(a.cargo)/2+.55);W(a,n,t.z+(m.z-t.z)*e,t.a+(m.a-t.a)*e,o.hl,(r?o.tip:o.hw)+.03)&&(h=!1)}if(!h)break;c=m}return n.x=c.x,n.z=c.z,n.a=c.a,n.left=e.far[l],n}var ci=class{constructor(e,t,n=Math.random){this.w=e,this.K=t,this.R=n,this.T={x:0,z:0,a:0},this.o={ix:0,iz:0,hit:null,oops:!1},this.t=0,this.next=0,this.wait=0,this.silly=0,this.sx=this.sz=0,this.rest=!1,this.E={},this.idle=0}think(e,t,n,r){let i=this.o,a=this.K,o=e.W,s=this.w,c=e.end[s];if(i.hit=null,i.oops=!1,i.ix=i.iz=0,this.t+=r,e.over)return i;this.hitT=(this.hitT||0)-r;let l=(e,t=a.late)=>{e&&!e.off&&!e.wait&&this.hitT<=0&&(this.arm=(this.arm||0)+r,this.arm>t+.12&&(this.arm=0,this.hitT=.7,i.hit=e))};if(!e.up)return this._down(e,t,n,i,l,r);let u=e.aim(s,t.x,t.z),d=Math.max(...e.cats.map(e=>e.st===`on`?e.s:0)),f=e.cats.some(e=>e.st!==`on`);if(u?.k===`down`&&(e.home()&&!f||e.cats.some(e=>e.st===`head`||e.st===`out`)||a.calm&&d>a.calm))return(a.lead||f)&&l(u,e.home()?.15:a.late),i;if(u?.k===`tip`&&!(!a.lead&&e.t-e.ask[R(s)]>1.6)&&(l(u),a.lead))return i;let p=!a.lead,m=L(n.vx,n.vz),h;try{h=ai(o)}catch{return i}let g=si(h,e.p,this.T,a.keys?5:4);if(!g)return i;let _=F(o.cargo)/2;li(g,_*c,this.E);let v=this.E.x-t.x,y=this.E.z-t.z;if(p){let e=li(g,-_*c,this.F||={}),i=e.x-n.x,a=e.z-n.z,o=L(i,a)||1,s=m>.3?(n.vx*i+n.vz*a)/(o*m):0;this.idle=m>.3?0:this.idle+r;let l=t.x-n.x,u=t.z-n.z,d=L(l,u)||1,f=d-2*_;m>.3&&s<.15?(v=n.vx*.5-l/d*f*2.2,y=n.vz*.5-u/d*f*2.2):m<=.3&&(this.idle<.35||o>.32&&this.idle<2.2)&&(Math.abs(f)>.12?(v=-l/d*f*2,y=-u/d*f*2):v=y=0)}if(a.lead){for(let t of e.ducks)if(t.on&&Math.abs(t.x-e.p.x)<_+1.1&&g.x>e.p.x&&e.p.x<t.x-.3&&Math.abs(e.p.x-t.x)>_-.2&&(J(t)-e.p.z)*t.dir<2.4)return i;for(let t of o.wet)if(e.p.x<t.x-t.r-.3&&t.x-e.p.x<_+t.r+.5&&ei(t,e.t))return i}let b=L(v,y);if(b<.05)return i;let x=I(b/.3,.35,1);if(a.keys){if(b<.1)return i;let e=Math.round(Math.atan2(y,v)/(Math.PI/4))*Math.PI/4;v=Math.cos(e),y=Math.sin(e),x=1}else v/=b,y/=b;if(a.calm&&(t.run||0)>1.5&&d>.2&&(x=Math.min(x,.8)),L(e.p.x-(this.px??-9),e.p.z-(this.pz??0))>.35)this.px=e.p.x,this.pz=e.p.z,this.still=0;else if(a.lead&&(this.still+=r)>7){this.still=5,this.silly=.7;let e=this.R()*6.283;this.sx=Math.cos(e),this.sz=Math.sin(e),this.next=.7}if((this.next-=r)<0&&(this.next=a.late*(.6+this.R()*.8),this.sx=v*x,this.sz=y*x,this.silly<=0&&this.R()<a.slip)){this.silly=.35+this.R()*.3,i.oops=!0;let e=this.R()*6.283;this.sx=Math.cos(e)*.8,this.sz=Math.sin(e)*.8}return this.silly-=r,i.ix=this.sx*(a.pace||1),i.iz=this.sz*(a.pace||1),i}_down(e,t,n,r,i,a){let o=this.w,s=e.W,c=e.aim(o,t.x,t.z),l=(e,n,i=.1)=>{let o=e-t.x,s=n-t.z,c=L(o,s);if(c>i&&(r.ix=o/c*Math.min(1,c/.3+.25),r.iz=s/c*Math.min(1,c/.3+.25),this.stuck=L(t.vx,t.vz)<.3?(this.stuck||0)+a:0,this.stuck>.4)){let e=this.stuck%2.4<1.2?1:-1,t=r.ix;r.ix=-r.iz*e,r.iz=t*e}return c};if(e.hold[o])return r;if(e.cats.find(e=>(e.st===`held`||e.st===`head`)&&e.w===o))return c?.k===`back`?i(c,.1):l(e.p.x,e.p.z),r;let u=e.cats.filter(e=>e.st===`out`).sort((e,n)=>L(e.x-t.x,e.z-t.z)-L(n.x-t.x,n.z-t.z))[0],d=u&&L(n.x-u.x,n.z-u.z)<L(t.x-u.x,t.z-u.z);if(u&&(!d||e.cats.filter(e=>e.st===`out`).length>1))return c?.k===`pick`?i(c,.1):l(u.x,u.z,.4),r;let f=[-1,1].filter(t=>!(e.hold[R(o)]&&e.end[R(o)]===t)).map(t=>({e:t,...K(e.p,s.cargo,t)})).sort((e,n)=>L(e.x-t.x,e.z-t.z)-L(n.x-t.x,n.z-t.z)),p=f.find(e=>f.length<2||L(n.x-e.x,n.z-e.z)>.5)||f[0];return e.loose?(c?.k!==`no`&&l(p.x,p.z,.3),r):(l(p.x,p.z,.25)<.8&&c?.k===`hold`&&c.e===p.e&&(e.cats.every(e=>e.s<.12)||!this.K.lead)&&(this.K.lead||e.hold[R(o)])&&i(c),r)}},li=(e,t,n)=>(n.x=e.x+Math.cos(e.a)*t,n.z=e.z+Math.sin(e.a)*t,n),ui={sleepy:{name:`Sleepy`,does:[`yawn`,`yawn`,`loaf`,`curl`,`stretch`,`sploot`]},hungry:{name:`Always hungry`,does:[`beg`,`beg`,`groom`,`sit`,`knead`]},brave:{name:`Brave`,does:[`proud`,`sit`,`pounce`,`stretch`,`shake`]},shy:{name:`Shy`,does:[`hide`,`hide`,`loaf`,`groom`,`sit`]},clumsy:{name:`Clumsy`,does:[`trip`,`trip`,`flop`,`sneeze`,`wiggle`,`happy`]},proud:{name:`Proud`,does:[`proud`,`proud`,`groom`,`groom`,`stretch`,`sit`]},cuddly:{name:`Cuddly`,does:[`knead`,`knead`,`flop`,`roll`,`happy`,`loaf`]},curious:{name:`Curious`,does:[`boop`,`idle`,`idle`,`sit`,`wiggle`,`sneeze`]},lively:{name:`Never still`,does:[`tailchase`,`pounce`,`wiggle`,`happy`,`shake`,`roll`]},dreamy:{name:`Dreamy`,does:[`sploot`,`roll`,`idle`,`loaf`,`yawn`]},naughty:{name:`Up to something`,does:[`pounce`,`wiggle`,`shake`,`tailchase`,`boop`,`sit`]},kind:{name:`Kind`,does:[`happy`,`flop`,`knead`,`sit`,`groom`]},bossy:{name:`In charge`,does:[`sit`,`proud`,`sulk`,`groom`,`stretch`]}},di={sock:`a sock`,spoon:`a spoon`,button:`a button`,feather:`a feather`,leaf:`a leaf`,ribbon:`a ribbon`,key:`a key`,cork:`a cork`,pebble:`a pebble`,biscuit:`a biscuit`,bead:`a glass bead`,letter:`a letter`,shell:`a shell`,star:`a paper star`,peg:`a clothes peg`,flower:`a flower`},ea={},Q={};for(let e of`gworty squonch, snosnur bimbus, forunchurunch bibblioff, wubsy blinkus, plumf binkoban, crumbort flapjacques, moofin doobledip, pworsant bonjorp, schnozberry glorbina, splonk gulpo,
bloopo squidgeroo, skrimblo finkle, squeeb splishkin, snorf froth, chompus zorpleton, octoploof shimmywim, woowoo skreemald, pumpo hexabink, nibbula mlem, flibberflap loopadoop, mumbumm towelonius,
zoomba sprongle, moonch novabibble, beepo scritch, splorbit whirlimagoo, floofington fluffanella, pipsqueeb colossaloaf, jinglefritz sequinnifer, clonksalot grrbert, rosabimble lemurmur, marmalorp glorbulon,
jujubop duvetta, hupsie bopkins, wobblegum sweetheart, kerboingo baboing, tadoof luckadoodle, pippalop fwizzwick, zhuzh fandooble, coocooloo spotsquatch, bananabas bowlivia, jungalunga glassandra,
thudley brickolas, ottomanda yawnathan, loofalump quackary, eepsy lullabump, dozabelle groovinda, twinkazonk mochi, mambolini funkelstein, rolliolio wimblemew,
jinglesnoot sleighma, puddingham gingersnoot, mistletoes frostopher,
spudrick burritony, sockrates velcroline, boxworth puddlesworth, glompkin nonnabiscotta, woofert blorbert, elongabeth floatilda,
  peepleton smidgeroo, nubbins crumbelina, wibblet bitsworth, teensabelle dozebud`.split(`,`)){let[t,n]=e.trim().split(/\s+/);Q[t]=n,Q[n]=t}for(let e of`gworty cuddly sock
He knows your footsteps from everyone else's.
He practises looking surprised when you come in.
Once you were late. He sat by the door with one sock until ten.
He would like you to stay in tomorrow as well.

snosnur sleepy peg
He can tell warm laundry from very warm laundry.
He has never once been seen getting into the basket.
A towel went missing in March. It was under him.
He leaves half the basket free now. That half is yours.

bimbus curious button
His favourite programme is the one with the towels.
He once went round with it, in his head only.
When it stops he looks at you until you start it again.
Snosnur gets the laundry. Bimbus gets the show. It works well.

forunchurunch dreamy letter
He always finds the page you were on, and lies on it.
He has slept on two hundred books and finished none.
He likes the ones with maps because they are bigger.
If you read aloud he wakes up, listens, and does not tell you.

wubsy lively feather
He jingles even when he sits still. Nobody knows how.
He hid once. It took you one second, and he was so happy.
The bell came off for a day. He said the jingle himself.
He rings twice when it is you.

squonch kind biscuit
That is just his face.
He gave the last biscuit to Gworty and looked furious about it.
A child once drew him smiling. He sleeps next to that drawing.
He is having a lovely time. He is always having a lovely time.

plumf proud ribbon
The scarf was knitted for a much smaller cat.
He took it off once and nobody recognised him.
In August he moves into the fridge door for a while.
He has put one end of it round you. That is a very big thing.

binkoban kind bead
He started waving in spring and saw no reason to stop.
He has waved at a lamp post, twice, to be polite.
His arm gets tired. Then he uses the other one.
He was only ever waiting for somebody to wave back.

crumbort hungry biscuit
He was golden brown when he arrived. Nobody did that.
He jumps every time the toaster does.
He is scared of ducks and will not say why.
He has decided he would rather be your cat than your breakfast.

moofin sleepy spoon
He is up at five and asleep again by twenty past.
He counts the muffins going in and the muffins coming out.
On Tuesday the numbers were different. He had crumbs on him.
He saves you the one with the most blueberries.

doobledip curious spoon
She fits the medium bowl best. She has checked all of them.
The big bowl is for when she wants to feel small.
She was nearly whisked in once, and would do it again.
If she fits in your hands, she says, then they are a bowl.

pworsant cuddly ribbon
He has forty layers and all of them come off on you.
He only sits on black. On white it does not show.
You brushed him once and got a second cat.
You will never be quite alone again. Check your sleeves.

schnozberry shy leaf
She hides behind the jam, where she cannot be seen at all.
She has a very small voice and uses it for strawberries.
Glorbina asked her to sit on the cake. She thought about it for a week.
She came out from behind the jam today, all by herself, for you.

bonjorp bossy flower
The chair by the window is hers. So is the window.
She has sent back a bowl of milk because of the bowl.
She speaks no French at all and hopes nobody asks.
She has moved over a little on the chair. Do sit down.

splonk proud spoon
The first taste is for flavour. The second is also for flavour.
His soup has one secret ingredient, and it is hair.
He threw his hat on the floor once and then picked it up quickly.
He made something just for you. Say it is good.

glorbina shy star
She holds her breath when somebody lights a candle.
She was sung to by mistake once, and cried a bit.
Nobody knows her real birthday, so she takes every one.
Today is her birthday, she thinks, because you came.

bloopo lively bead
He has never caught one. They do not mind.
He sneezed inside a bubble once. That was a good day.
He thinks the bubbles come to see him.
He let the last one go, so there would be one tomorrow.

skrimblo hungry shell
He waits politely. He has been waiting politely for a year.
The man at the counter calls him sir.
He was given one prawn once and still talks about it.
He brought you half a prawn. You know what that means to him.

squeeb shy shell
You can see her feet. She does not know that.
She says boo very quietly, and then sorry.
When it thunders she makes room behind the curtain for one more.
You may tell her about the feet now. She knew.

snorf sleepy letter
He has never been on a boat. He gets dizzy on rugs.
He keeps a logbook. It says rain, rain, nap, rain.
He would go down with the ship, if the ship were a sofa.
There is a place for you in the crew. You would be the pillow.

finkle dreamy leaf
He went out for five minutes on Thursday and came back on Friday.
He knows every hedge by its first name.
He was never lost. He was seeing how it would go.
He takes the short way when he hears you are at home.

chompus naughty sock
Only the left ones. He is not a thief, he is a collector.
He growls at socks to let them know who he is.
He gave one back when you were sad. It was very wet.
All thirty of them are in one place. He would like you to see it.

octoploof cuddly bead
He has eight arms on his head and hugs with none of them.
He holds on to somebody's tail while he sleeps.
He is not afraid of the dark. He is afraid of the dark alone.
He counted his friends and ran out of arms. Then he counted you.

shimmywim dreamy pebble
She knows one song, and it is the tap.
On quiet nights the pipes sing back.
She waved goodbye to the bathwater once, and meant it.
She hums your name now. It goes up at the end.

woowoo shy feather
He says sorry when he walks through you.
He practises scaring people on a chair. The chair is fine.
He heard a noise in the night once, and it was him.
He floats a little higher when you come in.

blinkus shy button
He is on the sofa. No, there.
He has been sat on eleven times and forgives everybody.
If he closes his eyes he is gone, so he winks.
He keeps one eye open so that you can find him.

pumpo dreamy leaf
He was picked by accident, with two pumpkins and a marrow.
He grows a little when it rains. We measured.
In November he gets quiet and is allowed on the bed.
He has put down roots here. Not real ones. One real one.

nibbula proud ribbon
He rises at midnight, eats, and goes back to bed.
He bit somebody once. It was a pillow and he apologised.
He sleeps in a shoebox, with the lid on, for the drama.
He asked whether he may come in. You said yes a long time ago.

flibberflap naughty feather
Everything is better upside down, especially dinner.
The curtains used to be longer.
He can fly for the length of one sofa.
He would like you to know that you look nice upside down.

hexabink curious spoon
Three times to the left, and then she drinks it.
Her spells work, but only the ones for soup.
She turned a prince into a frog once and it was a frog to begin with.
She made a potion so that you stay. It is mostly gravy.

mumbumm shy letter
He starts at the bathroom and ends at the front door.
Underneath he is a different colour. He will not say which.
He came undone in a revolving door once.
He wrapped something for you. It is very well wrapped. It is a cork.

skreemald dreamy bead
She has one song for the moon and one for when it is cloudy.
The neighbours thought it was the wind, and asked it to come back.
She wanted to be frightening, for about a day.
The moon has never answered. You did. She prefers you.

zoomba lively star
Twice round the table, over the sofa, and goodnight.
He has a best time and nobody knows what it is.
He ran so fast once that he met himself in the hallway.
He slows down on the last corner, so that you can catch him.

moonch dreamy pebble
He saves half of his biscuit so that it looks like the moon.
When it is a thin moon he worries that it is not eating.
He tried to give it milk. The windowsill is still sticky.
He asked if you two can live there with him. There is room.

beepo curious button
Beep, he says. Beep beep. Then the soup is ready.
He thinks the microwave is his uncle.
He once beeped before it did, and was very embarrassed.
He has a special beep for you. It is one tone higher.

splorbit dreamy bead
Three circles for the floor, five for a cushion, nine for your lap.
He gets sad if you interrupt him on eight.
He says he is not going round. We are.
He only does one small circle now, and then he trusts you.

zorpleton curious sock
He came a very long way and he is here for the socks.
He reports home every evening, into a shoe.
They asked him what people are like. He sent them a sock.
His ship is mended. He told them it is not.

floofington brave star
He salutes aeroplanes, birds, and one very high balloon.
The helmet keeps the space out.
He floated once. It was a duvet, but he floated.
Mission report: found the two of you. Will stay.

novabibble curious bead
She has caught the light four hundred times and never once kept it.
She looked behind the wall to see where it goes.
There is a spot under the bed where she stores the dark.
She knows it is your torch. She has always known. Again, please.

gulpo hungry cork
He is never full. He is only between meals.
He ate a balloon once and it was a nervous afternoon.
He has rings because he goes round and round the kitchen.
There was one biscuit left, and he left it. For you.

fluffanella proud ribbon
There is a smaller cat in there somewhere.
She walks past mirrors slowly, and then again.
The brush is called Gerald.
You may use Gerald. Nobody else may use Gerald.

pipsqueeb kind button
The smallest cat is Pipsqueeb. He has not noticed.
He tells the others when it is bedtime, and tucks in their tails.
He stood up to a pigeon for somebody bigger than him.
He sat next to you today. He thinks you are very small.

jinglefritz clumsy bead
The left side tells jokes. The right side laughs.
He fell over his own shoes before he had shoes.
He was sad once and it only showed on one side.
Both sides agree about you.

clonksalot brave key
Nobody has got past the bottom stair. Nobody has tried.
He clonks when he breathes.
He fought a hoover for an hour. It was switched off.
He swore an oath to you. It was long, and there was a sneeze in it.

rosabimble dreamy flower
She sleeps in the tulips and wakes up in the roses.
Bees land on her and are too polite to say anything.
She was watered by accident and grew two centimetres.
She picked a flower for you, with the pot.

mlem proud cork
He has a glass for water and a glass for looking at.
He says mlem before he drinks. It is his own word.
He drank from a puddle once, in 2019. We do not talk about it.
He held his good glass out to you. Careful. Two paws.

marmalorp kind key
She has a throne, and it is whoever is warmest.
All her laws are about supper.
She gave away her crown for a day, and then it itched to be alone.
You have been made a duke. Or a duchess. She will find out.

glorbulon sleepy feather
He rules from twelve until about a quarter past.
He roared once. It was a yawn that went well.
The sunny spot moves. He sends somebody to move him.
Half the kingdom is yours. It is the half with the sofa.

jujubop lively star
You smooth the sheet. He is already in it.
There is a lump in the bed, and the lump is purring.
He thinks making the bed is a game you invented for him.
He made the bed himself today. It is a heap. He is so proud.

sprongle lively key
He opens doors by arriving at them.
He went ding against a radiator once and liked it.
He tried to be quiet for your birthday and shook all over.
When you come home he bounces so high that he sees you twice.

hupsie bossy cork
One, two, and lie down. Very good. Again.
He blows a whistle that he does not have.
He ran a marathon in his sleep and was tired all day.
He says you are the best on his team. The team is you two.

wobblegum cuddly button
It takes two people to get him off a jumper.
He stretched across a doorway once, and everybody came home late.
He was stuck to the wrong bus for one stop.
He is not stuck to you. He could let go whenever he wants.

kerboingo clumsy bead
He does not jump far. He just does not stop.
He knocked at the window from the outside once. Second floor.
He says sorry in the air, to save time.
He aimed for your lap from the kitchen and got it exactly.

baboing silly cork
All the stairs, and then a few that were not there.
He says his own name when he lands.
He has a dent from a lamp, and the lamp has one from him.
He sat still for a whole minute with you. Then he checked it was real.

tadoof curious letter
Is this your card? It is a receipt. But is it yours?
He once found a card that nobody had lost.
He practises surprise in front of the mirror, and it works each time.
He pulled something out from behind your ear. It was his paw.

pippalop hungry biscuit
Left pocket, right pocket, inside pocket, sleeve.
She was in the coat for a whole trip to the dentist.
She put a treat back once, for later, for you.
Your coat was always warm because of her. Now you know.

zhuzh proud ribbon
He waits at the top of the stairs until it goes quiet.
He owns one bow tie and has forty ways of wearing it.
He came down while nobody was looking once. He went back up.
He comes down for you even in the morning, with his fur like that.

fwizzwick naughty sock
Nothing in the paws. Nothing up the sleeve. Nothing on your left foot.
He made himself disappear and could not find his way back.
Somewhere there is a drawer with all of them in it. It hums.
He made one reappear. It is not yours, but he tried so hard.

coocooloo kind feather
The birds tell him everything. It is mostly about bread.
He built a nest and waited to see who would come.
One bird moved in. She says his ears are the best spot in town.
There is room in the nest for two more. He measured you both.

fandooble proud cork
The plates stayed. The cups did not. He bowed anyway.
He sawed a sausage in half and never put it back together.
The monocle has no glass in it. That is the trick.
For his last trick he will need two people. And a blanket. And no audience.

spotsquatch naughty leaf
Nobody else may have the top of the fridge. Nobody has asked.
He knows all the squirrels and has notes on them.
He slid down the front of the fridge once, slowly, looking at you.
He climbed down for you. All the way. In the daytime.

loopadoop lively leaf
She can hang by one paw and wave with three.
The curtain rail has given up.
She crossed the room without touching the floor. There was jam on it.
She let go because you were underneath. She knew you would be.

grrbert brave button
Grr, he says, from behind your left leg.
He is a tiger. It says so on his birth certificate, in crayon.
The hoover broke once and he carried himself like a hero.
He would fight anything for you, as long as he can stand behind you.

lemurmur dreamy pebble
She opens her arms and the sun comes in.
On cloudy days she sits in front of the oven, just the same.
Somebody thought she wanted a hug. She did not. Then she did.
She keeps her arms open a bit longer when it is you.

bananabas clumsy leaf
It was a trick. The falling was the trick.
He has slipped on ice, on soap, and on nothing.
He sat down on purpose once, and nobody believed him.
You laughed so nicely that he did it again. And again.

jungalunga brave leaf
She types better than you do. Her book is called hjjjjjk.
She sent an email to your boss once and it went well.
She drinks from the plant pot, like in the old days.
She walked across the keys today and it said your name. Nearly.

thudley sleepy pebble
He does not lie down. He lands.
The people downstairs send their best wishes.
He tried it softly once and it took forty minutes.
He puts his head on your foot. You live here now.

ottomanda kind button
She has had three heads on her at once, and one was a dog's.
Please do not fluff her up. Well. Once.
She has a zip, but it is only drawn on.
She heard everything that you two said on that sofa, and she keeps it.

brickolas bossy peg
You may have the edges.
Four people tried. Two of them slept on the floor.
He rolled over in April, and everybody remembers where they were.
He made a gap in the middle. It is exactly as wide as you.

bibblioff curious letter
He has read the middle of everything.
He turns pages with his face.
He is writing a book of his own. So far it is a paw print.
You are in it. Page one. It says: warm.

flapjacques cuddly spoon
There are four of him, one on top of the other. They get along.
The butter has never melted. He checks.
He flipped himself once, and landed on the wrong side.
Put your feet under him. Go on. That is what he is for.

colossaloaf kind biscuit
The little one is called Crumb. She picked him, not the other way round.
He has not moved since Tuesday, because she is asleep.
He holds in his sneezes until she is awake.
You may lean on him as well. He has a whole other side.

squidgeroo naughty shell
Nobody can hold him. Nobody can hold the soap either.
He smells wonderful and knows it.
He slid from the bath to the front door and signed for a parcel.
He gave you the soap back. It has a bite out of it. With love.

loofalump cuddly shell
He is twice as heavy on Sundays.
If you hug him, stand in the shower.
He soaked up a whole puddle so that nobody would slip.
He cried at a film once. It took two days to dry him.

quackary kind bead
His friend is called Kevin. Kevin is a duck.
Kevin goes first, to see if it is warm.
Kevin was lost for an hour. We do not leave the plug out any more.
Kevin likes you. Kevin does not like many people.

splishkin proud flower
The cap has flowers on it because she is on holiday.
She takes four baths a day and complains about all of them.
Her ears got wet in 2021. She has written a letter.
She let you hold the cap. Both hands, dear.

towelonius sleepy peg
He was somewhere underneath, and now it is his.
There is a hook in the bathroom with his name on it.
He dried a wet kitten once and pretended it was an accident.
He gave you the towel. It is damp. It is the thought.

froth proud letter
It was a dark night, the sink was full, and there was a fork.
In the story the fork gets bigger every year.
His beard is foam. If you blow, there is a small chin.
The story has a new ending. Somebody comes and pulls the plug, and it is you.

yawnathan sleepy cork
You are going to yawn in a moment. There it is.
He made a whole bus fall asleep once. The driver was fine.
He starts a sentence and then
He stayed awake a whole evening because you were telling him something.

eepsy sleepy sock
Halfway up is also a place, he says.
He has a small pillow on step seven.
Once he made it to the top, looked round, and went back to step seven.
Step eight is free. It is a good step. He would like you to have it.

lullabump sleepy star
Good night, she says. It is four in the afternoon.
She says good night to every chair as well.
She was awake at midnight once, by accident. It was very dark, she says.
She waits for you now, before she closes the second eye.

dozabelle bossy ribbon
Not that dark. A little darker. There.
She can hear you thinking, and would you mind.
Her mask has eyes on it, so people think she is listening.
She pushed the mask up for you. Hello, she said. Then she slept.

duvetta naughty peg
It was a double blanket. It is a single cat.
You have one corner. She knows about the corner.
In the night she takes the corner.
She put it over you at four o'clock, all of it, and froze a little.

twinkazonk dreamy star
Zzzonk, and then a small whistle.
A family three doors down cannot sleep without it.
When she dreams, one ear lights up. The left one is for good dreams.
Both ears were on last night. You were both there, she says.

mambolini lively peg
One, two, spin cycle.
He has hips. Nobody knows where he got them.
He danced with a coat stand once and they were very good together.
Give him your hand. No, the other one. Now go round.

bopkins silly button
It is a bop. You go down, and then up.
He tried a second move in June. It was the first one again.
He was asked to stop at a wedding, and then asked to start again.
He taught it to you both. You are nearly as good.

groovinda proud bead
She has never taken the glasses off. She has bumped into things.
The radio plays what she likes because she sits on the button.
She said one word in 1998 and it was yeah.
She lifted the glasses a little when you came in. Yeah, she said.

scritch naughty cork
The sofa is not broken. It is a remix.
He requests songs from himself.
He played one slow song by mistake, and saw you two, and left it on.
He plays it every evening now. He says it is stuck.

sequinnifer proud star
There is one sunny spot, and there is no queue.
She leaves a small shiny trail, like a very fancy snail.
Somebody mistook her for the ceiling lamp and made a wish.
It came true, she says. You two came in.

funkelstein cuddly feather
He used to be a small cat with small hair.
There are three pens in there, and somebody's lunch.
A bird asked how much it is per month.
You can put your whole face in it. It is very quiet in there.

rolliolio sleepy pebble
He goes to bed in the bedroom and gets up in the kitchen.
The floor is not quite level. He found that out.
He rolled into a bowling alley once and got a strike.
He always ends up against your feet. The floor does that, he says.

wimblemew lively sock
You throw it. He has it. Now it is an egg.
He argues with the ball.
Forty love, he says. He does not know what it means, but he likes the end.
He brought it and did not sit on it. He put it in your hand.

bowlivia naughty cork
She looks at you the whole time while she does it.
On Monday it was the blue one. She keeps a list.
There was a day without glasses once. She pushed a plant.
She stopped a glass from falling today, and was shocked at herself.

luckadoodle kind leaf
He finds four-leaf clovers and eats them, just to be sure.
Toast lands butter side up for him.
He lost something once, and it was the hiccups.
He used up a lot of luck on finding you. He says it was cheap.

glassandra proud bead
There is a small storm inside her, and it is always sunset.
She rolls her eyes and then the rest.
She is not breakable. She just likes to be carried like that.
If you hold her up to the window you can both see yourselves, very small.

whirlimagoo silly feather
Once for luck, once for fun, and once because of the first two.
He lifted off for a second and has told everyone.
He was the fan in your room all summer. You never said thank you.
He remembered why. It was to see you from every side.

mochi sleepy flower
The machine was not built to catch him. It was built around him.
He has opened one eye since 1926, and it was for cake.
In his dream there is an arcade, and two people, and all of the cats.
He is awake now. He just did not want it to stop.

sweetheart cuddly letter
She measured the gap between you. It is one cat wide.
If one of you gets up, she looks at the place and then at you.
She was made when two hands touched. She does not remember more than that.
She is not a cat that you caught. She is one that you made.

jinglesnoot naughty bead
Every night one bauble goes. Every morning he looks very calm.
There are eleven baubles and a carrot in the airing cupboard.
He landed on a roof once. It was the shed, but still.
He hung one bauble back up. It is the one with you two in it.

puddingham hungry spoon
He was small in October.
He was set on fire once and quite enjoyed the applause.
There is a coin in him somewhere. He will not be poked.
There is always a second portion, he says. He means of him.

mistletoes cuddly ribbon
She has been standing there for an hour. Take your time.
She has stopped two arguments and one postman.
If nobody comes, she kisses the door frame.
She moves closer when you are both in the kitchen. She has a plan.

sleighma brave peg
First the blanket goes to the sofa. Then it goes to the other sofa.
She pulled a whole bed once, with somebody in it, for two centimetres.
She howls at the snow plough. It howls back.
There are two places on the blanket. Hold on.

gingersnoot shy button
Her house is made of the same thing as her. She finds that a bit much.
One of her feet is missing a crumb. She does not say who.
She smells of Christmas until about the end of March.
She sat down right next to your cup today. That is trust.

frostopher shy pebble
He sits by the freezer and hopes that you want peas.
All of his snowflakes are different. He checked. It took a year.
He came in once with the heating on, to say hello. He was small after that.
He melts a little when he sees you. It is fine. It is only the corners.

spudrick sleepy pebble
He was in the drawer for a whole winter. He calls it a holiday.
Somebody nearly peeled him once. They still send a card.
He has a small green shoot. He waters it when he thinks you are out.
He moved to the drawer next to your bed. For the view, he says.

burritony cuddly ribbon
He got wrapped up once, for five minutes. That was in spring.
Stairs are the quickest part of his day.
He was unwrapped for the wash. He did not speak until he was back in.
There is room for one of your hands in there. Only yours.

sockrates clumsy sock
He asks a lot of questions. Most of them are about the other sock.
He can hop up a whole staircase. Down is still in planning.
He took it off one evening. He has feet. We agreed not to mention it.
He found the other sock. It is on your pillow.

velcroline kind spoon
She went to the shops for nothing. She came back with eleven things.
She has been looking for the remote. It is on her back.
In autumn she is mostly leaves.
There is a photo of you in there. She knows that one is there.

boxworth shy key
He bought a big house once. He lives in the box it came with.
He has cut a window. It looks out at the inside of another box.
When it rains he sits in the middle and says nothing for hours.
He wrote a name on the lid. It is his, and under it is yours.

puddlesworth dreamy cork
He sat down in a hurry once and had to be collected with a spoon.
He fits into any bowl. He has a list of the ones he liked.
On hot days he is mostly in the kitchen, and also a little in the hall.
In your lap he keeps his shape. He is not sure how.

glompkin cuddly bead
He says hello for as long as you let him.
He hugged a lamp post for a whole evening. It was new in the street.
He cannot wave. He tried, and somebody was in his arms.
He let go of you once, to fetch a blanket for two.

nonnabiscotta bossy biscuit
She has knitted something for you. It has four sleeves. It is for later.
You have eaten, you say. She asks what. Then she cooks.
She knows everybody's name and uses your cousin's.
There is a chair in her kitchen that nobody may sit on. It is yours.

woofert lively leaf
He fetches. He sits. He gives a paw. Nobody taught him.
The postman has asked twice what he is.
He saw his reflection once and thought it was a very nice cat.
He waits at the door at five. You come at six. He knows.

blorbert hungry letter
He sat down in May. The floor still talks about it.
He is on a diet. He eats it after dinner.
He once moved over a little so that somebody could sit. The sofa is in the garden now.
The whole of him leans on you a little. He is being careful.

elongabeth proud feather
She is in the hall. She is also in the kitchen.
Her tail hears about things a day later.
She got the hiccups in April. They came out in June.
She can hug you from both sides of the door.

floatilda curious shell
She went out for some air and came back with it.
Indoors she is held on to with a spoon.
She has seen the top of the wardrobe. She says it needs doing.
Every night she lets a little out so that she lands next to you.

peepleton curious feather
He says peep. It is about everything.
A duck once turned round for him. They are still in touch.
Smidgeroo was there before him. Or after him. They have stopped asking.
At night he says it one last time, quietly, into your sleeve.

nubbins brave pebble
He jumped onto the first step. It took the morning.
He asked for longer legs. He got a biscuit and forgot.
When he wags his tail, it is hard to be sure.
He ran all the way to you. From the other cushion.

smidgeroo shy flower
She has one spot. She did not have the heart to ask for more.
On Sundays she stays out of the kitchen.
Somebody looked at her and got out the salt. She is over it now.
She only shows her spot to people she trusts. It is on her back. You have seen it.

wibblet clumsy button
He fell off the carpet.
He has never seen a straight picture. He says they all lean.
Bitsworth walks next to him, on the side he falls to.
When he leans on you, that is on purpose.

crumbelina hungry biscuit
She was found under the oven. She had been living well.
Everything that falls down is hers. She has read the rules.
She knows the two of you by your socks.
She has never looked further up than your knee. She thinks you are very tall and very nice.

teensabelle proud ribbon
The bow was a present. She was the wrapping.
When it is windy, she has to be held by the feet.
She takes it off to sleep. Then nobody can find her.
She said you may wear it once. Only at home, and only for a minute.

bitsworth kind sock
His paws came first. The rest was sent on later.
He tried to pick up a pea. There were a lot of peas in the end.
You always hear him coming. He thinks he is sneaking.
He puts one paw on your hand. Then your hand is gone and it is warm.

dozebud sleepy key
She has been here for a week. She will be told when she wakes up.
She walks in her sleep, and she is good at it.
She once opened both eyes. Somebody took a photo. It is blurred.
She dreams of a place with two people in it. She woke up and it was here.`.split(/\n\s*\n/)){let[t,...n]=e.trim().split(`
`).map(e=>e.trim()),[r,i,a]=t.split(` `);ea[r]={id:r,nature:i===`silly`?`clumsy`:i,thing:a,friend:Q[r],tale:n}}var ta=[2,3,4,5],na=[{cat:`jinglesnoot`},{hats:[`santa`,`antlers`],wear:{girl:`santa`,boy:`antlers`}},{tokens:30},{cat:`mistletoes`,tokens:10,big:1},{cat:`gingersnoot`,hats:[`elf`],tokens:20,big:1},{tickets:60},{cat:`puddingham`},{tokens:20},{hats:[`starhat`]},{tickets:80},{cat:`sleighma`,big:1},{tokens:25,tickets:60,big:1},{thing:`stocking`},{tokens:20},{tickets:100},{tokens:25},{cat:`frostopher`,tickets:100,big:1}],$={x:6.4,z:-1.6,r:1.05,h:3.4},ra=[[-.52,1.24],[.5,1.2],[-1.3,.72],[1.32,.66],[-1.42,-.36],[1.46,-.42]].map(([e,t])=>({x:$.x+e,z:$.z+t})),ia={x:$.x+.15,z:$.z+2.2,side:.66},aa={x:-64.4,z:4.2,r:.72},oa=[{...aa,reach:1.45},{x:-70.7,z:-1.6,reach:1.7},{x:-49.3,z:-1.6,reach:1.7}],sa={stocking:{name:`Sleepy Stocking`,text:`A cat bed. It is by the tree.`,x:$.x+2.05,z:$.z-.75,ry:-.35}};export{et as $,lt as A,at as B,V as C,b as Ct,ri as D,F as E,tn as F,an as G,en as H,ct as I,O as J,de as K,nt as L,dt as M,ot as N,dr as O,st as P,A as Q,on as R,K as S,i as St,ai as T,nn as U,ut as V,rn as W,te as X,re as Y,le as Z,z as _,a as _t,oa as a,ne as at,ni as b,r as bt,ui as c,t as ct,di as d,x as dt,ee as et,P as f,_ as ft,nr as g,d as gt,ii as h,p as ht,na as i,se as it,rt as j,ir as k,ea as l,v as lt,ci as m,f as mt,ia as n,tt as nt,sa as o,D as ot,tr as p,h as pt,k as q,ra as r,w as rt,$ as s,ce as st,aa as t,S as tt,ta as u,n as ut,j as v,g as vt,cr as w,J as x,o as xt,ti as y,m as yt,it as z};