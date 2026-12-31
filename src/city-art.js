'use strict';

// Shared, locally drawn atlas. Geometry is merged per block, not per window.
// Cell 0 is white for vertex-coloured solids. Other cells include their own
// recess shade, frame, reflections and a small border for linear filtering.
function createStreetPalette(T){
  const c=document.createElement('canvas'),g=c.getContext('2d');
  c.width=c.height=2048;
  const slots=new Map();
  let n=0;
  function paint(name,w,h,fn,atX,atY){
    const x=atX??n%16*128,y=atY??Math.floor(n/16)*128;
    if(atX===undefined)n++;
    g.save();g.translate(x,y);
    g.beginPath();g.rect(0,0,w,h);g.clip();
    fn(w,h);
    g.restore();
    slots.set(name,[(x+2)/2048,1-(y+h-2)/2048,(x+w-2)/2048,1-(y+2)/2048]);
  }
  function rect(x,y,w,h,color){g.fillStyle=color;g.fillRect(x,y,w,h)}
  function vertical(x,y,w,h,a,b){
    const grad=g.createLinearGradient(0,y,0,y+h);
    grad.addColorStop(0,a);grad.addColorStop(1,b);rect(x,y,w,h,grad);
  }
  function text(s,x,y,size,color,limit,font='Arial'){
    g.textAlign='center';g.textBaseline='middle';g.font='bold '+size+'px '+font;
    g.fillStyle=color;g.fillText(s,x,y,limit);
  }
  function circle(x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()}
  paint('',128,128,()=>rect(0,0,128,128,'#ffffff'));
  for(let i=0;i<8;i++)paint('window'+i,128,128,()=>{
    rect(0,0,128,128,'#716960');
    rect(5,5,120,121,i===6?'#77594d':'#e9e9de');
    vertical(11,11,108,105,i%2?'#8597a1':'#6d7f87',i%3?'#293940':'#536066');
    g.fillStyle='#d5e0dc35';g.beginPath();g.moveTo(11,11);g.lineTo(115,11);
    g.lineTo(114,20);g.lineTo(11,75);g.fill();
    if(i===2||i===4||i===7)for(let k=0;k<8;k++)rect(12+4*k,13,4,102,k%2?'#bbc2ba99':'#d7cdbda0');
    const t=i===6?'#95715a':'#e6e5d9';
    if(i===3||i===5){rect(45,10,5,107,t);rect(81,10,5,107,t)}
    else rect(i===1?73:58,10,6,107,t);
    if(i>2)rect(10,36,110,5,t);
    rect(3,121,123,6,'#f8f6e8');
  });
  paint('door',128,128,()=>{
    rect(0,0,128,128,'#453f3a');rect(6,5,116,123,'#dcdace');
    for(let i=0;i<2;i++){
      vertical(11+56*i,9,50,106,'#68838b','#202c2e');
      rect(53+16*i,56,4,21,'#dddac9');
    }
    rect(5,33,117,4,'#ece8da');
  });
  paint('garage',128,128,()=>{
    rect(0,0,128,128,'#443e39');vertical(6,6,116,122,'#534f49','#888782');
    for(let i=8;i<128;i+=4)rect(6,i,116,1,'#302e2e');
  });
  paint('balcony',128,128,()=>{
    vertical(0,0,128,128,'#abaea7','#e7e7e0');
    for(let x=0;x<128;x+=6)rect(x,0,1.8,128,'#80868188');
    rect(0,7,128,4,'#f2f0e5');rect(0,116,128,4,'#939793');
  });
  paint('ceramic',256,256,()=>{
    rect(0,0,256,256,'#d0cdc1');
    for(let i=0;i<32;i++)for(let j=0;j<32;j++){
      const v=244+(i*53+j*83+i*j*5)%12;
      rect(i*8,j*8,7.36,7.36,'rgb('+v+','+v+','+(v-2)+')');
    }
    rect(0,0,3,256,'#b5ac99');rect(0,0,256,3,'#b5ac99');
  },0,1024);
  paint('rubble',256,128,()=>{
    rect(0,0,256,128,'#77716b');
    for(let i=0;i<16;i++)for(let j=0;j<10;j++){
      const v=199+(i*19+j*59+8*i*j)%54;
      const x=17*i-7*(j%2),y=13*j;
      const left=(i,j)=>((i*71+j*53+i*j)%9)-4;
      g.beginPath();
      for(const [a,b] of [[0,0],[1,0],[1,1],[0,1]]){
        const X=x+a*17+left(i+a,j+b),Y=y+b*13+2*Math.cos(i+a+2*j+2*b);
        g.lineTo(X+(a?-.9:.9),Y+(b?-.7:.7));
      }
      g.closePath();g.fillStyle='rgb('+v+','+v+','+(v-4)+')';g.fill();
    }
  },0,1280);
  paint('lattice',128,128,()=>{
    g.strokeStyle='#e2e0d1';g.lineWidth=1.84;
    for(let i=-1;i<=1;i+=2){
      g.beginPath();
      for(let j=-80;j<=260;j+=14){g.moveTo(j,0);g.lineTo(j+i*74,128)}
      g.stroke();
    }
  },0,1408);
  paint('brick',256,512,()=>{
    // A module spans one window bay and two storeys. Retain the courses
    // of painted brickwork even on walls with alternating render colours.
    rect(0,0,256,512,'#ded9ce');
    for(let j=0;j<68;j++){
      const y=j*512/68;
      for(let i=0;i<13;i++){
        const x=(i-(j%2)*.5)*256/12;
        const k=251+(Math.abs(i*17+j*31+j*i*3)%5);
        rect(x,y,20.72,6.89,'rgb('+k+','+(k-1)+','+(k-3)+')');
      }
    }
  },0,1536);
  paint('school',128,128,()=>{
    vertical(0,0,128,128,'#d1cfc3','#f0ece1');
    g.fillStyle='#605959';g.beginPath();g.arc(64,46,34,Math.PI,0);g.lineTo(98,120);g.lineTo(30,120);g.fill();
    g.fillStyle='#a5bbc4';g.beginPath();g.arc(64,46,28,Math.PI,0);g.lineTo(92,114);g.lineTo(36,114);g.fill();
    rect(62,17,4,98,'#675d5d');rect(31,43,66,5,'#675d5d');rect(32,79,64,3,'#696361');
  });
  paint('ac',128,128,()=>{
    rect(0,0,128,128,'#d0cfc9');circle(78,61,44,'#4e5559');
    for(let i=15;i<108;i+=6)rect(25,i,101,2,'#acb0af');rect(3,8,27,9,'#788d95');
  });
  paint('thirty',128,128,()=>{
    circle(64,64,61,'#aa1c22');circle(64,64,53,'white');
    text('30',64,69,67,'#132128',101);
  });
  paint('forty',128,128,()=>{
    circle(64,64,61,'#aa1c22');circle(64,64,53,'white');
    text('40',64,69,67,'#132128',101);
  });
  function triangle(x,y,r,color){
    g.beginPath();g.moveTo(x,y-r*.98);g.lineTo(x+r,y+r*.86);g.lineTo(x-r,y+r*.86);g.closePath();g.fillStyle=color;g.fill();
  }
  paint('hump',128,128,()=>{
    rect(0,0,128,128,'#204f8e');
    triangle(64,64,58,'#faf9ef');
    g.fillStyle='#16252c';g.beginPath();g.ellipse(64,101,28,15,0,Math.PI,Math.PI*2);g.fill();
  });
  for(const name of ['cross','bump','children'])paint(name,128,128,()=>{
    if(name==='cross')rect(0,0,128,128,'#204f8e');
    if(name!=='cross')triangle(64,64,62,'#bb2420');
    triangle(64,64,name==='cross'?58:49,'#faf9ef');
    if(name==='bump'){g.fillStyle='#16252c';g.beginPath();g.ellipse(64,100,26,14,0,Math.PI,Math.PI*2);g.fill()}
    else{
      for(const x of (name==='children'?[53,77]:[63])){
        const y=name==='children'?56:46;
        circle(x+3,y,6,'#0e2031');g.beginPath();g.moveTo(x+3,y+8);g.lineTo(x-3,y+25);
        g.lineTo(x-15,y+39);g.moveTo(x-3,y+25);g.lineTo(x+12,y+40);g.moveTo(x-11,y+19);
        g.lineTo(x,y+9);g.lineTo(x+13,y+20);g.lineWidth=5;g.strokeStyle='#142530';g.stroke();
      }
      if(name==='cross')for(let x=26;x<=95;x+=14)rect(x,96,10,6,'#1b2431');
    }
  });
  paint('hedgerow',128,128,()=>{
    rect(0,0,128,128,'#c7c7c7');
    let seed=5117;
    const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    for(let i=0;i<1960;i++){
      const x=random()*128,y=random()*128;
      const light=139+random()*116;
      circle(x,y,1+random()*3,'rgb('+light+','+light+','+(light-8)+')');
    }
  });
  paint('fashion',128,128,()=>{
    vertical(0,0,128,128,'#fff2e4','#efc4a0');
    g.beginPath();g.ellipse(82,51,27,42,.14,0,Math.PI*2);g.fillStyle='#be855b';g.fill();
    g.beginPath();g.ellipse(82,51,25,40,.14,0,Math.PI*2);g.fillStyle='#fef2de';g.fill();
    g.fillStyle='#9f352c';
    g.beginPath();g.moveTo(64,25);g.lineTo(72,20);g.lineTo(81,27);g.lineTo(93,20);
    g.lineTo(99,25);g.lineTo(91,43);g.lineTo(115,79);g.lineTo(47,79);g.lineTo(72,43);g.fill();
    for(let i=0;i<24;i++)circle((i*3)%29+6,10+4*i,i%4+1,i%2?'#a84437':'#dd9987');
    text('ДАМСКОЕ',64,99,15,'#933334',120,'Georgia');
    text('СЧАСТЬЕ',64,115,16,'#933334',120,'Georgia');
  });
  paint('danger',128,128,()=>{
    rect(0,0,128,128,'#e3ac35');
    text('ВНИМАНИЕ',64,20,19,'#372720',119);
    g.save();g.translate(1,42);g.scale(.48,.57);
    triangle(64,64,61,'#9b2b2b');triangle(64,64,47,'#fff8e4');
    text('!',64,75,47,'#171a18',50);g.restore();
    circle(95,81,26,'#a6322c');circle(95,81,21,'#fffbed');text('40',95,82,24,'#1b2431',35);
  });
  paint('poster',128,128,()=>{
    vertical(0,0,128,128,'#193141','#37627b');circle(63,68,35,'#c7c4a0');circle(77,59,32,'#172632');
    for(let i=0;i<24;i++)circle((i*37)%120,i*i%100,1,'#fff5b4');
    text('ГРАВИТАЦИЯ',64,113,13,'#fff5cb',118);
  });
  paint('poster2',128,128,()=>{
    vertical(0,0,128,128,'#b07556','#452f38');
    for(const i of [45,80]){circle(i,47-(i%3)*6,14,'#dbc295');circle(i,92,24,'#1a2833')}
    text('ВЕЧЕР В КИНО',64,113,13,'#fff2c8',119);
  });
  paint('lightCourt',128,128,()=>{
    rect(0,0,128,128,'#766853');rect(4,4,120,124,'#f8f6eb');
    vertical(11,10,106,109,'#626b6f','#364349');
    for(let i=0;i<3;i++)rect(35+27*i,10,4,108,'#e1e1dc');
    for(const i of [35,74,96])rect(10,i,108,5,'#ecebe0');
  });
  paint('walnut',128,128,()=>{
    rect(0,0,128,128,'#3a271f');
    for(let i=0;i<2;i++){
      const l=i*61;
      vertical(l+4,3,58,125,'#613c2c','#482b25');
      for(const [y,h] of [[11,62],[80,41]]){
        rect(l+10,y,45,h,'#885941');rect(l+13,y+2,39,h-5,'#492f27');
      }
      rect(l+52-i*39,64,3,13,'#c7ae70');
    }
  });
  paint('concert',128,128,()=>{
    vertical(0,0,128,128,'#291c27','#843937');
    for(const x of [30,58,83,97]){
      g.fillStyle='#ffde854f';g.beginPath();g.moveTo(x,0);
      g.lineTo(133-x,106);g.lineTo(164-x,106);g.fill();
    }
    text('17 ОКТЯБРЯ',64,16,16,'#fff6ce',116);
    text('ВИКТОР',64,79,22,'#fff5cd',118);
    text('ЗИНЧУК',64,108,25,'#ffb74c',118);
  });
  // A ribbed pair of doors, punched steel glazing and sgraffito. Drawn
  // separately from the sign rows so the patterns repeat at panel scale.
  paint('foldedDoors',128,128,()=>{
    rect(0,0,128,128,'#1d262c');
    vertical(5,5,118,121,'#f8f6ea','#a9afad');
    for(let i=8;i<123;i+=4){
      rect(i,5,1,118,'#373f474a');rect(i+1,5,1,118,'#ffffff3b');
    }
    for(const x of [6,62,121]){
      rect(x,6,2,118,'#3a4850');rect(x+2,6,1,118,'#6a7479');
      for(const y of [16,100])rect(x-1,y,4,11,'#4e585c');
    }
    rect(59,63,12,4,'#22282c');rect(61,62,7,2,'#cccabe');
    for(const x of [12,109])rect(x,111,8,2,'#25323a5c');
  });
  paint('millGrid',128,128,()=>{
    vertical(0,0,128,128,'#75746a','#282d2c');
    for(let i=0;i<130;i+=8){
      rect(i,0,1.3,128,'#38292776');rect(0,i,128,1.3,'#1516167d');
    }
    for(const x of [1,43,84,124]){
      rect(x,0,4,128,'#4e211f');rect(x,0,2,128,'#a35137');
    }
    for(const y of [0,41,82,124])rect(0,y,128,4,'#642f24');
  });
  paint('scrollPanel',128,128,()=>{
    rect(0,0,128,128,'#e1e2dd');
    rect(3,3,121,121,'#ffffff');
    for(const [y,c,w] of [[64,'#ac9f86',3.3],[66,'#fff7dd',1.8]]){
      g.beginPath();g.arc(64,y,55.8,0,Math.PI*2);g.strokeStyle=c;g.lineWidth=w;g.stroke();
    }
  });
  paint('spray',128,128,()=>{
    rect(0,0,128,128,'#c7c3b4');
    const ink=['#383033','#746359','#a86545','#ded8bd'];
    for(let j=0;j<4;j++)for(let i=0;i<6;i++){
      const x=12+i*18,y=36+17*Math.sin(i*3.732);
      g.beginPath();g.moveTo(x-3,y+11);g.lineTo(x+13,y);g.lineTo(x+1,y+64);
      g.bezierCurveTo(x+33,y+12,x-14,y+38,x+15,y+51);
      g.lineWidth=[11,8,5,1][j];g.strokeStyle=ink[j];g.stroke();
    }
    for(let i=0;i<70;i++)circle(64+59*Math.sin(i*9.43),60+55*Math.cos(i*25.39),1.2,ink[i%4]);
  });
  const panels=[
    ['ИРИШЬ,  С ПРАЗДНИКОМ,  РОДНАЯ!','#dfdbce','#b5363c'],
    ['ТЫ  МНЕ  НРАВИШЬСЯ','#dfdbce','#b5363c'],
    ['ЧУНГА-ЧАНГА','#f4e3bf','#a72f30'],['САЛОН СВЯЗИ','#b32930','white'],['БАНК ХОУМ КРЕДИТ','#353332','white'],
    ['ВЕСНА','#e5b553','#70433c'],['СВЕЖЕСТЬ','#d7eced','#36668b'],['ЛАДУШКИ','#ebebdf','#357ead'],
    ['У З И','#ebe6d8','#3a816b'],['ДИАГНОСТИКА','#ece7db','#43816d'],['ЖИВЫЕ ЦВЕТЫ','#eed8c4','#a2394d'],
    ['TELE2','#262829','white'],['КАРАТ','#439eba','white'],['СУМКИ • ОДЕЖДА • ОБУВЬ','#f0efed','#252b3e'],
    ['ГРАД СТИЛЬ','#826150','white'],['ОПТИКА','#e3e3d9','#c13137'],['Модный','#563638','#f1cb53'],
    ['А до Я','#bc9e6d','#ae3a3b'],['Миледи','#f0e2db','#963b47'],['Веста','#e6e3de','#ad4241'],
    ['ПРО','#814941','#e3ded0'],['ДАМ','#814941','#e3ded0'],
    ['ПРОПУСТИ ПЕШЕХОДОВ','#dfa938','#4e3924'],
    ['↖ ВОЛОКОНОВКА','#185691','white'],['↑ ст. НЕЖЕГОЛЬ','#185691','white'],
    ['↑ ШЕБЕКИНО','#185691','white'],['БЕЛГОРОД ↗','#185691','white'],
    ['ПРОДУКТЫ','#d3c184','#743b23'],['КОМПЬЮТЕРЫ','#eef0eb','#254c79'],
    ['ВСЁ ДЛЯ ДОМА','#d6e4da','#385476'],['ЖЕНСКАЯ МОДА','#f0eadc','#852a36'],
    ['ДВОРЕЦ КУЛЬТУРЫ','#f2d9a1','#9d784a'],
    ['ДЕНЬГИ СРАЗУ','#308a82','white'],['ДИКСИС','#be403a','white'],['ЭЛСИ','#265580','white'],
    ['КОЖА И МЕХА','#964a3b','white'],['ЗОЛОТО  ЧАСЫ','#bb4232','#ffde79'],['НОТАРИУС','#944439','white'],
    ['Акварель','#805d8b','white'],['ЕВРОСЕТЬ','#f3c52f','#292627'],['АПТЕКА','#3a8959','white'],['СТОМАТОЛОГИЯ','#eae9d9','#287259'],
    ['САЛОН КРАСОТЫ','#77333f','#fae2ad'],['МТС','#c42e2e','white'],['СВЯЗНОЙ','#585c5f','white'],
    ['Ригла','#1e9455','white'],['СБЕРБАНК','#efede0','#2c7556'],['Магазин','#578a6c','white'],
    ['МЕБЕЛЬ','#29598b','white'],['АЙСБЕРГ','#e5e9e9','#315683'],['Билайн','#f4e3a9','#201d20'],
    ['ДАМСКОЕ СЧАСТЬЕ','#f5eee7','#9c2935'],['КОСМОС','#505d64','#fa5737'],['К И Н О Т Е А Т Р','#fff1d3','#a8372c'],
    ['РОСПЕЧАТЬ','#294e78','white'],['Б. ХМЕЛЬНИЦКОГО','#eceadf','#233444'],['ШКОЛА № 4','#255790','white'],
    ['Fashion   студия красоты','#623143','#f0c5bf'],['ФОТО','#eceae2','#2a4777'],['ПРОДУКТЫ','#dcdcd1','#be3925'],
    ['КАНЦЕЛЯРСКИЕ ТОВАРЫ   КНИГИ   ИГРЫ','#faf0d5','#9d3e2d'],['Хорошие люди','#f5e5c4','#9d3e2d'],
    ['Любимый','#c34231','white'],['РЕМОНТ','#fff2c7','#ab3e2d'],['МАГАЗИН ДЕТСКИХ ТОВАРОВ','#edd793','#992f23'],
    ['СЕМКИ','#56438c','#ffd95b'],['СТАМБУЛ','#a43232','white'],['МИР ОКОН','#304e73','white'],
    ['ПАРИКМАХЕРСКАЯ','#f0ede7','#832832'],['АПТЕЧНЫЙ ПУНКТ','#f5efe5','#228754'],
    ['PODIUM','#423231','white'],['RELAX','#d9b786','#433435'],
    ['МАГНИТ','#f5eee6','#bc2625'],['УСПЕХ РОССИИ В НАШИХ РУКАХ','#265480','white'],
    ['ОТДЕЛЕНИЕ ПЕНСИОННОГО ФОНДА РОССИИ','#214e83','white'],['П Р Е С С А','#245484','white'],
    ['ЦВЕТЫ','#418777','white'],['КРЕДИТ','#e6e5d7','#b63434'],['50','#204886','white'],
    ['ОЛИМП',null,'#b52e31'],['СУПЕРМАРКЕТ','#bb2929','white'],['БАНКОМАТ 24','#236e60','white'],
    ['БЫТОВАЯ ТЕХНИКА • ЭЛЕКТРОНИКА','#658b43','#f2dc73'],['АРБУЗЫ','#437035','#f7dc66'],
    ['ДОЙНА','#f3eee1','#375477'],['ПРОДУКТЫ КРУГЛОСУТОЧНО','#96282d','#fff8e4'],
    ['МИЧУРИНА','#f3f1e4','#303439'],['КВАС','#dfaa32','#b53e2b'],['20','#eeeade','#36352c'],
    ['ФЛОРА','#a8a9a9','#cb591f'],['ДИКСАЛ',null,'#cf201f'],['ДОМ ТОРГОВЛИ',null,'#bc2319'],
    ['БЫТОВАЯ ТЕХНИКА','#bb2922','white'],['И / Т','#bf211a','white'],['К О М П Ь Ю Т Е Р Ы','#ca2821','white'],
    ['КЛЁВОЕ МЕСТО','#213555','white'],['АКВАМИР','#e2f1e7','#bc2920'],['МЕДИЦИНСКИЕ АНАЛИЗЫ','#354878','white'],
    ['БИОМЕД','#fbf7f2','#a52e32'],['ВОЯЖ','#a72629','white'],['ГАЛЕРЕЯ ПУТЕШЕСТВИЙ','#a72629','white'],
    ['Аптека','#f2f2ef','#367153'],['АГЕНТСТВО НЕДВИЖИМОСТИ','#294685','#fffee8'],['ЮРИДИЧЕСКИЙ ЦЕНТР','#c7ccd2','#344c79'],
    ['ПРОФЕССИОНАЛ','#e0e0da','#972725'],['РАСПРОДАЖА','#f3eee8','#318094'],['ТОВАРЫ ПО ОПТОВЫМ ЦЕНАМ','#203b32','white'],
    ['Мир Пива','#e5bc44','#843a29'],['Камелия','#7e232a','#fff3e0'],['САЛОН ЦВЕТОВ','#882a28','white'],
    ['АЙСБЕРГ','#bbbfc1','#18508a'],['CLUB','#9da1a1','#f5ede1'],
    ['МНОГОФУНКЦИОНАЛЬНЫЙ','#d1dce3','#235a86'],['ЦЕНТР','#d1dce3','#235a86'],
    ['ОДНО   ОКНО','#d1dce3','#235a86'],['ТАКСИ','#e5dbbe','#282b34'],
    ['СТРОИТЕЛЬНЫЙ МИР','#b94d44','#f6dcb1'],
    ['ПЛАВАТЕЛЬНЫЙ БАССЕЙН','#ded9c8','#26538c'],['«ДЕЛЬФИН»','#ded9c8','#26538c'],
    ['КАФЕ','#244e7d','#f3efe3'],['РАБОЧАЯ УЛИЦА','#285281','#f7f5eb'],
    ['МАГАЗИН','#efe3b3','#762427'],['ПРОМТОВАРЫ','#efe3b3','#762427'],
    ['ПРОБИЗНЕСБАНК','#307860','#fffde8'],['КРЕДИТЫ','#307860','#fffde8'],
    ['ВКЛАДЫ','#307860','#fffde8'],['ОКНА','#fbf3d9','#aa3827'],['Ленина  74','#345c8b','white'],
    ['Нежеголь','#725744','#f7e6ac'],['РЕСТОРАН',null,'#fff8df'],
    ['ВОДИТЕЛЬ','#efd338','#463222'],['ПРОПУСТИ','#efd338','#463222'],['ПЕШЕХОДА','#efd338','#463222'],
    ['50','#315998','white'],['МАСЛОЗАВОД','#254e81','white'],['ХМЕЛЬ','#efdebd','#663523'],
    ['Новая линия',null,'#d84032'],['БЭМБИ','#d22a25','#ffe559'],['ПОСЕЙДОН','#543730','#e3c292'],
    ['ДЕТСКАЯ ОДЕЖДА  •  ПИТАНИЕ  •  АКСЕССУАРЫ','#b92224','white'],['МЕБЕЛЬ АРТ','#eae5da','#975035'],
    ['Леди','#eeebde','#b22842'],['ЖЕНСКАЯ ТЕРРИТОРИЯ','#f6d893','#952331'],['Малыш','#f8e6d3','#bc4b40'],
    ['КАРЛСОН','#ffe7a4','#31598a'],['НА РЫБАЛКУ','#f8cb4f','#1e384f'],['Макошь','#edcc8f','#883b31'],
    ['ПОДАРКИ','#efece0','#cc3939'],['ПЛАСТИКОВЫЕ ОКНА  •  ДВЕРИ  •  ОТКОСЫ','#2c5681','white'],
    ['АВТОЗАПЧАСТИ ДЛЯ ИНОМАРОК','#f6f1d6','#183e78'],['Лариса',null,'#fcf8de'],
    ['С У П Е Р М А Р К Е Т','#efebdb','#c52f22'],['Салон цветов  «Камелия»','#a31d30','#fff5dc'],
    ['КВАС','#fcd369','#7c3c1f'],['Ленина  89','#2d5295','#fffce8'],['Ленина  82','#2d5295','#fffce8'],
    ['ХРУСТАЛЬ','#275078','#fff5dc'],['БЕЛОГОРЬЯ','#275078','#fff5dc'],['ПИТЬЕВАЯ ВОДА','#275078','#e6e9e9'],
    ['САЛЮТ','#fffbeb','#203653'],['Ленина  84','#285486','#fcf8ef'],['Ленина  91','#284580','#fcfbf0'],
    ['МУЧНЫЕ','#ece5cd','#bb4331'],['ИЗДЕЛИЯ','#ece5cd','#bb4331'],
    ['ЛЮБИМЫЙ','#1e3471','#f5ede1'],['ДОМ МЕБЕЛИ','#793e2c','#f9dba3'],['Комета ТВ','#2c4f80','#f3eee6'],
    ['93А',null,'#9b5b46'],['АВТОМОЙКА','#20549a','#fffbed'],['АВТОСЕРВИС','#e9e9df','#254776'],
    ['ШИНОМОНТАЖ','#c3342e','#fffdee'],['Автокредит','#c64639','#fff9de'],['без переплат','#c64639','#ffeed0'],
    ['ПРОДАЁТСЯ','#ebe8db','#b42d2d'],
    ['МУЗЕЙ','#352e28','#e5ce91'],['Ленина  93','#305785','#faf4e5'],['Ленина  92','#305785','#faf4e5'],
    ['ЗАКУСОЧНАЯ','#2a4779','white'],['ОКОЛИЦА','#f3efe0','#a32424'],['МАГАЗИН «ОКОЛИЦА»','#155492','#f3e5b7'],
    ['П Р О Д У К Т Ы','#145591','#ffdf66'],['Кооперативная  10','#204887','white'],
    ['Ленина  96','#315790','white'],['Ленина  94','#315790','white'],['Ленина  107','#315790','white'],
    ['Ленина  109','#315790','white'],['Ленина  111','#315790','white'],['13А','#315790','white'],
    ['Ж/Д 23','#ccae95','#963c31'],['Н О В А Я','#e6e5dc','#252421'],['Кооперативная  4','#23488c','#f5ecde'],
    ['2А','#28509a','#fff3e1'],
    ['ЖЕЛЕЗНОДОРОЖНАЯ  23','#bd9b83','#874b35'],['ЖЕЛЕЗНОДОРОЖНАЯ  20','#bd9b83','#724330'],
    ['ЖЕЛЕЗНОДОРОЖНАЯ  16','#2e5480','#e8f0ee'],
    ['ЖЕЛЕЗНОДОРОЖНАЯ  18','#2e5480','#e8f0ee'],
    ['ЖЕЛЕЗНОДОРОЖНАЯ  19А','#2e5480','#e8f0ee'],
    ['41','#ebe9dc','#242a2c'],
    ['СТРОЙМАТЕРИАЛЫ','#983439','#fffde8'],['ПАРИКМАХЕРСКАЯ','#efdec7','#9e483c'],
    ['КОМПЬЮТЕРНЫЙ СТЕНД','#32597d','#eef4e9'],['РАЗВАЛ-СХОЖДЕНИЕ','#32597d','#eef4e9'],
    ['ПЕРЕЕЗД','#244f91','#f1f3eb'],['ОТКРЫТО','#244f91','#f1f3eb'],
    ['ОВОЩИ   ФРУКТЫ','#d2dd92','#9b3525'],
    ['С У П Е Р М А Р К Е Т',null,'#9b2732'],['Родные просторы','#a9d8e6','#175180'],
    ['С праздником!','#f3e7d6','#b12835'],['03',null,'#ab6853'],
    ['МЫ ОТКРЫЛИСЬ!','#edeee9','#bd2836'],['АВТОСТОЯНКА','#3d5a89','#f0f3fa'],
    ['С К    Ю Н О С Т Ь','#426688','white'],['СЕКТОР','#e8e4d7','#34557a'],
    ['ЖЕЛЕЗНОДОРОЖНАЯ  5А','#275481','white'],['МИЧУРИНА  5','#346693','white'],
    ['МИЧУРИНА  7','#316c97','white'],['РАБОЧАЯ  2','#2e5990','white'],['РАБОЧАЯ  4','#2e5990','white'],
    ['39','#905a38','#ece3ca'],
    ['ПИЦЦЕРИЯ','#d5d4ce','#2b5087'],['БАННО-ОЗД',null,'#89564a'],
    ['КОМПЛЕКС',null,'#855446'],['ПАРИКМАХЕРСКАЯ','#ebe0c6','#a93b32'],
    ['медицинский центр',null,'#343842'],['ЗДОРОВЬЕ',null,'#303a3e'],
    ['ГИНЕКОЛОГ','#f1eee0','#a32f3f'],['УРОЛОГ  •  УЗИ','#f1eee0','#a32f3f'],
    ['ПРОДАЮ','#ae3933','#fff7dc'],['64','#145593','#fbf7da'],
    ['172','#ece9d8','#1f478a'],['140','#272d28','#e7e5d7'],['2а','#eae7dc','#283129'],['МОЧАЛИНА  144','#2c5391','#ffffff'],
    ['С У П Е Р М А Р К Е Т','#838889','#f9f8f2'],
    ['РАКИ','#e2dfd3','#912c2c'],['ПРОДАМ','#ae302e','white'],['Титовка','#efede3','#263032'],
    ['109','#27599b','#ecebdc'],['202','#ebe8db','#333734'],
    ['131','#2d756e','#e6d9bb'],['ПРОДАЕТСЯ','#9a3634','#faf3dc'],
    ['218','#266297','#e3e1cf'],['222','#6d372c','#ebe2cf'],
    ['МАСТЕРСКАЯ','#ddc166','#3d3123'],
    ['65','#345799','#eeeae0'],['134','#e5e3d8','#28262a'],['138','#dedbd1','#302722'],
    ['59','#ede9de','#293148'],['61','#ddd8c9','#27262a'],['63','#e8e2d1','#322723'],
    ['49','#314663','#f4e3a9'],['ЛЕНИНА  81',null,'#f3dbb3'],['Ленина  78','#2e5690','#fffbed'],['Ленина  87','#2e5690','#fffbed'],
    ['←   АЙСБЕРГ','#2e5690','#f4f4f1'],['Маслодельный завод','#245fa6','#fff9ec'],
    ['ЖЕНСКАЯ ОДЕЖДА','#f5ece6','#922739'],['ЛОМБАРД','#7f2826','#ffc433'],['ВНИМАНИЕ','#e2ae27','#282726']
  ];
  // Width follows the inscription. A two-digit house plate should not
  // occupy (or be stretched from) a whole cinema marquee. Leave the first
  // 256 px under y=1024 for the wall finishes and the first two rows for
  // the square icons. All signs continue to share one material.
  const rows=[];
  for(let y=256;y<832;y+=64)rows.push({y,x:0,h:64});
  for(let y=832;y+40<=2048;y+=40)rows.push({y,x:y+40>1024?256:0,h:40});
  function reserve(w,h){
    const row=rows.find(r=>r.h===h&&r.x+w<=2048);
    if(!row)return;
    const x=row.x;
    row.x+=w;
    return [x,row.y];
  }
  // Three rows of cast concrete diamonds on the paired cantilever slabs.
  // The ridges catch light on opposite sides. The atlas replaces hundreds
  // of tiny prisms per stairwell at the same apparent scale.
  paint('castPanel',192,64,()=>{
    rect(0,0,192,64,'#dddcd5');
    for(let i=0;i<9;i++)for(let j=0;j<3;j++){
      const x=12+21*i,y=12+20*j;
      const corners=[[x-10,y-9.3],[x+10,y-9.3],[x+10,y+9.3],[x-10,y+9.3]];
      for(let f=0;f<4;f++){
        g.fillStyle=['#fffefa','#d1d1cb','#afa99f','#eeeae2'][f];
        g.beginPath();g.moveTo(x,y);g.lineTo(...corners[f]);
        g.lineTo(...corners[(f+1)%4]);g.fill();
      }
    }
    rect(0,0,192,3,'#9b9686');rect(0,60,192,4,'#aea99d');
  },...reserve(192,64));
  for(const light of [false,true])paint(light?'pvcFrame':'steelFrame',128,64,()=>{
    const trim=light?'#f4f2e9':'#383c3c';
    rect(0,0,128,64,trim);
    for(let i=0;i<5;i++){
      const x=3+i*24.8;
      vertical(x,4,22,12,'#97abba','#879ba6');
      vertical(x,19,22,42,i===3?'#aabcc0':'#8699a6',i%3===0?'#36454b':'#555e61');
      g.beginPath();g.moveTo(x,19);g.lineTo(x+22,19);g.lineTo(x+22,39-i*2);
      g.lineTo(x,47-i*2);g.fillStyle='#efeada30';g.fill();
      if(light&&i<2)rect(x,19,22,42,'#e1dbd18f');
    }
    rect(0,61,128,3,'#cecec6');
  },...reserve(128,64));
  paint('gardenSlats',192,64,()=>{
    for(let i=0;i<17;i++){
      const x=4+i*10.91;
      g.beginPath();g.moveTo(x,63);g.lineTo(x,7);g.lineTo(x+3.46,3);
      g.lineTo(x+7,7);g.lineTo(x+7,63);g.fillStyle='#f8f6ea';g.fill();
      rect(x+5.9,7,1.3,56,'#9a9488');rect(x+3,17,1.1,1.7,'#6c6860');
    }
    rect(0,15,192,3.8,'#dcdace');rect(0,52,192,3.7,'#deded8');
  },...reserve(192,64));
  paint('vineFence',128,64,()=>{
    g.strokeStyle='#efece3';g.lineWidth=2.4;
    for(let i=-6;i<13;i++)for(const d of [-1,1]){
      g.beginPath();g.moveTo(i*12.4,64);g.lineTo(i*12.4+64*d,0);g.stroke();
    }
    rect(0,55,128,9,'#bdb9ac');rect(0,2,128,3,'#e6e3d8');
  },...reserve(128,64));
  // Two cutouts for the unclipped side of a country lane. Blade tips
  // are transparent, so the tufts break the outline in both directions.
  for(const yellow of [true,false])paint(yellow?'weedsYellow':'weeds',192,64,()=>{
    let state=yellow?19:37;
    const random=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
    const tones=['#667137','#829545','#937c42','#9f9e48','#6c8139','#bbad68'];
    for(let k=0;k<14;k++){
      const centre=random()*159+16,top=16+40*random();
      for(let j=0;j<20;j++){
        const d=(random()-.5)*35,H=top*(.43+.56*random()),x=centre+(random()-.5)*10;
        g.beginPath();g.moveTo(x-1.6,64);
        g.quadraticCurveTo(x+d*.31,64-H*.69,x+d,64-H);
        g.quadraticCurveTo(x+d*.32+2,64-H*.68,x+1.6,64);
        g.fillStyle=tones[Math.floor(tones.length*random())];g.fill();
        if(j===0&&yellow){
          circle(x+d,64-H,3,'#93772e');circle(x+d,62-H,2.4,'#e1ba43');
        }
      }
    }
  },...reserve(192,64));
  paint('volodarskogo',224,64,()=>{
    rect(0,0,224,64,'#dfddd3');
    rect(4,4,216,56,'#504c43');rect(6,6,212,52,'#e1dfd7');
    text('улица',112,17,19,'#443e36',93);
    text('ВОЛОДАРСКОГО',112,41,26,'#342f28',201);
  },...reserve(224,64));
  paint('gardenWire',128,64,()=>{
    g.strokeStyle='#e7e7dc';g.lineWidth=.85;
    for(let i=-13;i<25;i++)for(const d of [-1,1]){
      g.beginPath();g.moveTo(i*5.7,64);g.lineTo(i*5.7+48*d,0);g.stroke();
    }
  },...reserve(128,64));
  paint('gardenScallops',192,64,()=>{
    for(let i=0;i<21;i++){
      const x=6+i*9,h=4+12*Math.abs(Math.cos(i*.157));
      rect(x,h,4.7,60-h,'#e2dfd0');rect(x+3.86,h,.84,60-h,'#a8b0ad');
    }
    rect(0,28,192,3.8,'#498e9f');rect(0,52,192,3.7,'#437e8e');
  },...reserve(192,64));
  paint('stationery',192,64,()=>{
    rect(0,0,192,64,'#795b43');
    for(let i=0;i<6;i++)rect(0,6+i*7,192,1,'#c3aea3');
    g.fillStyle='#fffeea';g.font='italic bold 27px Georgia';g.textAlign='center';
    g.textBaseline='middle';g.fillText('Канцелярская',79,21,148);g.fillText('лавка',84,46,99);
    g.beginPath();g.moveTo(143,43);g.quadraticCurveTo(144,17,185,5);
    g.quadraticCurveTo(177,38,148,42);g.fill();
    g.beginPath();g.moveTo(136,54);g.lineTo(180,10);g.strokeStyle='#705743';g.lineWidth=1.5;g.stroke();
    g.beginPath();g.moveTo(135,56);g.lineTo(146,45);g.strokeStyle='#fffeea';g.lineWidth=2;g.stroke();
  },...reserve(192,64));
  paint('boardSkin',192,64,()=>{
    rect(0,0,192,64,'#c6a575');
    for(let i=0;i<1017;i++){
      const x=192*(i*.246931%1),y=64*(i*.142119%1);
      g.fillStyle=['#a88e62','#d9be92','#b49871','#cbae86','#e5c28a'][i%5];
      g.beginPath();g.moveTo(x,y);g.lineTo(x+2*Math.sin(i),y+1.6);g.lineTo(x+5.73*Math.cos(i),y+5.5*Math.sin(i));g.fill();
    }
  },...reserve(192,64));
  paint('buildingWrap',128,64,()=>{
    rect(0,0,128,64,'#b2aaa1');
    for(let j=0;j<4;j++)for(let i=-1;i<4;i++){
      const x=i*36+(j%2)*18,y=j*16;
      rect(x,y+5,23,2,'#963e31');rect(x+4,y+8,21,1,'#963e31');
      rect(x+29,y+5,1,1,'#838077');
    }
    rect(0,31,128,1,'#7c7771');
  },...reserve(128,64));
  for(const n of [3,4,6,8,13,15,'13R',52,54,56,60])paint('blueTab'+n,96,64,()=>{
    const blue='#284577';
    rect(2,1,92,16,blue);
    text([3,4,8,52,54,56,60].includes(n)?'ФРУНЗЕ':n==='13R'?'ЖЕЛЕЗНОДОРОЖНАЯ':'МИЧУРИНА',48,10,12,'white',88);
    rect(21,17,54,30,blue);
    g.fillStyle=blue;g.beginPath();g.moveTo(20,46);g.lineTo(76,46);g.lineTo(48,63);g.fill();
    text(String(parseInt(n,10)),48,34,32,'#f8f6df',47);
  },...reserve(96,64));
  // Paint is missing below the arc and along the seams on Frunze.
  for(const [id,bg,ink] of [['frRose','#dddcd5','#a54c3a'],['frGold','#d6ac74','#eee9dc'],
    ['frCream','#d9c6a9','#f3eee1']])paint(id,192,64,()=>{
    rect(0,0,192,64,bg);
    if(id!=='frRose'){
      g.fillStyle=ink;
      g.beginPath();g.ellipse(96,0,75,54,0,0,Math.PI);g.fill();
    }else for(const x of [37,155]){
      g.fillStyle=ink;
      g.beginPath();g.arc(x,64,29,Math.PI,Math.PI*2);g.fill();
    }
    for(let i=0;i<148;i++){
      const w=(13*i+7)%194,y=(i*43+i*i+94)%64;
      rect(w,y,1+i%3,1+i%2,i%5?'#4a312017':'#ebf3ee39');
    }
    for(const k of [1,187])rect(k,0,4,64,'#795c4437');
    rect(0,0,192,3,'#f1efe430');rect(0,60,192,4,'#352f3049');
  },...reserve(192,64));
  // Faded mural above the one-storey west wing at Frunze 8.
  paint('frHeraldry',64,64,()=>{
    rect(0,0,64,64,'#b04b57');
    rect(0,0,21,19,'#cccfc0');
    for(const [x,y,c] of [[1,1,'#b7b488'],[12,1,'#a6b0bd'],[1,11,'#677f68'],[12,11,'#9b615a']])
      rect(x,y,8,7,c);
    rect(7,6,7,8,'#767f97');circle(11,10,2.4,'#c29c41');
    const ink='#e1bb62';
    for(const x of [12,52]){
      g.beginPath();g.strokeStyle=ink;g.lineWidth=3.12;g.arc(x,35,6.5,.87,Math.PI-.87,true);g.stroke();
      for(const d of [-1,1])rect(x+d*5-2.35,39,4.7,2.6,ink);
    }
    rect(22,46,20,2,ink);rect(23,42,18,3,ink);
    for(let i=0;i<4;i++)rect(24+i*.67,38-i*4,16-1.34*i,3,ink);
    rect(26,22,12,2,ink);rect(27,18,10,3,ink);rect(28,15,8,2,ink);
    rect(31,8,2,7,ink);rect(32,8,6,3,'#e4d7b1');
    for(let k=0;k<110;k++)rect(19*k%64,(k*k+37*k+2)%64,1,1,'#eee4c51c');
    rect(1,1,62,62,'#c7b78931');
  },...reserve(64,64));
  paint('frVent',96,64,()=>{
    rect(0,0,96,64,'#d7cdb5');
    for(let j=0;j<4;j++)for(let i=0;i<3;i++){
      const x=6+29*i,y=6+j*14;
      rect(x,y,25,11,'#817971');rect(x+3,y+1,19,7,'#403d3d');
    }
  },...reserve(96,64));
  paint('frDiamond',96,64,()=>{
    rect(0,0,96,64,'#364452');
    for(let x=0;x<96;x+=6)rect(x,0,2,64,'#1c3038');
    for(const x of [5,13,22,72,80,88])rect(x,18,4,28,'#ebeadf');
    g.fillStyle='#e7e8d9';g.beginPath();g.moveTo(48,4);g.lineTo(68,32);
    g.lineTo(48,60);g.lineTo(28,32);g.fill();
  },...reserve(96,64));
  paint('frCurtain',192,64,()=>{
    for(let i=0;i<64;i++){
      rect(i*3,0,3,64,['#7a989e','#7c9a9f','#92adae','#97aeb6','#8da4a7'][i%5]);
    }
    for(let j=0;j<5;j++)rect(j*48,0,3,64,'#bcd1cf');
    for(let y=1;y<64;y+=4)rect(0,y,192,1,'#66757980');
    rect(0,0,192,4,'#6f7a7c');rect(0,61,192,3,'#595f68');
  },...reserve(192,64));
  paint('grille',96,64,()=>{
    rect(2,2,92,3,'#334d58');rect(2,59,92,3,'#334d58');
    for(let i=3;i<95;i+=15)rect(i,3,2,59,'#335260');
    for(let i=3;i<94;i+=30){
      g.strokeStyle='#364b53';g.lineWidth=1.5;g.beginPath();g.moveTo(i+1,32);
      g.lineTo(i+16,6);g.lineTo(i+31,32);g.lineTo(i+16,59);g.closePath();g.stroke();
    }
  },...reserve(96,64));
  // A 12-course silicate brick strip, painted timber siding and galvanized
  // fence metal. Varying the proportions is useful for short walls and gates.
  paint('whitewash',192,64,()=>{
    rect(0,0,192,64,'#ddd8cf');
    for(let j=0;j<12;j++)for(let i=0;i<13;i++){
      const n=243+(i*19+j*59+i*j*17)%13;
      rect((i-(j%2)*.5)*16,j*64/12,15.46,4.76,'rgb('+n+','+n+','+(n-2)+')');
    }
  },...reserve(192,64));
  paint('sidings',192,64,()=>{
    rect(0,0,192,64,'#f3f0e9');
    for(let j=0;j<7;j++){
      rect(0,j*64/7,192,1.24,'#d0cdc7');
      rect(0,j*64/7+1.24,192,1.24,'#ffffff');
    }
  },...reserve(192,64));
  paint('fluted',128,64,()=>{
    rect(0,0,128,64,'#f6f5f2');
    for(let i=0;i<16;i++){
      rect(i*8,0,1.91,64,'#d0cfcc');
      rect(i*8+1.91,0,1.35,64,'#dbd8d1');
      rect(i*8+3.26,0,1.58,64,'#ffffff');
      for(const j of [7,56])rect(i*8+1,j,1.2,1.1,'#858382');
    }
  },...reserve(128,64));
  for(const label of ['АВТОСЕРВИС','ШИНОМОНТАЖ'])paint('service'+label,208,64,()=>{
    rect(0,0,208,64,'#2c3037');
    text(label,104,34,52,'#edece8',198);
  },...reserve(208,64));
  paint('borWarning',240,64,()=>{
    rect(0,0,240,64,'#efcb39');
    text('ВНИМАНИЕ!',120,17,26,'#ae3020',204);
    text('ПАРКОВАЯ ЗОНА',120,39,16,'#3b3426',211);
    text('КАТЕГОРИЧЕСКИ ЗАПРЕЩЕНО',120,55,12,'#922b20',227);
  },...reserve(240,64));
  paint('borRules',240,64,()=>{
    rect(0,0,240,64,'#efcb39');
    text('1. ВЪЕЗЖАТЬ В ЛЕС НА МАШИНЕ',120,10,11,'#443a2b',214);
    text('2. РАЗВОДИТЬ КОСТРЫ',120,24,11,'#443a2b',213);
    text('3. ОСТАВЛЯТЬ В ЛЕСУ БЫТОВОЙ МУСОР',120,38,10,'#443a2b',216);
    for(const t of [50,54])rect(41,t,158,1.49,'#845515');
  },...reserve(240,64));
  paint('mayTitle',208,64,()=>{
    rect(0,0,208,64,'#edeadd');
    text('САНАТОРИЙ',104,21,21,'#5a6569',188);
    text('«ПЕРВОЕ МАЯ»',104,45,19,'#525e69',193);
  },...reserve(208,64));
  // Random-faced flagstone with recessed mortar. Shared by the pitched
  // house and the short return adjoining its three-light window.
  paint('ochreStone',216,64,()=>{
    rect(0,0,216,64,'#a0947a');
    const jitter=(i,j)=>Math.sin(i*37.2+j*21.84)*2.46;
    const corner=(i,j)=>[i*13+(j%2?7:1)+jitter(i,j),j*7.7+jitter(i+3,j+11)*.819];
    const colors=['#73614a','#826d56','#846748','#64533d','#95765a','#756146','#a08462'];
    for(let i=-1;i<=17;i++)for(let j=-1;j<=9;j++){
      const pts=[corner(i,j),corner(i+1,j),corner(i+1,j+1),corner(i,j+1)];
      const line=(a,b,t)=>g.lineTo(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t);
      g.beginPath();
      for(let k=0;k<4;k++){
        line(pts[k],pts[(k+1)%4],.14);
        line(pts[k],pts[(k+1)%4],.88);
      }
      g.closePath();
      g.fillStyle=colors[Math.abs(i*47+j*83+i*j*21)%colors.length];g.fill();
      g.strokeStyle='#b9a489';g.lineWidth=.597;g.stroke();
      g.beginPath();line(pts[0],pts[1],.223);line(pts[0],pts[1],.739);
      g.strokeStyle='#c9b396';g.lineWidth=.462;g.stroke();
    }
  },...reserve(216,64));
  paint('127',112,64,()=>{
    rect(0,0,112,64,'#23519b');
    text('ул. МОЧАЛИНА',56,12,14,'#f4f3df',103);
    text('127',56,41,38,'#f4f3df',90);
  },...reserve(112,64));
  paint('mayPlaque',112,64,()=>{
    rect(0,0,112,64,'#d4b69a');
    for(let i=0;i<2;i++){
      const d=i*4;
      g.beginPath();g.moveTo(2+d,2+d);g.lineTo(110-d,2+d);g.lineTo(110-d,28-d);
      g.bezierCurveTo(87,28-d,83,54-d,56,62-d);g.bezierCurveTo(29,54-d,23,28-d,2+d,28-d);
      g.fillStyle=i?'#3c5a80':'#e9dfcd';g.fill();
    }
    text('МОЧАЛИНА',56,17,14,'white',93);text('7',56,37,23,'white',31);
  },...reserve(112,64));
  for(const n of [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,22])paint('borNo'+n,48,40,()=>{
    rect(0,0,48,40,'#e1dfd3');
    text(String(n),24,21,26,'#262723',40);
  },...reserve(48,40));
  paint('bends',64,64,()=>{
    g.scale(.5,.5);
    triangle(64,64,62,'#bb2420');
    triangle(64,64,49,'#faf9ef');
    g.beginPath();g.moveTo(58,96);g.lineTo(58,86);
    g.bezierCurveTo(58,74,78,79,78,65);g.lineTo(78,61);
    g.bezierCurveTo(78,52,60,55,60,44);g.lineTo(60,40);
    g.strokeStyle='#16252c';g.lineWidth=10;g.stroke();
  },...reserve(64,64));
  paintPineBoards({rect,circle,paint,reserve,text,vertical});
  paintAgrosnabSigns({g,rect,circle,paint,reserve,text,vertical});
  paintSpanBoards({g,rect,paint,reserve,text});
  paintDokSigns({g,rect,circle,text,paint,reserve});
  paintDokKioskSigns({g,rect,circle,text,paint,reserve});
  paintDokTablets({g,rect,circle,text,paint,reserve});
  paintLukoshko({g,rect,circle,paint,reserve,text,vertical});
  paintGrillDetails({g,rect,circle,paint,reserve,text,vertical});
  paintMeadowPlates({g,rect,circle,paint,reserve,text});
  paintPrichal({g,rect,circle,paint,reserve,text,vertical});
  paintLionGate({g,rect,circle,paint,reserve});
  paint('tihShelf',240,64,()=>{
    rect(0,0,240,64,'#eee8d7');rect(3,3,234,58,'#fcf9e9');
    text('М А Г А З И Н',104,14,18,'#20654d',153);
    rect(2,24,237,33,'#318454');rect(2,25,196,29,'#c53732');
    text('ПРОДУКТЫ',100,41,28,'#fffdf4',187,'Georgia');
    circle(216,32,21,'#22824d');circle(216,32,19,'#fff3bb');
    text('24',216,29,25,'#b33a2e',32);
    text('ЧАСА',216,44,8,'#084d38',22);
  },...reserve(240,64));
  paint('tihBeer',112,64,()=>{
    vertical(0,0,112,64,'#36a2d0','#f0f3db');circle(22,35,16,'#f8f6df');
    rect(12,21,17,29,'#b8680e');rect(14,24,6,24,'#f1bc2c');
    for(let i=0;i<5;i++)circle(13+i*3.4,22-i%2*4,4,'#fefef4');
    text('ПИВО',70,27,24,'#14346b',65,'Georgia');
    text('НА РАЗЛИВЪ',71,45,13,'#364c67',68);
  },...reserve(112,64));
  paint('tihSweet',32,64,()=>{
    rect(0,0,32,64,'#faeaad');
    Array.from('СЛАСТЕНА').forEach((e,i)=>text(e,16,6+7.396*i,9,i%2?'#2a8034':'#c53c29',22));
  },...reserve(32,64));
  paint('tihSchedule',80,64,()=>{
    rect(0,0,80,64,'#d7d2bd');rect(2,2,76,15,'#345889');
    text('Шебекино',40,10,12,'#fcf6e3',70);
    for(let i=0;i<6;i++)for(let j=0;j<4;j++)rect(5+j*18,21+i*6,10+(i*j)%7,2,'#645f58');
  },...reserve(80,64));
  paintStoneYards(g,{rect,text,circle,paint,reserve,vertical});
  paintFireNotice(g,{rect,paint,reserve});
  paintTwoRiversSigns(g,{rect,paint,reserve});
  function sign(s,bg,fg){
    if(slots.has(s))return;
    const units=s.length-.48*(s.match(/\s/g)||[]).length;
    const width=h=>Math.min(h===64?512:320,16*Math.ceil((units*16+20)*h/640));
    let h=64,w=width(h),at=reserve(w,h);
    if(!at){
      h=40;w=width(h);at=reserve(w,h);
    }
    if(!at)throw new Error('Street sign atlas full at '+s);
    paint(s,w,h,()=>{
      const limit=w-Math.max(9,w*.063),font=s.includes('СЧАСТЬЕ')?'Georgia':'Arial';
      const size=h*(s.length<8?.81:.682);
      if(bg)rect(0,0,w,h,bg);
      else text(s,w*.5+h*.04,h*.566,size,'#662521',limit,font);
      if(s==='СВЯЗНОЙ')['#00a4ae','#fb8954','#d2556d','#baeb6b','#656596'].forEach((c,i)=>rect(i*w/5,h*.84,w/5+.5,h*.16,c));
      text(s,w*.5,h*.522,size,fg,limit,font);
    },...at);
  }
  panels.forEach(p=>sign(...p));
  for(let i=0;i<23;i++){
    const at=reserve(48,40);
    if(!at)throw new Error('No room for kiosk numbers');
    paint(i<6?'аптека'+i:'stall'+(i-5),48,40,()=>{
      rect(0,0,48,40,i<6?'#23804e':'#24788a');
      text(i<6?'АПТЕКА'[i]:String(i-5),24,21,34,i<6?'white':'#ffe66e',43);
    },...at);
  }
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
  const material=new T.MeshLambertMaterial({map,vertexColors:true,side:T.DoubleSide,alphaTest:.3});
  const colorCache=new Map();
  function color(hex){
    if(!colorCache.has(hex))colorCache.set(hex,new T.Color(hex));
    return colorCache.get(hex);
  }
  return {material,slots,color,sign,refresh(){map.needsUpdate=true}};
}

