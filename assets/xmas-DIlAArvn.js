import{t as e}from"./catalog-D5pSOH_F.js";var t=.5,n={x:-5.5,i0:1,i1:4,j1:2},r={x:-4,z:-4.56,i0:5,i1:6,j0:0,j1:1,free:3},i={x:.25,w:3.9,y:1.02,h:1.92},a={x:6,z:-4.38,w:1.6,d:1.2,i0:24,i1:27,j0:0,j1:3,solid:1},o=1.92,s=Math.PI,c=[`curl`,`sleep`,`curl`,`loaf`],l=[`loaf`,`curl`,`sit`,`groom`,`yawn`],u=[`sit`,`loaf`,`groom`],d=[[`cats`,`Cats`],[`seats`,`Seats`],[`tables`,`Tables`],[`things`,`Things`],[`lamps`,`Lamps`],[`walls`,`Walls`],[`floors`,`Floors`]],f=[{id:`box`,kind:`cats`,name:`Cardboard Box`,cost:25,lv:1,pts:1,w:2,d:2,h:.42,desc:`One cat fits. Two cats also fit.`,cats:[{x:-.19,z:0,rim:.33,front:.3,ry:0,p:[`inbox`],t:[14,32],fav:3},{x:.19,z:0,rim:.33,front:.3,ry:0,p:[`inbox`],t:[12,26],fav:2}]},{id:`nest`,kind:`cats`,name:`Knitted Cat Bed`,cost:30,lv:1,pts:1,w:2,d:2,h:.28,desc:`Round, soft and always taken.`,cats:[{x:0,z:0,y:.13,ry:.3,p:c,t:[22,50],fav:2}]},{id:`bowl`,kind:`cats`,name:`Food Bowl`,cost:30,lv:1,pts:1,w:1,d:1,h:.14,use:`bowl`,desc:`Fill it and see who comes running.`},{id:`bag`,kind:`cats`,name:`Big Paper Bag`,cost:35,lv:1,pts:1,w:2,d:2,h:.6,desc:`It came with something in it. Nobody remembers what.`,cats:[{x:0,z:.06,y:.025,ry:0,p:[`hide`,`loaf`],t:[12,28],fav:2}]},{id:`post`,kind:`cats`,name:`Scratching Post`,cost:40,lv:1,pts:1,w:1,d:2,h:.98,desc:`Better this than the sofa.`,cats:[{x:0,z:.02,y:.055,ry:s,p:[`scratch`],t:[5,9],fav:2}]},{id:`milk`,kind:`cats`,name:`Milk Saucer`,cost:45,lv:2,pts:1,w:1,d:1,h:.1,desc:`Fresh milk, all day.`,cats:[{x:0,z:.46,y:0,ry:s,p:[`drink`],t:[6,11],out:1,fav:1.4},{x:.46,z:0,y:0,ry:-s/2,p:[`drink`],t:[6,11],out:1}]},{id:`mouse`,kind:`cats`,name:`Toy Mouse`,cost:60,lv:2,pts:1,w:1,d:1,h:.2,use:`mouse`,desc:`Wind it up and let it go.`},{id:`basket`,kind:`cats`,name:`Laundry Basket`,cost:90,lv:2,pts:1,w:2,d:2,h:.5,desc:`Clean and warm, until a cat gets in.`,cats:[{x:0,z:0,rim:.46,front:.31,ry:0,p:[`inbox`,`curl`],t:[16,36],fav:2.4}]},{id:`tunnel`,kind:`cats`,name:`Play Tunnel`,cost:120,lv:3,pts:2,w:4,d:2,h:.66,desc:`In at one end, out at the other.`,cats:[{x:.74,z:0,y:.04,ry:s/2,p:[`hide`,`loaf`],t:[8,18],thru:-1,fav:1.6},{x:-.74,z:0,y:.04,ry:-s/2,p:[`loaf`,`hide`],t:[8,18],thru:1}]},{id:`radiator`,kind:`cats`,name:`Warm Radiator`,cost:150,lv:3,pts:2,w:3,d:1,h:.74,desc:`The best seat in winter.`,cats:[{x:-.34,z:0,y:.75,ry:.1,p:[`loaf`,`curl`,`sleep`],t:[24,50],fav:2},{x:.34,z:0,y:.75,ry:-.1,p:[`loaf`,`curl`,`sleep`],t:[24,50]}]},{id:`hammock`,kind:`cats`,name:`Cat Hammock`,cost:180,lv:4,pts:2,w:3,d:2,h:.72,desc:`Swings a little with every breath.`,cats:[{x:0,z:0,y:.37,ry:s/2,p:[`curl`,`sleep`],t:[26,55],fav:2}]},{id:`tree`,kind:`cats`,name:`Cat Tree`,cost:240,lv:4,pts:2,w:2,d:2,h:1.8,desc:`Whoever sits on top is in charge.`,cats:[{x:.22,z:.2,y:.64,ry:.3,p:l,t:[14,34]},{x:-.24,z:.08,y:1.16,ry:-.2,p:l,t:[14,34]},{x:.06,z:-.18,y:1.72,ry:.1,p:[`proud`,`loaf`,`curl`,`proud`],t:[18,40],fav:2}]},{id:`windowseat`,kind:`cats`,name:`Window Seat`,cost:280,lv:5,pts:2,w:6,d:2,h:.62,use:`sit`,desc:`Room for two and a row of cats.`,seats:[{x:-.42,z:.12,y:.5,ry:0},{x:.42,z:.12,y:.5,ry:0}],cats:[{x:-1.1,z:-.08,y:.52,ry:.4,p:l,t:[16,40]},{x:1.1,z:-.08,y:.52,ry:s-.3,p:[`loaf`,`sit`,`curl`],t:[16,40],fav:1.4},{x:0,z:-.2,y:.52,ry:-.2,p:c,t:[16,40]}]},{id:`sofa`,kind:`seats`,name:`Small Sofa`,cost:90,lv:1,pts:2,w:4,d:2,h:.92,use:`sit`,desc:`Two people, side by side.`,seats:[{x:-.4,z:.16,y:.47,ry:0},{x:.4,z:.16,y:.47,ry:0}],cats:[{x:-.4,z:.06,y:.48,ry:.25,p:l,t:[16,40],seat:0},{x:.4,z:.06,y:.48,ry:-.25,p:l,t:[16,40],seat:1},{x:.02,z:-.33,y:.9,ry:.1,p:[`loaf`,`sit`,`loaf`],t:[14,30]}]},{id:`cushion`,kind:`seats`,name:`Floor Cushion`,cost:40,lv:1,pts:1,w:2,d:2,h:.2,use:`sit`,desc:`For sitting, or for being sat on by a cat.`,seats:[{x:0,z:.16,y:.18,ry:0}],cats:[{x:0,z:0,y:.185,ry:-.3,p:l,t:[16,40],seat:0}]},{id:`bean`,kind:`seats`,name:`Bean Bag`,cost:110,lv:2,pts:1,w:2,d:2,h:.7,use:`sit`,desc:`Easy to sit down in. Hard to get out of.`,seats:[{x:0,z:.22,y:.34,ry:0}],cats:[{x:0,z:.06,y:.44,ry:.2,p:c,t:[18,44],seat:0,fav:1.4}]},{id:`chair`,kind:`seats`,name:`Reading Chair`,cost:160,lv:3,pts:2,w:2,d:2,h:1.02,use:`sit`,desc:`High back, deep seat, one good book.`,seats:[{x:0,z:.18,y:.47,ry:0}],cats:[{x:0,z:.08,y:.48,ry:.2,p:c,t:[18,44],seat:0}]},{id:`tent`,kind:`seats`,name:`Blanket Tent`,cost:380,lv:5,pts:3,w:4,d:4,h:1.7,use:`sit`,desc:`Everything is better in a tent.`,seats:[{x:-.38,z:.22,y:.17,ry:0},{x:.38,z:.22,y:.17,ry:0}],cats:[{x:0,z:-.1,y:.17,ry:.1,p:c,t:[20,48],fav:1.6},{x:.2,z:1.2,y:0,ry:-.3,p:[`flop`,`loaf`,`sploot`],t:[10,24],out:1}]},{id:`longsofa`,kind:`seats`,name:`Big Soft Sofa`,cost:460,lv:5,pts:3,w:6,d:2,h:.96,use:`sit`,desc:`Long enough for everybody.`,seats:[{x:-.42,z:.16,y:.47,ry:0},{x:.42,z:.16,y:.47,ry:0}],cats:[{x:-1.05,z:.06,y:.48,ry:.4,p:c,t:[18,44]},{x:1.05,z:.06,y:.48,ry:-.4,p:l,t:[18,44]},{x:-.42,z:.06,y:.48,ry:.1,p:l,t:[14,30],seat:0},{x:.5,z:-.35,y:.94,ry:-.1,p:[`loaf`,`sit`],t:[14,30]}]},{id:`kotatsu`,kind:`seats`,name:`Kotatsu`,cost:540,lv:6,pts:3,w:4,d:4,h:.52,use:`sit`,desc:`A warm table with a blanket. You will not want to get up.`,top:.5,topCells:[1,1,2,2],seats:[{x:-.42,z:-.66,y:.14,ry:0},{x:.42,z:-.66,y:.14,ry:0}],cats:[{x:-.5,z:.96,y:0,ry:.2,p:[`curl`,`sleep`,`flop`],t:[20,50],out:1,fav:1.6},{x:.5,z:.96,y:0,ry:-.3,p:[`loaf`,`curl`],t:[20,50],out:1},{x:-1.12,z:.1,y:0,ry:-s/2,p:[`sleep`,`curl`],t:[20,50],out:1}]},{id:`swing`,kind:`seats`,name:`Swing Seat`,cost:680,lv:7,pts:3,w:4,d:2,h:1.86,use:`sit`,desc:`Back and forth, back and forth.`,seats:[{x:-.38,z:.14,y:.52,ry:0},{x:.38,z:.14,y:.52,ry:0}],cats:[{x:.05,z:.04,y:.53,ry:.2,p:c,t:[18,44],seat:0}]},{id:`tub`,kind:`seats`,name:`Bathtub`,cost:820,lv:8,pts:3,w:4,d:2,h:.66,use:`bath`,desc:`Warm water and far too much foam.`,seats:[{x:-.44,z:0,y:.2,ry:s/2-.7},{x:.44,z:0,y:.2,ry:-s/2+.7}],cats:[{x:0,z:0,rim:.6,front:.3,ry:0,p:[`inbox`],t:[12,26],seat:0},{x:1.02,z:.62,y:0,ry:-2.2,p:[`sit`,`beg`,`sit`],t:[8,16],out:1}]},{id:`bed`,kind:`seats`,name:`Big Bed`,cost:950,lv:8,pts:4,w:5,d:5,h:1.05,use:`bed`,desc:`For two people and as many cats as possible.`,seats:[{x:-.44,z:.12,y:.58,ry:0,lie:1},{x:.44,z:.12,y:.58,ry:0,lie:1}],cats:[{x:0,z:.82,y:.6,ry:.2,p:[`curl`,`sleep`,`loaf`],t:[30,70],fav:2},{x:-.72,z:.92,y:.6,ry:.5,p:c,t:[30,70]},{x:.72,z:.92,y:.6,ry:-.5,p:c,t:[30,70]},{x:0,z:.16,y:.6,ry:.1,p:[`curl`,`loaf`],t:[30,70]},{x:-.46,z:-.62,y:.64,ry:.2,seat:0,p:c,t:[30,70]},{x:.46,z:-.62,y:.64,ry:-.2,seat:1,p:c,t:[30,70]}]},{id:`stool`,kind:`tables`,name:`Side Table`,cost:45,lv:1,pts:1,w:1,d:1,h:.5,top:.5,desc:`Just big enough for one small thing.`},{id:`coffee`,kind:`tables`,name:`Coffee Table`,cost:80,lv:2,pts:1,w:3,d:2,h:.38,top:.38,topCells:[0,0,3,2],desc:`Low, round and happy to be sat on.`,cats:[{x:.3,z:0,y:.385,ry:.2,p:u,t:[8,18],topcat:1}]},{id:`cupboard`,kind:`tables`,name:`Low Cupboard`,cost:210,lv:3,pts:2,w:4,d:1,h:.72,top:.72,desc:`Two doors and a long flat top.`,cats:[{x:0,z:0,y:.725,ry:.1,p:u,t:[10,22],topcat:1}]},{id:`shelf`,kind:`tables`,name:`Bookshelf`,cost:300,lv:4,pts:2,w:3,d:1,h:1.9,desc:`Lots of books, and a gap for one cat.`,cats:[{x:.3,z:.02,y:.8,ry:0,p:[`curl`,`loaf`,`loaf`,`sleep`],t:[20,46],fav:1.8},{x:-.3,z:0,y:1.91,ry:.1,p:[`loaf`,`sit`,`proud`],t:[14,30]}]},{id:`dining`,kind:`tables`,name:`Table for Two`,cost:340,lv:4,pts:3,w:5,d:3,h:.66,use:`sit`,desc:`Two chairs, two cups of cocoa.`,seats:[{x:-.78,z:0,y:.44,ry:s/2},{x:.78,z:0,y:.44,ry:-s/2}],cats:[{x:.02,z:-.16,y:.635,ry:0,p:u,t:[7,14],cup:1,fav:1.8},{x:-.78,z:0,y:.45,ry:s/2,p:u,t:[10,22],seat:0}]},{id:`plant`,kind:`things`,name:`Potted Plant`,cost:55,lv:1,pts:1,w:1,d:1,h:.9,use:`plant`,desc:`Water it and it grows.`},{id:`kettle`,kind:`things`,name:`Cocoa Kettle`,cost:70,lv:2,pts:1,w:1,d:1,h:.4,small:1,use:`kettle`,desc:`It whistles when the cocoa is ready.`},{id:`radio`,kind:`things`,name:`Radio`,cost:120,lv:2,pts:1,w:1,d:1,h:.42,small:1,use:`radio`,desc:`Four stations. One of them is silence.`},{id:`globe`,kind:`things`,name:`Snow Globe`,cost:130,lv:3,pts:1,w:1,d:1,h:.4,small:1,use:`globe`,desc:`A very small winter.`},{id:`musicbox`,kind:`things`,name:`Music Box`,cost:240,lv:5,pts:2,w:1,d:1,h:.4,small:1,use:`musicbox`,desc:`Turn the handle and the cats go quiet.`},{id:`tank`,kind:`things`,name:`Fish Tank`,cost:560,lv:6,pts:3,w:3,d:1,h:1.14,use:`tank`,desc:`Three slow fish and a full audience.`,cats:[{x:-.3,z:.62,y:0,ry:s,p:[`sit`,`beg`,`wiggle`,`sit`],t:[10,24],out:1,fav:1.6},{x:.34,z:.62,y:0,ry:s+.2,p:[`sit`,`loaf`,`boop`],t:[10,24],out:1},{x:0,z:0,y:1.16,ry:.2,p:[`loaf`,`curl`],t:[16,34]}]},{id:`fire`,kind:`things`,name:`Fireplace`,cost:900,lv:7,pts:4,w:4,d:1,h:1.2,top:1.2,use:`fire`,desc:`Cats lie down in front of it and forget the time.`,cats:[{x:-.55,z:.86,y:0,ry:2.8,p:[`flop`,`sleep`,`curl`,`sploot`],t:[24,60],out:1,fav:2.4},{x:.05,z:.98,y:0,ry:s,p:[`loaf`,`curl`,`sleep`],t:[24,60],out:1,fav:2},{x:.62,z:.84,y:0,ry:3.5,p:[`sleep`,`flop`,`loaf`],t:[24,60],out:1,fav:1.6}]},{id:`piano`,kind:`things`,name:`Piano`,cost:1400,lv:9,pts:4,w:3,d:2,h:1.12,use:`piano`,desc:`You can play it. So can they.`,seats:[{x:0,z:.34,y:.42,ry:s,piano:1}],cats:[{x:-.54,z:-.02,y:.655,ry:s/2,p:[`keys`],t:[9,15],keys:1,fav:3},{x:.2,z:-.33,y:1.13,ry:.1,p:[`loaf`,`sit`,`curl`],t:[14,34]}]},{id:`lamp`,kind:`lamps`,name:`Floor Lamp`,cost:50,lv:1,pts:1,w:1,d:1,h:1.6,use:`lamp`,light:[0,1.36,0],desc:`Warm light for one corner.`},{id:`mushroom`,kind:`lamps`,name:`Little Lamp`,cost:65,lv:2,pts:1,w:1,d:1,h:.42,small:1,use:`lamp`,light:[0,.32,0],desc:`Stands on a table and glows.`},{id:`candles`,kind:`lamps`,name:`Three Candles`,cost:75,lv:3,pts:1,w:1,d:1,h:.34,small:1,use:`lamp`,light:[0,.34,0],desc:`They smell faintly of honey.`},{id:`lantern`,kind:`lamps`,name:`Paper Lantern`,cost:170,lv:4,pts:2,w:1,d:1,h:.78,use:`lamp`,light:[0,.44,0],desc:`A small moon that stays in.`},{id:`fig`,kind:`lamps`,name:`Fig Tree`,cost:190,lv:4,pts:2,w:2,d:2,h:2,desc:`Taller than both of you.`},{id:`aqualamp`,kind:`lamps`,name:`Aquarium Lamp`,cost:320,lv:6,pts:2,w:1,d:1,h:1.02,use:`lamp`,light:[0,.6,0],desc:`Fish made of light swim round and round.`},{id:`picture`,kind:`walls`,name:`Hill Picture`,cost:40,lv:1,pts:1,w:2,d:1,h:.7,layer:`wall`,desc:`The view from somewhere nice.`},{id:`photo`,kind:`walls`,name:`Photo Frame`,cost:65,lv:1,pts:1,w:2,d:1,h:.7,layer:`wall`,desc:`Shows your last picture from the photo booth.`},{id:`wallshelf`,kind:`walls`,name:`Wall Shelf`,cost:85,lv:2,pts:1,w:3,d:1,h:.6,layer:`wall`,desc:`A few books and a small green friend.`},{id:`clock`,kind:`walls`,name:`Wall Clock`,cost:95,lv:3,pts:1,w:2,d:1,h:.74,layer:`wall`,desc:`It is right, all day long.`},{id:`steps`,kind:`walls`,name:`Cat Steps`,cost:160,lv:4,pts:2,w:4,d:1,h:1.2,layer:`wall`,desc:`Three boards, up to the best view.`,cats:[{x:-.62,z:.24,y:-.9,ry:.2,p:u,t:[12,28]},{x:.02,z:.24,y:-.4,ry:0,p:l,t:[14,30]},{x:.66,z:.24,y:.1,ry:-.2,p:[`proud`,`loaf`,`curl`],t:[16,36],fav:1.8}]},{id:`hatshelf`,kind:`walls`,name:`Hat Shelf`,cost:200,lv:5,pts:2,w:4,d:1,h:.6,layer:`wall`,desc:`Your four newest hats, in a row.`},{id:`rug`,kind:`floors`,name:`Wool Rug`,cost:60,lv:1,pts:1,w:6,d:4,h:0,layer:`rug`,desc:`Soft under four paws.`},{id:`runner`,kind:`floors`,name:`Long Runner`,cost:80,lv:2,pts:1,w:8,d:2,h:0,layer:`rug`,desc:`Good for running starts.`},{id:`round`,kind:`floors`,name:`Round Rug`,cost:110,lv:3,pts:1,w:5,d:5,h:0,layer:`rug`,desc:`Rings of wool, like a tree.`},{id:`patch`,kind:`floors`,name:`Patchwork Rug`,cost:260,lv:6,pts:2,w:8,d:6,h:0,layer:`rug`,desc:`Big enough for the whole family.`}],p=Object.fromEntries(f.map(e=>[e.id,e])),m=[{id:`cream`,name:`Cream Stripes`,cost:0,lv:1},{id:`dots`,name:`Peach Dots`,cost:60,lv:1},{id:`sage`,name:`Sage Boards`,cost:90,lv:2},{id:`leaves`,name:`Leaves`,cost:140,lv:3},{id:`gingham`,name:`Butter Check`,cost:180,lv:4},{id:`clouds`,name:`Clouds`,cost:240,lv:5},{id:`tulips`,name:`Tulips`,cost:320,lv:6},{id:`night`,name:`Night Sky`,cost:450,lv:8}],h=[{id:`honey`,name:`Honey Boards`,cost:0,lv:1},{id:`pale`,name:`Pale Boards`,cost:80,lv:1},{id:`check`,name:`Kitchen Check`,cost:120,lv:2},{id:`carpet`,name:`Rose Carpet`,cost:170,lv:3},{id:`tatami`,name:`Straw Mats`,cost:220,lv:4},{id:`parquet`,name:`Parquet`,cost:300,lv:6},{id:`terra`,name:`Terracotta`,cost:380,lv:7}],g=Object.fromEntries(m.map(e=>[e.id,e])),_=Object.fromEntries(h.map(e=>[e.id,e])),v=[0,7,13,20,28,37,47,58,70,82],y=[0,30,50,80,110,150,200,260,330,500],b=e=>12+(e-1),x=[[`rug`,11,7,0],[`sofa`,12,4,0],[`lamp`,17,4,0],[`nest`,18,8,0],[`box`,6,6,0],[`box`,8,5,0]],S={x:10.2,z:-2.3},C={x:1.62,z:.92},w={cushion:{name:`Cushion`,r:.24,h:.1,top:!0,text:`Soft. Things stay where they land.`},block:{name:`Block`,r:.19,h:.28,top:!0,turn:!0,text:`Puts somebody up high.`},ramp:{name:`Slide`,r:.27,h:.54,turn:!0,text:`Put the low end at the chute.`},pegs:{name:`Pegs`,r:.25,h:.34,turn:!0,text:`In the way, on purpose.`},spin:{name:`Turntable`,r:.34,h:.07,top:!0,text:`Goes round and round.`},tramp:{name:`Trampoline`,r:.27,h:.13,top:!0,turn:!0,text:`What falls on it hops on, the way it points.`},bowl:{name:`Bowl`,r:.27,h:.06,wall:.17,top:!0,text:`Hard to push out of.`}},T=Object.keys(w),E=.19,D=.18,O={x:e.chute.maxX+.02,z:e.chute.minZ-.02},k=[`#E8705F`,`#F0C465`,`#7FAE8E`,`#6FA3B8`,`#EBA3A0`,`#FBF4E8`],A=[`#FBF4E8`,`#E8705F`,`#F0C465`,`#6FA3B8`,`#7FAE8E`,`#4B3B37`],j=[`Coral`,`Butter`,`Sage`,`Blue`,`Pink`,`Cream`],M=[`Cream`,`Coral`,`Butter`,`Blue`,`Sage`,`Dark`],N=[null,{k:`tokens`,n:5},{k:`tokens`,n:10},{k:`tickets`,n:25},{k:`tickets`,n:100}],P=[`heart`,`flower`,`star`,`sun`,`moon`,`leaf`,`cherry`,`drop`],F=[[50,46],[22,34],[78,34],[24,72],[76,72],[50,80],[50,16],[36,54]],I=[{id:`soft`,name:`Soft landing`,text:`Cushions and company`,g:[38,6],parts:[[`cushion`,38,6,0],[`cushion`,-12,-44,0],[`cushion`,74,58,0]],cats:[[-12,-44],[-70,-52],[74,58],[82,-52],[0,56],[36,-70]]},{id:`round`,name:`Merry-go-round`,text:`It never sits still`,g:[36,-8],parts:[[`spin`,24,-8,0],[`cushion`,-66,-50,0],[`block`,80,52,0]],cats:[[-66,-50],[80,52],[84,-60],[30,62],[-14,-72]]},{id:`guard`,name:`Well guarded`,text:`Nobody gets past them`,g:[30,-30],parts:[[`block`,30,-30,0],[`pegs`,30,26,0],[`pegs`,-20,-32,2]],cats:[[72,-8],[66,-66],[8,-72],[-62,-48],[66,54],[8,62]]},{id:`hop`,name:`Last hop`,text:`Let go a little early`,g:[58,-48],parts:[[`bowl`,58,-48,0],[`tramp`,-16,58,6],[`tramp`,-66,6,0],[`cushion`,76,50,0]],cats:[[76,50],[4,-56],[-62,-62],[30,10]]},{id:`none`,name:`Empty box`,text:`Start from nothing`,g:[30,0],parts:[],cats:[]}],L=[`I made this for you. I also slept in it for a while.`,`You came back today. I counted. That is one time, and it was the right one.`,`I pushed a cup off the counter for you. Tofu says it does not count as a present. I say it does.`,`Whenever you walk past I look up. You may have thought that was about food. It was not only about food.`,`This box was very good. I gave it away anyway. Think about what that means.`,`You have the best lap in the arcade. We held a vote.`,`I do not know what day it is. I hope it is a good one for you.`,`If you had a hard day: sit on the floor. One of us will come.`,`I wanted to give you the moon. It is a lamp. I checked.`,`Thank you for getting me out of the machine. I was not stuck. But thank you.`,`I wrote this with my foot. It took all morning. Hello.`,`You drop the claw next to us a lot. We think you do it on purpose, to say hi.`,`Please drink some water. I had some of yours already, it is fine.`,`I told the others you are mine. They told me you are theirs. We have agreed to share.`,`I practised purring for you. The good one, with the wobble in it.`,`There was a mouse in here first. It was a toy mouse. I kept it. Sorry.`,`You are allowed to do nothing for a bit. I am an expert, ask me anything.`,`When you laugh at the screen my ears go warm. That is all.`,`I saved you the sunny spot. Then I lay in it. It is warm for you now.`,`I like you more than the red dot, and the red dot is very fast.`,`Somebody is glad that you exist. It is me, and I have friends who agree.`,`I was going to write something clever. Then I saw a string.`,`You may keep the ribbon. I have already chewed it a little, so that you think of me.`,`It is nice here when you are here. When you are not, it is mostly naps.`,`Nobody asked me to do this. I just thought of you.`],R={sleepy:{name:`Sleepy`,does:[`yawn`,`yawn`,`loaf`,`curl`,`stretch`,`sploot`]},hungry:{name:`Always hungry`,does:[`beg`,`beg`,`groom`,`sit`,`knead`]},brave:{name:`Brave`,does:[`proud`,`sit`,`pounce`,`stretch`,`shake`]},shy:{name:`Shy`,does:[`hide`,`hide`,`loaf`,`groom`,`sit`]},clumsy:{name:`Clumsy`,does:[`trip`,`trip`,`flop`,`sneeze`,`wiggle`,`happy`]},proud:{name:`Proud`,does:[`proud`,`proud`,`groom`,`groom`,`stretch`,`sit`]},cuddly:{name:`Cuddly`,does:[`knead`,`knead`,`flop`,`roll`,`happy`,`loaf`]},curious:{name:`Curious`,does:[`boop`,`idle`,`idle`,`sit`,`wiggle`,`sneeze`]},lively:{name:`Never still`,does:[`tailchase`,`pounce`,`wiggle`,`happy`,`shake`,`roll`]},dreamy:{name:`Dreamy`,does:[`sploot`,`roll`,`idle`,`loaf`,`yawn`]},naughty:{name:`Up to something`,does:[`pounce`,`wiggle`,`shake`,`tailchase`,`boop`,`sit`]},kind:{name:`Kind`,does:[`happy`,`flop`,`knead`,`sit`,`groom`]},bossy:{name:`In charge`,does:[`sit`,`proud`,`sulk`,`groom`,`stretch`]}},z={sock:`a sock`,spoon:`a spoon`,button:`a button`,feather:`a feather`,leaf:`a leaf`,ribbon:`a ribbon`,key:`a key`,cork:`a cork`,pebble:`a pebble`,biscuit:`a biscuit`,bead:`a glass bead`,letter:`a letter`,shell:`a shell`,star:`a paper star`,peg:`a clothes peg`,flower:`a flower`},B={},V={};for(let e of`gworty squonch, snosnur bimbus, forunchurunch bibblioff, wubsy blinkus, plumf binkoban, crumbort flapjacques, moofin doobledip, pworsant bonjorp, schnozberry glorbina, splonk gulpo,
bloopo squidgeroo, skrimblo finkle, squeeb splishkin, snorf froth, chompus zorpleton, octoploof shimmywim, woowoo skreemald, pumpo hexabink, nibbula mlem, flibberflap loopadoop, mumbumm towelonius,
zoomba sprongle, moonch novabibble, beepo scritch, splorbit whirlimagoo, floofington fluffanella, pipsqueeb colossaloaf, jinglefritz sequinnifer, clonksalot grrbert, rosabimble lemurmur, marmalorp glorbulon,
jujubop duvetta, hupsie bopkins, wobblegum sweetheart, kerboingo baboing, tadoof luckadoodle, pippalop fwizzwick, zhuzh fandooble, coocooloo spotsquatch, bananabas bowlivia, jungalunga glassandra,
thudley brickolas, ottomanda yawnathan, loofalump quackary, eepsy lullabump, dozabelle groovinda, twinkazonk mochi, mambolini funkelstein, rolliolio wimblemew,
jinglesnoot sleighma, puddingham gingersnoot, mistletoes frostopher,
spudrick burritony, sockrates velcroline, boxworth puddlesworth, glompkin nonnabiscotta, woofert blorbert, elongabeth floatilda,
  peepleton smidgeroo, nubbins crumbelina, wibblet bitsworth, teensabelle dozebud`.split(`,`)){let[t,n]=e.trim().split(/\s+/);V[t]=n,V[n]=t}for(let e of`gworty cuddly sock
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
`).map(e=>e.trim()),[r,i,a]=t.split(` `);B[r]={id:r,nature:i===`silly`?`clumsy`:i,thing:a,friend:V[r],tale:n}}var H=[2,3,4,5],U=[{cat:`jinglesnoot`},{hats:[`santa`,`antlers`],wear:{girl:`santa`,boy:`antlers`}},{tokens:30},{cat:`mistletoes`,tokens:10,big:1},{cat:`gingersnoot`,hats:[`elf`],tokens:20,big:1},{tickets:60},{cat:`puddingham`},{tokens:20},{hats:[`starhat`]},{tickets:80},{cat:`sleighma`,big:1},{tokens:25,tickets:60,big:1},{thing:`stocking`},{tokens:20},{tickets:100},{tokens:25},{cat:`frostopher`,tickets:100,big:1}],W={x:6.4,z:-1.6,r:1.05,h:3.4},G=[[-.52,1.24],[.5,1.2],[-1.3,.72],[1.32,.66],[-1.42,-.36],[1.46,-.42]].map(([e,t])=>({x:W.x+e,z:W.z+t})),K={x:W.x+.15,z:W.z+2.2,side:.66},q={x:-64.4,z:4.2,r:.72},J=[{...q,reach:1.45},{x:-70.7,z:-1.6,reach:1.7},{x:-49.3,z:-1.6,reach:1.7}],Y={stocking:{name:`Sleepy Stocking`,text:`A cat bed. It is by the tree.`,x:W.x+2.05,z:W.z-.75,ry:-.35}};export{y as A,m as B,A as C,I as D,F as E,f as F,o as H,p as I,d as L,x as M,_ as N,t as O,h as P,a as R,T as S,P as T,i as U,r as V,b as W,N as _,J as a,L as b,R as c,z as d,k as f,D as g,E as h,U as i,n as j,v as k,B as l,j as m,K as n,Y as o,C as p,G as r,W as s,q as t,H as u,O as v,M as w,w as x,S as y,g as z};