function createStreetMesh(T,palette,trees){
  const vertices=[],uv=[],rgb=[],elements=[],flats=new Map(),group=new T.Group();
  function vertex(p,s,t,c,f){
    vertices.push(...p);uv.push(s,t);rgb.push(c.r*f,c.g*f,c.b*f);
  }
  // Quad order is bottom left, bottom right, top right, top left.
  function quad(a,b,c,d,hex,m='',light=1,left=0,right=1){
    const idx=vertices.length/3,colour=palette.color(hex);
    const [l,v,r,V]=palette.slots.get(m)||palette.slots.get('');
    const u=l+(r-l)*left,U=l+(r-l)*right;
    vertex(a,u,v,colour,light);vertex(b,U,v,colour,light);
    vertex(c,U,V,colour,light);vertex(d,u,V,colour,light);
    elements.push(idx,idx+1,idx+2,idx,idx+2,idx+3);
  }
  function tri(a,b,c,hex,light){
    const idx=vertices.length/3,col=palette.color(hex);
    for(const p of [a,b,c])vertex(p,.028,.97,col,light);
    elements.push(idx,idx+1,idx+2);
  }
  const shade=(dx,dz)=>1.04+.061*dz-.061*dx;
  function frame(x,y,z,a=0){
    const u=Math.cos(a),v=Math.sin(a),s=shade(v,u);
    const p=(w,h,t=0)=>[x+w*u+t*v,y+h,z-w*v+t*u];
    function plane(w,h,t,width,height,color,m='',light=s){
      const l=w-width/2,r=w+width/2;
      quad(p(l,h,t),p(r,h,t),p(r,h+height,t),p(l,h+height,t),color,m,light);
    }
    function box(w,h,t,width,height,depth,hex,m=''){
      const l=w-width/2,r=w+width/2,f=t+depth/2,b=t-depth/2,H=h+height;
      plane(w,h,f,width,height,hex,m);
      plane(w,h,b,width,height,hex,m,shade(-v,-u));
      quad(p(r,h,f),p(r,h,b),p(r,H,b),p(r,H,f),hex,'',shade(u,-v));
      quad(p(l,h,b),p(l,h,f),p(l,H,f),p(l,H,b),hex,'',shade(-u,v));
      quad(p(l,H,f),p(r,H,f),p(r,H,b),p(l,H,b),hex,'',1.05);
      quad(p(l,h,b),p(r,h,b),p(r,h,f),p(l,h,f),hex,'',.46);
    }
    function disk(w,h,t,rad,hex,light=.8,N=12){
      const center=p(w,h,t);
      for(let i=0;i<N;i++){
        const a=i*2*Math.PI/N,b=(i+1)*2*Math.PI/N;
        tri(center,p(w+Math.sin(a)*rad,h+Math.cos(a)*rad,t),p(w+Math.sin(b)*rad,h+Math.cos(b)*rad,t),hex,light);
      }
    }
    function post(w,h,t,rad,height,hex,rTop=rad,N=6){
      for(let i=0;i<N;i++){
        const a=i*2*Math.PI/N,b=(i+1)*2*Math.PI/N;
        const pt=(q,r,Y)=>p(w+Math.sin(q)*r,Y,t+Math.cos(q)*r);
        quad(pt(a,rad,h),pt(b,rad,h),pt(b,rTop,h+height),pt(a,rTop,h+height),hex,'',.74+.23*Math.cos(a+.5));
      }
    }
    return {p,box,plane,disk,post,s,u,v,a};
  }
  function tree(index,x,y,z,height,angle,tint,aspect=1,lift=0){
    const [ratio,mat]=trees[index];
    if(!flats.has(mat))flats.set(mat,{positions:[],uv:[],rgb:[],idx:[]});
    const geo=flats.get(mat),color=palette.color(tint);
    const dx=Math.cos(angle)*height*ratio*aspect/2,dz=Math.sin(angle)*height*ratio*aspect/2;
    const i=geo.positions.length/3,cut=index>=5?.077:.113,b=y+height*cut+lift;
    geo.positions.push(x-dx,b,z-dz,x+dx,b,z+dz,x+dx,y+height,z+dz,x-dx,y+height,z-dz);
    geo.uv.push(0,cut,1,cut,1,1,0,1);geo.idx.push(i,i+1,i+2,i,i+2,i+3);
    for(let j=0;j<4;j++)geo.rgb.push(color.r,color.g,color.b);
  }
  function mesh(v,t,c,i,m){
    if(!i.length)return;
    const geometry=new T.BufferGeometry();
    for(const [name,arr,k] of [['position',v,3],['uv',t,2],['color',c,3]])
      geometry.setAttribute(name,new T.Float32BufferAttribute(arr,k));
    geometry.setIndex(i);geometry.computeBoundingSphere();
    if(m===palette.material)geometry.computeVertexNormals();
    group.add(new T.Mesh(geometry,m));
  }
  function finish(){
    mesh(vertices,uv,rgb,elements,palette.material);
    for(const [mat,o] of flats)mesh(o.positions,o.uv,o.rgb,o.idx,mat);
    return group;
  }
  // Cylindrical segments between any two points in world coordinates.
  // Used for leaning poles, catenaries, braces and lamp arms.
  function rod(a,b,r,color,sides=5,top=r){
    const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],len=Math.hypot(dx,dy,dz);
    if(len<.0001)return;
    const d=Math.hypot(dx,dz),u=d?dz/d:1,v=d?-dx/d:0;
    const q=(p,r,i)=>{
      const t=2*Math.PI*i/sides,c=r*Math.cos(t),s=r*Math.sin(t)/len;
      return [p[0]+u*c+dy*v*s,p[1]+(dz*u-dx*v)*s,p[2]+v*c-dy*u*s];
    };
    for(let i=0;i<sides;i++){
      quad(q(a,r,i),q(a,r,i+1),q(b,top,i+1),q(b,top,i),color,'',.85+.12*Math.sin(i*2));
    }
  }
  function wire(a,b,sag=.43,r=.014,color='#3a3b38',steps=10){
    let prev=a;
    for(let j=1;j<=steps;j++){
      const t=j/steps,q=a.map((v,k)=>v+(b[k]-v)*t);
      q[1]-=4*t*(1-t)*sag;
      rod(prev,q,r,color,3);prev=q;
    }
  }
  // Rotate just this vehicle into the tangent plane. All the glazing, trim
  // and body panels use the same rigid transform as the wheels.
  function park(world,o,draw){
    const start=vertices.length,base=world.ground(o.x,o.z);
    draw();
    const {dx,dz,y}=world.carPlane(o);
    const c=1/Math.hypot(dx,1,dz),u=-dx*c,v=-dz*c;
    for(let i=start;i<vertices.length;i+=3){
      const X=vertices[i]-o.x,Y=vertices[i+1]-base,Z=vertices[i+2]-o.z;
      const dip=X*u+Z*v,shift=Y-dip/(1+c);
      vertices[i]+=shift*u;
      vertices[i+1]=y+c*Y-dip;
      vertices[i+2]+=shift*v;
    }
  }
  return {quad,tri,frame,tree,rod,wire,finish,park};
}

function drawStreetBuilding(T,batch,world,h,model,quality){
  const {p,id,x,z,seed,type}=h, {frame,tri,quad}=batch;
  if(model.lukoshko)return drawLukoshko(batch,world,h,model,quality);
  if(model.archWing)return drawTitovkaArches(batch,world,h,model,quality);
  if(model.brickShell)return drawBrickShell(batch,world,model,quality);
  if(model.tikhvin)return drawTikhvinBuilding(batch,world,model,quality);
  if(model.upperYard)return drawUpperYard(batch,world,h,model,quality);
  if(model.pineGable)return drawPineGable(batch,world,h,quality);
  if(model.dokHall)return drawDokHall(T,batch,world,h,quality);
  if(model.dokKiosk)return drawDokKioskBuilding(batch,world,h,quality);
  if(model.dokStop)return drawDokStopHouse(batch,world,h,quality);
  if(model.dok)return drawDokuchaevaHouse(batch,world,h,quality);
  if(model.agrosnab)return drawAgrosnabBuilding(batch,world,h,quality);
  if(model.grill)return drawFrunzeGrill(batch,world,quality);
  if(model.hall80)return drawMarketHall(T,batch,world,h,quality);
  if(model.ringSections)return drawRingSections(T,batch,world,h,model,quality);
  if(model.wings)return drawStreetWings(T,batch,world,h,model,quality);
  const walls=[];let area=0,base=0,longest=0;
  const ring=[];
  for(let i=0;i<p.length;i+=2){
    const j=(i+2)%p.length,u=p[i],v=p[i+1],U=p[j],V=p[j+1];
    const d=Math.hypot(U-u,V-v);
    ring.push(new T.Vector2(u,v));area+=u*V-U*v;
    base+=world.ground(u,v)*2/p.length;
    if(d>longest)longest=d;
    walls.push({u,v,U,V,d});
  }
  if(model.church)return drawLeninaChurch(batch,h,world.ground(x,z),quality,model.spire);
  if(model.works)return drawPumpHouse(batch,h,base,quality);
  if(type==='stage'){
    const a=walls[2];
    return drawSquareStage(batch,frame(x,base,z,Math.atan2(a.v-a.V,a.U-a.u)),a.d,walls[1].d,quality);
  }
  if(model.sill)base=world.ground(...model.sill);
  base+=model.platform||0;
  const winding=area<0?1:-1;
  area=Math.abs(area)/2;
  const wide=longest>19,low=area<56||type==='shed';
  const big=type==='hall'||area>1200;
  const floors=model.floors||h.levels||(type==='flat'?(wide?4:2):big||low?1:area>290?2:1);
  const privateHouse=floors<3&&!wide&&!model.shop&&area<300;
  const height=floors*(model.floorHeight||(low?2.45:type==='hall'?6:privateHouse?2.85:3.06))+.45;
  const wallColor=model.color||(privateHouse?
    ['#e7d6b3','#e5b694','#b47a52','#d0b38b','#e2dfd1','#b7c8b9','#d7caba'][seed%7]:
    ['#c7c1ad','#e6ceaa','#d9b393','#e0cfbd','#d5d3c7','#c99c78'][seed%6]);
  const roofColor=model.roof||['#87665e','#6d796f','#8b8b83','#98574b','#6d7f85','#9d9685'][seed%6];
  const flat=model.flatRoof||model.shape==='flat'||h.passage||
    (!model.shape&&!model.roof&&(floors>=4||big||type==='shop'||low));
  const top=base+height,highest=base+height+.2;
  const clearance=3.18;
  // A road through an arch only cuts the ground storey. Rebuild the plinth
  // around its two jambs, leaving the complete shell and ceilings overhead.
  const holes=[];
  if(h.passage){
    for(const hole of h.passage.holes){
      const cut=[];
      for(let i=0;i<hole.length;i+=2){
        const j=(i+2)%hole.length,u=hole[i],v=hole[i+1],U=hole[j],V=hole[j+1];
        walls.push({u,v,U,V,d:Math.hypot(U-u,V-v)});
        cut.push(new T.Vector2(u,v));
      }
      holes.push(cut);
    }
    for(const wing of h.passage.walls){
      for(let i=0;i<wing.length;i+=2){
        const j=(i+2)%wing.length,u=wing[i],v=wing[i+1],U=wing[j],V=wing[j+1];
        const d=Math.hypot(U-u,V-v);
        if(d<.02)continue;
        const face=frame((u+U)/2,base,(v+V)/2,Math.atan2(v-V,U-u));
        const bottom=Math.min(-.46,world.ground(u,v)-base-.25,world.ground(U,V)-base-.25);
        face.plane(0,bottom,0,d,clearance-bottom,wallColor,'',.65);
        face.box(0,bottom,0,d,.46-bottom,.055,'#775249');
        if(d>5.6){
          const n=Math.max(1,Math.floor(d/2.95));
          for(let k=0;k<n;k++){
            const mid=d*((k+.5)/n-.5);
            for(const sign of [-1,1])face.plane(mid,.93,sign*.038,1.3,1.52,'white','window4',.73);
          }
        }
      }
    }
  }
  if(model.schoolSite==='classroom')drawSchoolTops(batch,ring,top,quality);
  const faces=T.ShapeUtils.triangulateShape(ring,holes);
  if(holes.length)ring.push(...holes.flat());
  const principal=walls[model.ridge]||walls.find(w=>w.d===longest);
  const ux=(principal.U-principal.u)/principal.d,uz=(principal.V-principal.v)/principal.d;
  let l=Infinity,r=-Infinity,b=Infinity,f=-Infinity;
  for(const {x:u,y:v} of ring){
    l=Math.min(l,u*ux+v*uz);r=Math.max(r,u*ux+v*uz);
    b=Math.min(b,v*ux-u*uz);f=Math.max(f,v*ux-u*uz);
  }
  const roofHeight=flat?0:model.pitch||Math.min(3.2,(r-l)*.235,(f-b)*.224);
  const rise=(model.shape==='gabled'?f-b:Math.min(r-l,f-b))/2;
  function slope(u,v){
    const q=u*ux+v*uz,t=v*ux-u*uz;
    if(model.shape==='gabled')return [Infinity,Infinity,t-b,f-t];
    return [q-l,r-q,t-b,f-t];
  }
  function roofY(u,v){return top+.075+roofHeight*Math.max(0,Math.min(...slope(u,v)))/Math.max(.01,rise)}
  const peak=p=>[p.x,roofY(p.x,p.y),p.y];
  if(model.pizza){
    const apex=[x,top+roofHeight,z];
    for(const w of walls)tri([w.u,top+.085,w.v],[w.U,top+.085,w.V],apex,roofColor,.88+(w.u%3)*.033);
  }else if(flat||!quality&&area<90&&!model.carportRow&&!model.tikhvinRow&&!model.westRow){
    for(const [a,b,c] of faces){
      // A lower eaves line at the projecting veranda follows the
      // corrugated pitch instead of leaving a horizontal slab above it.
      tri(...[a,b,c].map(i=>[ring[i].x,top+.075+(model.eaves?.[i]||0),ring[i].y]),
        model.roof||(flat?'#86837b':roofColor),.96);
      if(h.passage)tri(...[a,b,c].map(i=>[ring[i].x,base+clearance,ring[i].y]),'#645e52',.67);
    }
  }else{
    // Clip each roof triangle to the four hip planes. This works for L-shaped
    // and stepped plans without extending a rectangular roof over the street.
    for(const face of faces)for(let k=model.shape==='gabled'?2:0;k<4;k++){
      let poly=face.map(i=>ring[i]);
      for(let j=0;j<4&&poly.length;j++){
        if(j===k)continue;
        const next=[];
        for(let i=0;i<poly.length;i++){
          const a=poly[i],b=poly[(i+1)%poly.length],A=slope(a.x,a.y),B=slope(b.x,b.y);
          const da=A[k]-A[j],db=B[k]-B[j];
          if(da<=0)next.push(a);
          if((da<0&&db>0)||(da>0&&db<0))next.push(a.clone().lerp(b,da/(da-db)));
        }
        poly=next;
      }
      const fan=(pts,c)=>{
        for(let i=1;i<pts.length-1;i++)tri(peak(pts[0]),peak(pts[i]),peak(pts[i+1]),c,[.93,.79,1.02,.86][k]);
      };
      if(!model.roofBands){fan(poly,roofColor);continue}
      // Use one continuous ridge for a line of shops. Split on the exact
      // tenancy boundaries so each bay keeps its own colour of sheet metal.
      for(const [end,tint] of model.roofBands){
        const part=[],rest=[];
        for(let i=0;i<poly.length;i++){
          const a=poly[i],b=poly[(i+1)%poly.length];
          const da=a.x*ux+a.y*uz-l-end,db=b.x*ux+b.y*uz-l-end;
          if(da<=0)part.push(a);
          if(da>=0)rest.push(a);
          if(da*db<0){
            const cut=a.clone().lerp(b,da/(da-db));part.push(cut);rest.push(cut);
          }
        }
        fan(part,tint);poly=rest;
      }
    }
  }
  for(const [i,w] of walls.entries()){
    if(w.d<.08)continue;
    const cx=(w.u+w.U)/2,cz=(w.v+w.V)/2;
    const angle=Math.atan2((w.v-w.V)*winding,(w.U-w.u)*winding);
    const F=frame(cx,base,cz,angle),P=F.p, {plane,box,s}=F;
    const L=w.d,R=L/2,publicSide=i===model.front||i===model.bank||i===model.wrap;
    const bottom=h.passage?clearance:Math.min(-.46,world.ground(w.u,w.v)-base-.25,world.ground(w.U,w.V)-base-.25);
    if(model.prichal){
      drawPrichalFace(batch,F,i,L,height,bottom,quality);
      continue;
    }
    if(model.iceberg){
      drawIcebergFace(batch,F,i,L,height,bottom,quality);
      continue;
    }
    if(model.tit){
      drawTitovkaFace(batch,F,i,L,height,bottom,quality,model);
      continue;
    }
    if(model.service){
      drawServiceFace(batch,F,i,L,height,bottom,quality,model);
      continue;
    }
    if(model.resort){
      drawMayFace(batch,F,i,L,height,bottom,quality,model);
      continue;
    }
    if(model.palace){
      drawPalaceFace(batch,F,i,L,height,bottom,quality,model);
      continue;
    }
    if(model.skeleton){
      drawOpenFrame71(batch,F,i,L,height,bottom,quality);
      continue;
    }
    if(model.veranda){
      drawOrchardVeranda(batch,F,i,L,height,quality,model);
      continue;
    }
    if(model.openSides){
      drawOpenStreetBay(batch,F,i,L,height,bottom,quality,model);
      continue;
    }
    plane(0,bottom,0,L,height+.085-bottom,wallColor,'',s);
    if(!h.passage)plane(0,bottom,.018,L,.46-bottom,low?'#655b50':'#80473d','',s*.84);
    let gablePeak=0;
    if(!flat&&!model.pizza&&(quality||area>=90)){
      // Split a gable at the ridge itself. A regular sample can be a
      // fraction of a metre short of the peak, leaving a gap in the wall.
      const gable=model.shape==='gabled',n=gable?1:Math.max(2,Math.ceil(L/1.6));
      const end=(u)=>{
        const [x,,z]=P(u,height),k=slope(x,z);
        return k[2]-k[3];
      };
      const a0=gable?end(-R):0,a1=gable?end(R):0;
      const seam=a0*a1<0?-R+L*a0/(a0-a1):null;
      gablePeak=model.moch?seam:seam??0;
      const bar=quality&&seam!=null&&model.michurina==='garden'&&i===model.front;
      for(let j=0;j<(seam==null?n:2);j++){
        const ua=seam==null?-R+L*j/n:j?seam:-R,ub=seam==null?-R+L*(j+1)/n:j?R:seam;
        const a=P(ua,height),b=P(ub,height);
        const ay=roofY(a[0],a[2]),by=roofY(b[0],b[2]);
        if(ay<top+.09&&by<top+.09)continue;
        quad(a,b,[b[0],by,b[2]],[a[0],ay,a[2]],wallColor,'',s*.9);
        if(bar){
          const c=model.id===-269?'#483830':model.id===-274?'#87725f':'#e2ddcd';
          batch.rod(P(ua,ay-base,.204),P(ub,by-base,.204),.095,c,5);
          batch.rod(P(ua,ay-base+.05,.118),P(ub,by-base+.05,.118),.113,roofColor,4);
        }
      }
    }
    if(L<1.6)continue;
    if(quality){
      box(0,height-.15,.05,L+.17,.24,flat?.19:.54,flat?'#dad2c1':'#d0c6ae');
      plane(0,height-.28,.024,L,.15,'#463e39','',.52);
      if(!flat)box(0,height+.05,.13,L+.24,.105,.43,roofColor);
      if(L>5&&!low&&!h.passage)box(0,.42,.04,L,.09,.13,'#e1d7bc');
      if(quality>1&&L>8&&!h.passage)box(R-.29,.25,.08,.105,height-.44,.15,'#97816c');
    }
    if(model.pineYard){
      drawPineForkYardFace(batch,F,i,L,height,quality,model.pineYard);
      continue;
    }
    if(model.moch&&drawMochalinaFace(batch,F,i,L,height,bottom,quality,model,gablePeak))continue;
    if(model.frMill&&drawFrunzeMillFace(batch,F,i,L,height,bottom,quality,model))continue;
    if(model.frEast&&drawFrunzeEastFace(batch,F,i,L,height,bottom,quality,model,gablePeak))continue;
    if(model.michExit&&drawMichurinaExitFace(batch,F,i,L,height,bottom,quality,model))continue;
    if(model.orchard&&drawOrchardWall(batch,F,i,L,height,bottom,quality,model,gablePeak))continue;
    if(model.michurina&&drawMichurinaWall(batch,F,i,L,height,bottom,quality,model))continue;
    if(model.sport&&drawStadiumWall(batch,F,i,L,height,bottom,quality,model))continue;
    if(model.schoolSite&&drawSchoolWall(batch,F,i,L,height,bottom,quality,model))continue;
    if(model.parkYard&&drawParkYardFace(batch,F,i,L,height,bottom,quality,model))continue;
    if(model.railShops&&drawRailShopsFace(batch,F,i,L,height,bottom,quality,model))continue;
    if(model.crossing&&drawCrossingFace(batch,F,i,L,height,bottom,quality,model))continue;
    if(model.rail&&drawRailFace(batch,F,i,L,height,bottom,quality,model))continue;
    if(model.coop&&drawCoopFace(batch,F,i,L,height,bottom,quality,model))continue;
    if(model.southeast&&drawLeninaSouthFace(batch,F,i,L,height,bottom,quality,model))continue;
    if(model.southwest&&drawLeninaWestFace(batch,F,i,L,height,bottom,quality,model))continue;
    if(model.museum&&drawMuseumFace(batch,F,i,L,height,bottom,quality,model))continue;
    if(model.ring&&drawRingFace(batch,F,i,L,height,bottom,quality,model))continue;
    if(model.bhz&&drawBhzFace(batch,F,i,L,height,bottom,quality,model))continue;
    if(model.market&&drawMarketFace(batch,F,i,L,height,bottom,quality,model))continue;
    if(model.frunze&&drawFrunzeFace(batch,F,i,L,height,bottom,quality,model))continue;
    if(model.dairy&&drawDairyFace(batch,F,i,L,height,bottom,quality,model))continue;
    if(model.river&&drawNezhegolFace(batch,F,i,L,height,bottom,quality,model))continue;
    if(model.basin&&drawBasinFace(batch,F,i,L,height,bottom,quality,model))continue;
    if(model.boulevard&&drawBoulevardFace(batch,F,i,L,height,bottom,quality,model))continue;
    if(model.cottage&&drawLeninaCottage(batch,F,i,L,height,bottom,quality,model))continue;
    if(model.lane&&drawRabochiyFace(batch,F,i,L,height,bottom,quality,model.lane))continue;
    if(model.trade&&drawTradeFace(batch,F,i,L,height,bottom,quality,model.trade))continue;
    if(model.churchFront&&drawChurchFront(batch,F,i,L,height,bottom,quality,model.churchFront))continue;
    if(model.squareFace&&drawSquareFacade(batch,F,i,L,height,bottom,quality,model.squareFace))continue;
    if(model.pizza||model.office26===i||model.phoneShop===i||model.stationery===i||model.shed32!==undefined){
      drawLeninaCommerce(batch,F,i,L,height,quality,model);
      continue;
    }
    if(i===model.clinic){
      drawClinicFront(batch,F,L,height,quality);
      continue;
    }
    if(model.musicSchool){
      drawMusicSchoolFace(batch,F,i,L,height,quality);
      continue;
    }
    if(model.block&&L<18){
      drawLeninaThirteenEnd(F,i,L,height,quality);
      continue;
    }
    if(i===model.kiosk||model.gable===i){
      // Projecting balconies and the shop flank on the short side at No. 12.
      if(model.kiosk===i){
        drawGrocery(F,L,height,quality);
        continue;
      }
      const {pediment}=streetClassical(batch,F,quality);
      pediment(8.55,height-.1,.66,6.32,2.4,'#a8b892',false);
      F.disk(0,height+.73,.69,.52,'#f3eddb',s);
      F.disk(0,height+.73,.7,.413,'#4c5753',s);
      plane(0,height+.38,.71,.036,.72,'white');
    }
    if(model.cinema!==undefined){
      if(i===model.cinema){
        box(0,.3,.2,L-1.6,.24,3.8,'#a1937d');
        box(0,.12,.32,L-.8,.17,4.42,'#b1aa94');
        for(const sign of [-1,1]){
          box(sign*(R-.57),.47,.07,.7,height-.7,.35,'#9b4635');
          plane(sign*R*.68,4.09,.09,L*.192,4.25,'white',sign===1?'poster2':'poster',.96);
          plane(sign*1.6,.53,.18,3.15,2.77,'white','door');
        }
        plane(0,4,.1,L*.33,3.98,'white','window5');
        box(0,3.33,1.44,L*.62,.58,2.91,'#b19e88');
        plane(0,3.36,2.905,L*.615,.52,'white','К И Н О Т Е А Т Р',1.06);
        box(0,height-1.06,.2,L-.37,.81,.65,'#536260');
        plane(0,height-1,.54,8.75,.79,'white','КОСМОС',1.16);
      }else if(L>20){
        for(let j=0;j<4;j++)plane((j-1.5)*6.8,1.22,.07,5.9,6.7,'white',j%2?'poster':'poster2',.98);
      }
      continue;
    }
    if(i===model.school){
      const windows=Math.round(L/2.65);
      for(let j=0;j<windows;j++){
        const u=(j+.5)*L/windows-R;
        for(let k=0;k<2;k++)plane(u,.53+k*4.05,.05,2.04,2.55,'white','school',s);
        box(u-L/windows/2,.3,.04,.16,height-.97,.12,'#dad6cc');
        box(u-L/windows/2,height-1,.095,.64,.34,.2,'#efe7d6');
      }
      plane(0,height-1.91,.15,4,.54,'white','ШКОЛА № 4',1.02);
      continue;
    }
    if(low){
      if(w.d===longest)plane(0,.05,.04,Math.min(3.2,L*.8),2.14,'white','garage');
      continue;
    }
    const units=model.units?.[i];
    if(model.coat)drawLeninaPanels(F,i,L,height,model,quality);
    const rows=model.ends&&L<19?2:Math.max(1,Math.round((L-.75)/(model.civic?4.7:model.block?2.85:big?3.5:2.83)));
    const span=L/rows,H=(height-.45)/floors;
    const tiles=quality>1&&!model.coat&&!h.passage&&(model.fabric==='brick'||floors<5&&model.fabric!=='plaster')&&!model.block&&L<48;
    const lowerStore=publicSide&&(model.retail||model.shop||model.bank!==undefined);
    const stores=i===model.wrap?model.sideShops:model.retail;
    const shopWidth=stores?L/stores.length:Math.min(id===554568475?5.77:id===554568498?9.35:10,L);
    const shopCenter=model.bank!==undefined?0:(model.far?1:-1)*(R-shopWidth/2);
    if(model.block){
      plane(0,height-H,.035,L,H-.27,'#f1f0df');
      if(quality&&i===0)for(let k=0;k<6;k++){
        const u=(k+.5)*L/6-R;
        box(u,height-.41,-1.64,.75,1.44,.65,'#355577');
        box(u,height+1.01,-1.64,.87,.11,.84,'#304b67');
      }
    }
    for(let j=0;j<rows;j++){
      const u=(j+.5)*span-R;
      const color=model.accent&&Math.floor(j/2)%2?model.accent:wallColor;
      if(tiles||color!==wallColor)plane(u,.52,.025,span,height-.83,color,tiles?'brick':'');
      const shopBay=lowerStore&&(stores||Math.abs(u-shopCenter)<shopWidth/2+.64)||
        units?.some(([start,width])=>u+R>start-.55&&u+R<start+width+.55);
      for(let k=shopBay||h.passage?1:0;k<floors;k++){
        const y=k*H+.45,windowWidth=Math.min(span*.63,privateHouse?1.19:model.ac?1.82:1.41);
        const door=k===0&&j===Math.floor(rows/2)&&(i===0&&!model.block&&!model.ends||i===model.lobby&&!model.lobbyEnd)&&L>4;
        const style='window'+((j+3*k+seed)%8);
        if(door){
          plane(u,.26,.061,Math.min(span*.82,1.68),2.32,'white','door');
          if(quality){
            box(u,2.63,.65,2.03,.12,1.45,'#625f55');box(u,.08,.41,1.91,.19,1.06,'#afa28f');
          }
        }else if(!big||k>0||j%2||floors>1){
          const hh=Math.min(H*.6,1.68);
          plane(u,y+.45,.076,windowWidth,hh,'white',style,.89*s+.12);
          if(quality>1){
            box(u,y+.38,.104,windowWidth+.15,.085,.23,'#f0ece1');
            if(model.ac&&k===floors-1&&span>2.25)plane(u+span*.43,y+.68,.132,.57,.53,'white','ac');
          }
        }
        if(!k||!quality||span<1.75)continue;
        const bay=model.ends?L>18&&(j%4===1||model.coat==='rose'&&(j===0||j===rows-1)):(model.balcony&&j%4===0&&(!model.block||L>20))||(floors>=4&&j%5===1&&!model.bank&&L>20);
        if(!bay||id===554568475&&(i===1&&u<6-R||i===0&&u>R-6)||
           id===554568498&&(i===0&&u<6-R||i===5&&u>R-6))continue;
        const bw=Math.min(3.25,span*1.18);
        box(u,y-.31,.57,bw,.17,1.2,'#b7b4a9');
        const painted=model.coat==='rose'&&(j===0||j===rows-1)?'#bc8061':model.balconyPaint||'#e9e9db';
        box(u,y-.14,.54,bw,.93,1.09,painted,'balcony');
        if(!model.open&&((j+seed+k)%3||model.balcony)){
          box(u,y+.79,.51,bw,1.56,1.065,'#a4a8a0');
          plane(u,y+.8,1.053,bw-.02,1.52,'white','window5');
          box(u,y+2.35,.55,bw+.09,.08,1.23,'#b4b1a6');
        }
      }
    }
    if(units)for(const unit of units)drawStreetShop(batch,F,L,unit,quality);
    if(lowerStore&&id!==554568475){
      const retail=stores||[model.shop||'СБЕРБАНК'];
      for(const [k,name] of retail.entries()){
        if(id===554568498&&!k)continue;
        const u=stores?(k+.5)*shopWidth-R:shopCenter;
        box(u,.29,.15,shopWidth-.06,2.78,.44,model.block?'#f3efe0':'#d9c6a9');
        plane(u,.48,.393,1.63,2.14,'white','door');
        for(const side of [-1,1]){
          plane(u+side*shopWidth*.303,.81,.39,shopWidth*.31,1.63,'white',
            name==='ДАМСКОЕ СЧАСТЬЕ'?'garage':'window3');
        }
        box(u,2.62,.45,shopWidth-.015,.57,.71,'#a8a89b');
        plane(u,2.618,.82,shopWidth-.03,.57,'white',name,1.07);
        if(quality){
          box(u,.05,.78,2.53,.22,1.56,'#9d968a');
          box(u,.27,.54,2.22,.21,1.12,'#b9b2a1');
        }
      }
    }
    if(id===554568475&&(i===1||i===0))drawStripedCorner(F,L,i,quality);
    if(id===554568498&&(i===5||i===0))drawFashionCorner(F,L,i,quality);
    if(id===554568470&&i===0)drawLargeDisplay(F,L);
    if(id===554568472&&i===5&&quality){
      const x=0;
      box(x,height-.03,-2.36,3.24,1.76,3.11,'#aa4b37');
      streetClassical(batch,F,quality).pediment(3.76,height+1.71,-.79,3.1,.71,'#a04f3b',false);
      plane(x,height+.25,-.79,1.48,1.12,'white','window6');
    }
    if(i===model.lobby){
      const o=P(model.lobbyEnd?R:0,0);
      const {plane,box,p:q}=frame(o[0],base,o[2],angle);
      box(0,.25,1.54,6.9,3.21,3.15,'#dcd3b9');
      for(let j=-1;j<=1;j++)plane(j*2.15,.42,3.131,2.08,2.73,'white',j?'window3':'door');
      box(0,3.39,1.72,7.53,.29,3.64,'#3e6e5f');
      for(let j=0;j<3;j++)box(0,j*.135,3.55,7-j*.42,.147,1.95-j*.48,'#ccc7b7');
      tri(q(-3.8,3.67,3.53),q(3.8,3.67,3.53),q(0,4.59,3.53),'#447968',.77);
    }
  }
  if(quality&&!flat&&longest>7&&area>70&&!model.palace&&!model.noChimney){
    const count=model.pizza||model.roofBands||model.stationery!==undefined||model.shed32!==undefined?0:Math.max(1,Math.floor(longest/11));
    for(let i=0;i<count;i++){
      const u=l+(i+.5)*(r-l)/count,v=(b+f)/2,q=u*ux-v*uz,t=u*uz+v*ux;
      if(!world.inPolygon(q,t,p))continue;
      const chimney=frame(q,roofY(q,t)-.21,t,Math.atan2(-uz,ux));
      chimney.box(0,0,0,.81,1.25,.64,model.coat&&model.roof|| (model.block?'#375875':'#8c5847'));
      chimney.box(0,1.25,0,.98,.12,.77,'#504c47');
    }
  }
}

function drawStreetProp(B,world,o,quality){
  const {kind,x,z,a=0}=o, y=o.meshSeat?world.surface(x,z):world.ground(x,z);
  const f=B.frame(x,y,z,a),{box,post,plane,p}=f;
  const seed=Math.abs(Math.round(x*703+z*359)),height=o.height||7.2+seed%42*.1;
  if(o.courtLime)return drawDokCourtLime(B,f,height,seed,quality);
  if(o.lowWillow)return drawPineBayWillow(B,f,o,height,quality);
  if(o.willow)return drawBankWillow(B,f,o,height,seed,quality);
  if(kind==='tree'||kind==='fir'){
    if(o.orchard){
      // A whitewashed sapling carries a narrow fork and a loose canopy.
      // Keep gaps between the branches so the houses show through.
      const bend=(seed%13-6)*height*.0072,h=height,r=.0131*h;
      const colour=['#f1ddac','#ddc488','#c3cb8b','#c1cc77','#b3bc79'][seed%5],bark='#685845';
      const trunk=t=>p(bend*t,h*t,t*bend*.31);
      B.rod(trunk(-.04),trunk(.239),r*1.16,'#e1ddc8',6,r*.913);
      B.rod(trunk(.239),trunk(.74),r*.923,bark,5,r*.31);
      const n=quality?8:4;
      for(let j=0;j<n;j++){
        const a=seed*.18+j*2.39,t=j/n,s=.159*h*(1-t*t),b=.426+.367*t;
        const u=Math.cos(a)*s+bend*b,v=Math.sin(a)*s+bend*b*.31;
        const branch=p(u,h*(b+.138),v),size=(.295+.084*Math.sin(a))*(quality?1:1.393)*h;
        if(quality)B.rod(trunk(.294+t*.311),branch,r*.437,bark,4,r*.119);
        for(let i=0;i<(quality>1?2:1);i++)
          B.tree((j+seed)%5,branch[0],branch[1]-.46*size,branch[2],size,a+i*1.571,colour,1.176);
      }
      return;
    }
    if(o.pine||o.birch){
      const pine=o.pine,r=height*(pine?o.bor?.0084+.00039*(seed%9):.015:.011);
      const bend=o.lean??((seed%19)-9)*height*(pine?.0032:.0056);
      const bark=pine?'#846148':'#dfdad0',trunk=(t)=>p(bend*t,height*t);
      const n=quality>1?8:quality?5:3;
      if(o.bor&&pine&&quality){
        const skin=['#58443a','#604c41','#533f32','#6c5746'][seed%4],fork=.32+(seed%17)*.009;
        B.rod(trunk(-.016),trunk(.036),r*1.38,skin,n,r);
        B.rod(trunk(.036),trunk(fork),r,skin,n,r*.78);
        B.rod(trunk(fork),trunk(.85),r*.78,bark,n,r*.456);
        if(quality>1)for(let j=0;j<4;j++){
          const a=j*2.39+seed,y=.278+.065*j;
          B.rod(trunk(y),p(bend*y+.57*Math.sin(a),height*y+.31,.43*Math.cos(a)),.067,skin,4,.013);
        }
      }else B.rod(trunk(-.018),trunk(.82),r,bark,n,r*.51);
      if(!o.wild&&pine)B.rod(trunk(-.013),trunk(1.05/height),r+.011,'#e1ddc8',n,r*.994);
      if(!pine&&quality)for(let i=0;i<17;i++){
        const a=i*2.39+seed,dr=r*(.99-.014*i),t=.031+i*.033;
        box(bend*t+dr*Math.cos(a)*.96,t*height,dr*Math.sin(a)*.91,r*(.58+i%3*.39),.04+i%4*.022,r*.67,'#574d45');
      }
      const count=o.bor?(quality>1?8:quality?5:3):quality>1?(pine?11:18):quality?(pine?7:13):(pine?4:8);
      for(let i=0;i<count;i++){
        const a=i*2.4+seed*.61,t=i/count,ty=o.young?.127+t*.719:pine?.52+t*.29:.22+t*.57;
        const radius=height*(o.young?.217:pine?.18:.157)*(1-.68*t*t)*(.79+.23*Math.cos(a*1.52));
        const start=trunk(ty),x0=start[0]+radius*Math.cos(a),z0=start[2]+radius*Math.sin(a);
        const y0=y+height*(ty+(pine?.08:.123));
        if(quality)B.rod(start,[x0,y0,z0],r*(pine?.275:.21),pine?'#69513f':'#786d59',3,.023);
        const h=height*(o.young?.346:pine?.187:.267)*(quality?.96:1.26),angle=a+Math.PI*.48;
        const shade=pine?['#c4c6b7','#e8dcb9','#bfc9bf'][i%3]:['#dad890','#cddf9d','#c2d69b','#bac78e'][seed%4];
        const k=pine?7+(seed+i)%3:10;
        B.tree(k,x0,y0-h*(pine?.09:.52),z0,h,angle,shade,pine?1:.75);
        if(quality>1||i%3===0)B.tree(k,x0,y0-h*(pine?.13:.43),z0,h,angle+1.6,shade,pine?1.09:.78);
      }
      return;
    }
    const fir=kind==='fir',k=fir?5+seed%2:seed%5;
    const tint=o.bank?['#a5ad84','#9b9d81','#bea47d','#cfb77b','#859b87','#c6bd92'][seed%6]:fir?'#d8e1de':['#f4daac','#eee4ae','#c9d3a8','#daca8c','#ffbe7b','#f4e1b5'][seed%6];
    const count=quality?3:2;
    const width=o.width||(fir?.81+(seed%7)*.026:.54+(seed%8)*.04);
    const lift=fir||o.bank?0:Math.min(height*.21,1.11+(seed%13)*.11);
    for(let i=0;i<count;i++)B.tree(k,x,y-.08,z,height,seed*.21+i*Math.PI/count,tint,width,lift);
    const r=fir?.19:Math.max(.112,Math.min(.24,width*height*.024));
    const b=fir?height*.084:height*.136+lift;
    post(0,-.17,0,r*1.19,b+.31,'#5e5044',r*.78,quality?8:4);
    if(quality&&!fir&&!o.wild)post(0,-.15,0,r*1.27,1.14+(seed%5)*.032,'#e7e5d7',r*1.16,8);
    return;
  }
  if(kind==='poplar'&&height>8){
    const h=height*(.954+.009*(seed%11)),angle=seed*.229,wide=.282+(seed%7)*.012;
    const tint=['#b8c982','#cecf89','#b4c694','#a4bc87'][seed%4];
    post(0,-.18,0,.203,h*.387,'#574f40',.127,6);
    for(let i=0;i<(quality?3:2);i++)
      B.tree(seed%5,x,y+h*.016,z,h*.97,angle+Math.PI*i/(quality?3:2),tint,wide,.39);
    if(quality)for(let i=0;i<6;i++){
      const a=i*2.4+angle,t=i/6,r=h*(.061+.028*Math.sin(a)),v=h*(.343+t*.491);
      B.tree(10,x+Math.cos(a)*r,y+v,z+Math.sin(a)*r,h*.172,a+1.6,tint,.592);
    }
    return;
  }
  if(kind==='bush'&&o.wild){
    const h=o.height||1.6,n=quality>1?8:quality?5:3;
    const ink=o.pineLane?(o.pale?['#d3b345','#b4a447','#cba247','#e4bf54']:
      ['#688756','#8f9e63','#7b8b59','#78905d','#a0af75']):
      o.silver?['#77968c','#6b968b','#7a9d8b','#92b9a2','#77937e']:['#93b163','#b5bb67','#a1b663','#b2b47a','#95ae55','#b7c373'];
    for(let j=0;j<n;j++){
      const phi=seed*.4+2.4*j,dy=.56+.206*Math.sin(j*4.77+seed);
      const w=(.95-dy)*Math.min(h,1.52)*.69,dx=w*Math.cos(phi),dz=w*Math.sin(phi);
      if(quality)B.rod(p(dx*.26,-.1,dz*.26),p(dx,h*dy,dz),.026,'#63513e',3,.009);
      const v=h*dy,m=h*(.68+.13*Math.cos(seed+j)),shade=ink[(seed+j)%ink.length];
      B.tree(10,x+dx,y+v-m*.74,z+dz,m,phi+1.72,shade,.86);
      if(j%2===0&&quality>1)B.tree(10,x+dx,y+v-m*.68,z+dz,m,phi,shade,.86);
    }
    return;
  }
  if(kind==='bush'||kind==='topiary'||kind==='hedge'||kind==='poplar'){
    const conical=kind==='poplar',tall=kind==='topiary'||conical,free=kind==='bush',h=o.height||(conical?height:tall?1.87:free?1.04:.75);
    const radius=o.radius||(conical?h*.184:tall?.48:free?.83:.857),round=tall||free;
    const colours=['#647a38','#637f41','#5a743a','#687c3e','#5c7237','#607e40'];
    const color=colours[seed%6],n=quality>1?9:6;
    if(tall)post(0,-.09,0,conical?.134:.054,h*.27+.15,'#564235');
    const point=(k,i)=>{
      const theta=(i+seed*.035)*2*Math.PI/n;
      const q=round?1:.5;
      const roundish=u=>Math.sign(u)*Math.abs(u)**q;
      const t=(conical?[.2,1,.82,.39,.03]:[.36,.96,1,.75,.03])[k]*(1+.07*Math.sin(i*17+k*5+seed));
      return p(radius*roundish(Math.cos(theta))*t,h*[tall?.14:.015,.24,.63,.94,1.12][k],
               (conical?radius:free?radius*.795:.43)*roundish(Math.sin(theta))*t);
    };
    for(let i=0;i<n;i++)for(let k=0;k<4;k++){
      const j=(i+1)%n;
      B.quad(point(k,i),point(k,j),point(k+1,j),point(k+1,i),color,'hedgerow',.72+.18*k);
    }
    return;
  }
  if(kind==='pair'){
    post(0,-.08,0,.135,.55,'#252923',.095);
    post(0,.41,0,.082,3.54,'#2a322e',.052);
    for(const d of [-1,1]){
      const arm=(u,h)=>p(u*d,h,0);
      for(let j=0;j<6;j++){
        const a=j*Math.PI/12,b=a+Math.PI/12;
        const A=.36+.39*Math.cos(a),Y=3.63+.34*Math.sin(a);
        const C=.36+.39*Math.cos(b),V=3.63+.34*Math.sin(b);
        B.quad(arm(A,Y),arm(C,V),arm(C,V+.047),arm(A,Y+.047),'#263632');
      }
      box(d*.18,3.95,0,.41,.068,.07,'#263632');
      post(d*.74,3.55,0,.095,.13,'#242f26');
      post(d*.74,3.16,0,.074,.148,'#e7e4c9',.204,10);
      post(d*.74,3.308,0,.204,.14,'#f8f6e2',.204,10);
      post(d*.74,3.445,0,.204,.129,'#fffdec',.073,10);
    }
    return;
  }
  if(kind==='iron'){
    const w=o.step||2.55,c=o.paint||'#353c35';
    box(-w*.5,-.05,0,.062,.87,.062,c);
    for(const h of [.16,.79])box(0,h,0,w,.039,.037,c);
    if(quality>1){
      for(let i=0;i<8;i++)box((i-3.5)*w/8,.16,0,.022,.65,.023,c);
      for(let j=0;j<10;j++){
        const u=j/10,v=(j+1)/10,r=w*(u-.5),t=w*(v-.5);
        const a=.27+.39*Math.sin(Math.PI*u),b=.27+.39*Math.sin(Math.PI*v);
        B.quad(p(r,a,.013),p(t,b,.013),p(t,b+.038,.013),p(r,a+.038,.013),c);
      }
    }
    return;
  }
  if(kind==='bin'){
    for(const d of [-1,1])box(d*.219,0,0,.035,.68,.035,'#263529');
    box(0,.11,0,.39,.5,.38,'#d7aa41');
    box(0,.612,0,.37,.017,.35,'#594837');return;
  }
  if(kind==='globe'){
    post(0,0,0,.078,2.58,'#292d29',.046);
    post(0,2.54,0,.075,.22,'#f8f4dc',.215,9);post(0,2.76,0,.215,.24,'#fcfbed',.035,9);
    return;
  }
  if(kind==='lamp'||kind==='pole'){
    if(o.next&&quality){
      const [u,v]=o.next,t=world.ground(u,v);
      for(const h of [6.12,6.51,6.84])B.wire(p(0,h),[u,t+h,v],.51,.013);
    }
    post(0,-.2,0,.163,7.23,'#9b9485',.093);post(0,0,0,.179,1.12,'#e8e7d9',.151);
    post(0,6.96,0,.046,.73,'#504d46');box(0,7.6,.59,.056,.069,1.28,'#494c48');
    box(0,7.56,1.47,.38,.16,.95,'#6f736e');box(0,7.48,1.47,.31,.095,.74,'#efe8c9');
    return;
  }
  if(kind==='bench'||kind==='seat'){
    for(const dir of [-1,1])box(.86*dir,0,0,.089,.51,.51,'#343733');
    for(let i=0;i<3;i++)box(0,.47,(i-1)*.178,2.16,.066,.15,'#914532');
    if(kind==='bench')for(let i=0;i<2;i++)box(0,.69+i*.16,.23,2.16,.14,.08,'#9b4c37');
    return;
  }
  if(kind==='planter'){
    post(0,0,0,.32,.49,'#f0e5c7',.58,9);post(0,.48,0,.51,.15,'#697c46',.31,9);return;
  }
  if(kind==='barrier'){
    box(-o.step*.5,-.05,0,.104,.78,.13,'#6e716e');
    box(0,.42,0,o.step+.03,.29,.085,'#969895');
    for(const j of [.44,.61])box(0,j,0,o.step+.03,.073,.172,'#b3b5b1');
    return;
  }
  if(kind==='rail'){
    const w=o.step||2.6;
    box(-w/2,-.05,0,.1,1.12,.1,'#eee2b8');
    for(const j of [.18,.87,1.01])box(0,j,0,w,.055,.05,'#dbd6a4');
    if(quality)for(let i=0;i<15;i++)box((i-7)*w/15,.11,0,.033,.89,.036,'#57847c');
    return;
  }
  if(kind==='cross'||kind==='speed'||kind==='streetName'||kind==='caution'){
    if(kind==='streetName'||kind==='caution'){
      for(const s of [-1,1])post(s*.96,0,0,.03,2.5,'#92958c');
      const warning=kind==='caution';
      box(0,1.87,0,2.6,warning?1.24:.65,.085,'#96938b');
      plane(0,1.89,.054,2.57,warning?1.2:.61,'white',o.label||'danger',1);
    }else{
      if(!o.attached)post(0,-.02,0,.039,2.91,'#919491');
      for(const [i,name] of (o.bends?['bends','thirty','children']:kind==='speed'?['children','forty','bump']:['cross']).entries()){
        const h=kind==='speed'?.96+i*.76:o.attached?1.915:2.22;
        if(name==='cross'){
          box(0,h,.04,.73,.73,.054,'#8a8b83');
          if(o.fluorescent){
            box(0,h-.134,.018,1,.998,.054,'#dbe852');
            B.frame(x,y,z,a+Math.PI).plane(0,h,.067,.715,.715,'white','cross',1);
          }
        }
        else if(name==='forty'||name==='thirty')f.disk(0,h+.357,.062,.354,'#8a8b83',.87,22);
        else B.tri(p(-.358,h+.035,.062),p(.358,h+.035,.062),p(0,h+.715,.062),'#8a8b83',.87);
        plane(0,h,.075,.715,.715,'white',name,1);
      }
    }
    return;
  }
  if(kind==='clinicTerrace')return drawClinicTerrace(B,f,o,quality);
  if(kind==='lowKerb'){
    box(0,-.055,0,o.step,.19,.192,Math.round((x+z)*3)%3?'#ece7db':'#464545');
    return;
  }
  if(kind.startsWith('pineTrail'))return drawPineTrailProp(B,f,o,quality,world);
  if(kind.startsWith('spanDok'))return drawDokuchaevaProp(B,f,o,quality,world);
  if(kind.startsWith('span'))return drawSpanProp(B,f,o,quality,world);
  if(kind.startsWith('agro'))return drawAgrosnabProp(B,f,o,quality,world);
  if(kind.startsWith('pineFork'))return drawPineForkProp(B,f,o,quality,world);
  if(kind==='noParking'){
    const h=o.low?1.86:2.55;
    post(0,-.1,0,.033,h+.15,'#928f86');
    for(const [j,l] of [.36,.342,.308].entries())f.disk(0,h,.055+j*.01,l,['#ebe8d8','#a72f30','#1f3a75'][j],.95,21);
    for(const d of [-1,1])B.rod(p(.23,h+d*.23,.078),p(-.23,h-d*.23,.078),.026,'#ba3534');
    if(o.both||o.low){
      box(0,h-.665,.038,.37,.548,.056,'#edeae1');
      box(0,h-.665,.091,.054,.4,.022,'#2d2925');
      for(const d of o.both?[1,-1]:[-1])B.tri(p(0,h-.665+d*.249,.105),p(-.1,h-.665+d*.091,.105),p(.1,h-.665+d*.091,.105),'#312f2d',.87);
    }
    return;
  }
  if(kind==='gateHouse'){
    box(0,0,0,2.88,2.79,2.13,'#c7ccc7');
    plane(0,1.03,1.075,2.36,1.46,'white','window4');
    box(0,2.69,0,3.21,.26,2.58,'#4779a1');
    return;
  }
  if(kind==='stop'){
    if(o.blue){
      for(const d of [-1,1]){
        for(const z of [-.89,.83])post(d*2.35,0,z,.056,2.47,'#245881');
        box(d*2.35,.17,0,.048,2.01,1.76,'#4e86a5');
      }
      box(0,.15,-.83,4.71,2.12,.071,'#3c709b');
      box(0,.51,-.47,3.49,.12,.43,'#996344');
      for(const d of [-1,1]){
        box(d*1.52,0,-.44,.084,.5,.08,'#343334');
        box(d*1.59,1.04,-.76,1.15,.84,.042,'#d7e3e3');
      }
      box(0,2.27,0,4.91,.37,2.06,'#3577ae');
      for(let j=0;j<7;j++)box(0,2.44+.51*Math.cos((j-3)*.51),(j-3)*.31,5.08,.16,.34,'#3d78aa');
      return;
    }
    for(const s of [-1,1]){
      post(s*2.08,0,-.66,.066,2.52,'#286674');
      post(s*2.08,0,.65,.066,2.52,'#286674');
      box(s*2.08,.22,0,.065,1.67,1.26,'#678d8b');
    }
    box(0,.1,-.66,4.12,2.08,.053,'#719898');box(0,.5,-.4,3.54,.12,.43,'#814d36');
    for(let j=0;j<7;j++)box(0,2.35+.3*Math.cos((j-3)*.51),(j-3)*.28,4.61,.14,.32,'#377988');
    return;
  }
  if(kind==='slide'){
    for(const dx of [-.61,.61])for(const dz of [-.61,.61])post(dx,0,dz,.065,2.75,'#a04732');
    box(0,1.33,0,1.37,.13,1.37,'#e3ac37');box(0,2.69,0,1.71,.19,1.71,'#a93c2a');
    B.quad(p(-.53,0,2.57),p(.53,0,2.57),p(.53,1.45,.67),p(-.53,1.45,.67),'#e3ad38');
    return;
  }
  if(kind==='kiosk'){
    box(0,0,0,4.56,2.78,2.92,'#e7d9b7');plane(0,.79,1.49,4.27,1.32,'white','window5');
    box(0,2.18,0,4.78,.53,3.12,o.plain?'#3876ae':'#325480');if(!o.plain)plane(0,2.21,1.57,4.55,.47,'white','РОСПЕЧАТЬ',1);
    return;
  }
  if(kind==='priority'){
    const a=2.61;
    post(0,-.116,.156,.036,2.83,'#999a94');
    if(o.rightTurn){
      box(0,1.35,.188,.678,.691,.047,'#333530');
      plane(0,1.375,.217,.639,.643,'#e7e4dc');
      plane(0,1.39,.232,.111,.305,'#343432');
      plane(-.015,1.698,.233,.056,.29,'#343432');
      plane(.113,1.651,.233,.317,.114,'#343432');
    }
    for(const [j,l] of [.49,.467,.356].entries()){
      const z=.226+j*.009;
      B.quad(p(-l,a,z),p(0,a-l,z),p(l,a,z),p(0,a+l,z),['#454440','#f8f6e8','#eac342'][j]);
    }
    return;
  }
  if(kind==='walkWarning'){
    for(const d of [-.54,.54])post(d,-.05,0,.037,2.77,'#8e928d');
    box(0,2,0,1.68,.78,.05,'#b8b8b5');
    plane(0,2.01,.04,1.65,.76,'white','ПРОПУСТИ ПЕШЕХОДОВ');
    return;
  }
  if(kind==='walkArch'||kind==='monument'||kind==='honour')return drawMemoryWalk(B,f,o,quality);
  if(kind.startsWith('titTemple'))return drawTikhvinProp(B,f,o,quality,world);
  if(kind.startsWith('tit'))return drawTitovkaProp(B,f,o,quality,world);
  if(kind.startsWith('svc'))return drawServiceProp(B,f,o,quality,world);
  if(kind.startsWith('may'))return drawMayProp(B,f,o,quality,world);
  if(kind.startsWith('bor'))return drawBorProp(B,f,o,quality,world);
  if(kind!=='car'&&drawMochalinaProp(B,f,o,quality,world))return;
  if(kind!=='car'&&drawFrunzeMillProp(B,f,o,quality))return;
  if(kind!=='car'&&drawFrunzeEastProp(B,f,o,quality))return;
  if(kind!=='car'&&drawMichurinaExitProp(B,f,o,quality))return;
  if(kind!=='car'&&drawOrchardProp(B,f,o,quality))return;
  if(kind!=='car'&&drawMichurinaProp(B,f,o,quality))return;
  if(kind!=='car'&&drawStadiumProp(B,f,o,quality))return;
  if(kind!=='car'&&drawSchoolProp(B,f,o,quality))return;
  if(kind!=='car'&&drawLaneProp(B,f,o,quality))return;
  if(kind!=='car'&&drawTradeProp(B,f,o,quality))return;
  if(kind!=='car'&&drawParkYardProp(B,f,o,quality))return;
  if(kind!=='car'&&drawRailShopsProp(B,f,o,quality,world))return;
  if(kind!=='car'&&drawCrossingProp(B,f,o,quality,world))return;
  if(kind!=='car'&&drawNorthRailProp(B,f,o,quality))return;
  if(kind!=='car'&&drawRailProp(B,f,o,quality,world))return;
  if(kind!=='car'&&drawCoopProp(B,f,o,quality,world))return;
  if(kind!=='car'&&drawSouthProp(B,f,o,quality))return;
  if(kind!=='car'&&drawWestProp(B,f,o,quality))return;
  if(kind!=='car'&&drawMuseumProp(B,f,o,quality))return;
  if(kind!=='car'&&drawRingProp(B,f,o,quality))return;
  if(kind!=='car'&&drawBhzProp(B,f,o,quality))return;
  if(kind!=='car'&&drawMarketProp(B,f,o,quality))return;
  if(kind!=='car'&&drawFrunzeProp(B,f,o,quality,world))return;
  if(kind!=='car'&&drawDairyProp(B,f,o,quality,world))return;
  if(kind!=='car'&&drawNezhegolProp(B,f,o,quality))return;
  if(kind!=='car'&&drawBasinProp(B,f,o,quality))return;
  if(kind!=='car'&&drawBoulevardProp(B,f,o,quality))return;
  if(kind!=='car'&&drawChurchProp(B,f,o,quality,world))return;
  if(kind!=='car')return drawSquareProp(B,f,o,quality);
  if(o.agroPark)return drawAgrosnabCar(B,f,o,quality);
  if(o.forestParking||o.pineForkParking)return drawPineTrailCar(B,f,o,quality);
  if(o.vineSedan)return drawVineSedan(B,f,o,quality);
  if(o.branchTruck)return drawBranchTruck(B,f,o,quality);
  if(o.orchardVan)return drawVineVan(B,f,o,quality);
  if(o.plumbingVan)return drawPlumbingVan(B,f,o,quality);
  if(o.coldStore)return drawIcebergTruck(B,f,o,quality);
  if(o.pineCompact)return drawPineCompact(B,f,o,quality);
  if(o.samara)return drawPineSamara(B,f,o,quality);
  if(o.pineClassic)return drawPineClassic(B,f,o,quality);
  if(o.bootLip||o.pineHatch||o.pineSedan)return drawCrossingCar(B,f,o,quality);
  if(o.smallHatch||o.longRoof)return drawMochalinaHatch(B,f,o,quality);
  if(o.villageVan)return drawNezhuryVan(B,f,o,quality);
  if(o.compact4x4)return drawOrchardCar(B,f,o,quality);
  if(o.creditVan)return drawDokCreditVan(B,f,o,quality);
  if(o.grillVan)return drawGrillPanelVan(B,f,o,quality);
  if(['van','minibus','boxVan'].includes(o.shape))return drawLaneVan(B,f,o,quality);
  if(o.shape==='tipper')return drawMochalinaTruck(B,f,o,quality);
  if(o.shape==='sleeper')return drawServiceHauler(B,f,o,quality);
  if(o.dokSilver)return drawDokPineSedan(B,f,o,quality);
  if(o.dokBus)return drawDokBus(B,f,o,quality);
  if(o.dokEstate)return drawDokEstate(B,f,o,quality);
  if(o.shape==='semi'||o.shape==='bus41')return drawNorthTruck(B,f,o,quality);
  if(o.shape==='spare')return drawRailJeep(B,f,o,quality);
  if(o.shape==='yardTruck'||o.shape==='trailer')return drawYardVehicle(B,f,o,quality);
  if(o.shape==='flatbed')return drawStreetTruck(B,f,o,quality);
  const {w,l,h,shape,color}=o,L=l/2,W=w/2,H=h*.594;
  const pickup=shape==='pickup',high=shape==='jeep'||pickup,wagon=high||shape==='wagon'||shape==='hatch',classic=shape.startsWith('classic')||o.laneLada||o.boxEstate;
  const hood=high?.64:classic?.7:.61,front=L-1.09;
  const glass=classic?'#354552':'#3e505e',frame='#1e2426';
  const ring=(r,k,n,t)=>[p(-r,k,n),p(r,k,n),p(r,k,t),p(-r,k,t)];
  function wrap(A,B0,c,tints){
    for(let j=0;j<4;j++)B.quad(A[j],A[(j+1)%4],B0[(j+1)%4],B0[j],c,'',tints[j]);
  }
  const sill=ring(W-.086,.20,L-.07,-L+.07),belt=ring(W,hood,L,-L);
  const waist=ring(W-.046,H,L-.19,-L+.12);
  wrap(sill,belt,color,[.58,.51,.46,.56]);wrap(belt,waist,color,[.84,.77,.71,.67]);
  B.quad(...waist,color,'',1.14);
  if(o.raisedHood)drawOpenBonnet(B,f,front,W,H,color,quality);
  if(o.taxi){
    f.box(0,h-.065,-.14,.47,.136,.146,'#e69a36');
    if(quality)for(let k=0;k<8;k++)f.box((k-3.5)*.053,h-.05+(k%2)*.048,-.14,.053,.048,.155,'#272726');
  }
  const rear=pickup?-L+1.903:wagon?-L+.17:-L+.68,roofRear=rear+(wagon?.16:classic?.3:.54),roofFront=front-(classic?.35:.64);
  const cabin=ring(W-.053,H+.005,front,rear),roof=ring(W-.17,h-.05,roofFront,roofRear);
  wrap(cabin,roof,glass,[1.32,.93,1,.75]);
  const trim=classic?'#cecdc7':'#34383a';
  if(o.rack&&quality){
    const mid=(roofFront+roofRear)/2;
    for(const d of [-1,1]){
      f.box(.591*d,h+.063,mid,.044,.038,1.827,frame);
      f.box(0,h+.107,mid+.655*d,1.441,.045,.051,'#a8a6a0');
      for(const e of [-1,1])f.box(.587*d,h-.039,mid+.654*e,.095,.135,.117,frame);
    }
  }
  if(pickup){
    f.box(0,H+.011,-L+.965,w-.215,.017,1.682,frame);
    for(const dir of [-1,1])f.box(dir*(W-.11),H-.024,-L+.965,.106,.227,1.765,color);
    f.box(0,H-.019,-L+.134,w-.127,.209,.118,color);
    f.box(0,H+.031,rear+.128,w-.202,.168,.135,color);
  }
  if(quality){
    // Reflected grey sky at the top edge of the glass, chrome belt line and
    // black seals. Preserve the squarer glass and boot of the little saloon.
    const blend=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
    for(let i=0;i<4;i++){
      const j=(i+1)%4;
      function at(k,f,d=.006){
        const q=blend(cabin[k],roof[k],f);
        q[0]+=Math.sign(q[0]-x)*d;q[2]+=Math.sign(q[2]-z)*d;return q;
      }
      const strip=(b,t,c,f)=>{
        B.quad(at(i,b),at(j,b),at(j,t),at(i,t),c,'',f);
      };
      strip(0,.041,trim,.8);strip(.041,.135,glass,.72);
      strip(.71,.95,o.sunStrip&&i===0?'#ab783b':'#617684',i===0?1.32:.83);
      strip(.95,1,trim,1);
    }
    if(shape==='wedding'){
      for(const s of [-1,1]){
        B.quad(p(s*.072,H+.011,L-.26),p(s*.143,H+.011,L-.26),p(s*.693,H+.013,front),p(s*.605,H+.013,front),'#ebdfce','',1.17);
        for(let i=0;i<5;i++){
          const t=i*Math.PI*.4;
          f.post(s*.11+.086*Math.cos(t),H+.003,L-.52+.113*Math.sin(t),.077,.106,i%2?'#b26474':'#dfadae',.093);
        }
      }
    }
    if(o.roofRails){
      for(const d of [-1,1]){
        const x=d*(W-.27),l=roofFront-.14,r=roofRear+.14;
        B.rod(p(x,h+.056,l),p(x,h+.056,r),.028,trim);
        for(const z of [l,r])B.rod(p(x,h+.056,z),p(x,h-.046,z+(l===z?.126:-.126)),.035,trim);
      }
    }
    if(shape==='classicRack'||o.orchardRack||o.laneLada){
      for(const d of [-1,1]){
        for(const z of [-.65,.55])f.box(.547*d,h-.08,z,.059,.151,.069,trim);
        f.box(d*.563,h+.053,-.069,.043,.039,1.52,trim);
      }
      for(let j=0;j<7;j++)f.box(0,h+.075,j*.24-.774,1.196,.037,.036,trim);
    }
    if(shape==='classic-open'){
      const u=W-.14,v=-L+.65;
      B.quad(p(-u,H+.016,-L+.08),p(u,H+.016,-L+.08),p(u,H+.016,v),p(-u,H+.016,v),'#292727');
      B.quad(p(-u,H,v),p(u,H,v),p(u,H+.64,v-.18),p(-u,H+.64,v-.18),color);
      for(const d of [-1,1])B.rod(p(d*u,H,-L+.22),p(d*u,H+.56,v-.16),.017,trim);
    }
    const l=roofFront,r=roofRear;
    for(const dir of [-1,1]){
      const x=dir*(W-.19);
      B.quad(p(x,h+.002,l),p(x+dir*.025,h+.002,l),p(x+dir*.025,h+.002,r),
        p(x,h+.002,r),classic?trim:color,'',.77);
    }
  }
  const crown=ring(W-.21,h,roofFront-.04,roofRear+.04);
  wrap(roof,crown,color,[1,.92,.92,.87]);B.quad(...crown,color,'',1.21);
  for(const s of [-1,1]){
    const face=B.frame(x,y,z,a+(s===1?0:Math.PI));
    face.box(0,.248,L-.037,w-.11,.14,.155,classic?'#ababaa':color);
    face.plane(0,.357,L+.006,.49,.119,'#d7d6c6');
    if(s===1){
      face.plane(0,.461,L+.02,w*.49,.208,'#262a29');
      if(quality){
        for(let i=0;i<5;i++)face.plane(0,.477+i*.04,L+.022,w*.47,.013,'#858983');
        face.plane(0,.512,L+.025,.081,.099,classic?'#af3f37':'#a7acb3');
      }
    }else if(quality){
      face.plane(0,.493,L+.018,.46,.057,trim);
      face.plane(0,.54,L+.034,.081,.023,'#dde0dc');
      if(wagon)face.box(0,H+.03,-rear+.059,.53,.025,.02,frame);
      if(o.highTail)for(const d of [-1,1]){
        const end=(t)=>face.p(d*(W-.046-.11*t),H+.047+t*(h-H-.151),L-.107-.155*t);
        B.rod(end(0),end(.48),.049,'#a7312b',5);
        B.rod(end(.48),end(.68),.048,'#ed9339',5);
        B.rod(end(.68),end(1),.047,'#ac3023',5);
      }
    }
    for(const side of [-1,1]){
      face.plane(side*w*.35,.49,L+.026,.389,.15,s===1?'#e1e2cf':'#ae2721');
      face.plane(side*w*.431,.49,L+.029,.093,.15,'#ef9534');
    }
    const edge=s*(W-.05),topSide=s*(W-.165);
    for(const [low,up] of [[front,roofFront],[-.18,-.21],[rear,roofRear]]){
      const dw=low===front?-.07:.08;
      B.quad(p(edge,H,low),p(edge,H,low+dw),p(topSide,h-.048,up+dw),p(topSide,h-.048,up),low===-.18?frame:color,'',.87);
    }
    const side=B.frame(x,y,z,a+s*Math.PI/2);
    side.box(-s*front*.82,H+.034,W+.022,.197,.115,.213,color);
    if(quality){
      if(o.orchardRack||o.laneLada||o.repaired)drawNezhuryDoors(B,f,side,o,s,{W,L,front,rear,H,hood,roofRear});
      side.box(-s*front*.82,H+.032,W+.097,.17,.077,.081,'#657883');
      side.plane(0,.551,W+.012,l-.31,.027,classic?'#bdbdbc':'#202223');
      side.plane(0,.316,W-.019,l*.46,.055,'#282b2a');
      for(const q of [-front+.12,.18,-rear-.14]){
        const v=q*s;
        B.quad(side.p(v,.28,W-.039),side.p(v+.014,.28,W-.039),
          side.p(v+.014,hood,W+.008),side.p(v,hood,W+.008),frame,'',.91);
      }
    }
    for(const end of [-1,1]){
      const r=high?.345:.303,t=end*(L-.77);
      const n=quality?12:7;
      for(let j=0;j<n;j++){
        const angle=j*Math.PI*2/n,next=angle+Math.PI*2/n;
        const pt=(q,u)=>side.p(t+Math.sin(q)*r,.014+r+Math.cos(q)*r,u);
        B.quad(pt(angle,W-.21),pt(next,W-.21),pt(next,W+.019),pt(angle,W+.019),'#202120');
      }
      side.disk(t,r+.014,W+.019,r,'#222426',.85,n);
      side.disk(t,r+.014,W+.024,r*.68,'#a3a29d',.94,n);
      side.disk(t,r+.014,W+.029,r*.37,'#5e6060',.85,n);
      if(quality){
        side.plane(t*.37,H-.14,W+.02,.14,.045,'#bfb9ac');
        if(quality>1){
          side.disk(t,r+.014,W+.033,r*.18,'#b0b2ad',.93,8);
          for(let q=0;q<7;q++){
            const angle=q*2*Math.PI/7;
            side.disk(t+Math.cos(angle)*r*.539,r+.014+Math.sin(angle)*r*.539,
              W+.034,r*.073,'#4e5455',.84,5);
          }
        }
      }
    }
  }
}
