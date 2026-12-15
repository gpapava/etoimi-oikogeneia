/* Εικονογράφηση: εικονίδια και σκηνές SVG με ήπιες κινήσεις (σεβασμός στο prefers-reduced-motion) */
(function(){
var INK='#35323A',OR='#F2A65A',YE='#F5ECC9',GR='#CFE3D4',BL='#E5F0F8',WA='#9CC5E3',RD='#E4745E',DG='#3F6B52';
var uid=0;
var reduce=false;try{reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;}catch(e){}

var I={
 flame:function(){return '<path class="a-fl" d="M32 5C36 17 50 24 50 40C50 52 42 59 32 59C22 59 14 52 14 40C14 32 19 27 22 21C23 27 26 30 28 30C27 22 28 11 32 5Z" fill="'+OR+'"/><path class="a-fl2" d="M32 31C35 37 40 39 40 46C40 51 36 55 32 55C28 55 24 51 24 46C24 41 29 37 32 31Z" fill="'+YE+'"/>';},
 wave:function(){var id='cp'+(++uid);var p=function(y){var s='M-32 '+y,x=-32,up=true;s+='Q-24 '+(y-10)+' -16 '+y;for(x=0;x<96;x+=16)s+='T'+x+' '+y;return s;};
  return '<clipPath id="'+id+'"><rect x="4" y="6" width="56" height="52" rx="10"/></clipPath><rect x="4" y="6" width="56" height="52" rx="10" fill="'+BL+'"/><g clip-path="url(#'+id+')"><g class="a-wv"><path d="'+p(34)+'V64H-32Z" fill="'+WA+'"/></g><g class="a-wv2"><path d="'+p(22)+'" fill="none"/></g></g><rect x="4" y="6" width="56" height="52" rx="10" fill="none"/>';},
 quake:function(){return '<g class="a-shk"><path d="M14 33L32 14L50 33V51H14Z" fill="'+YE+'"/><rect x="27" y="38" width="10" height="13" fill="'+BL+'"/></g><path d="M4 53H24L28 58L34 50L40 58L44 53H60" fill="none"/><path class="a-sig" d="M7 27Q3 32 7 38M57 27Q61 32 57 38"/>';},
 sun:function(){var r='';for(var k=0;k<8;k++){var a=k*Math.PI/4,c=Math.cos(a),s=Math.sin(a);r+='<path d="M'+(32+17*c).toFixed(1)+' '+(32+17*s).toFixed(1)+'L'+(32+26*c).toFixed(1)+' '+(32+26*s).toFixed(1)+'"/>';}
  return '<g class="a-rays">'+r+'</g><circle class="a-pulse" cx="32" cy="32" r="11" fill="'+OR+'"/>';},
 bolt:function(){return '<path class="a-zap" d="M37 5L15 36H30L25 59L49 26H34Z" fill="#F5D76E"/>';},
 gas:function(){return '<rect x="20" y="20" width="24" height="38" rx="9" fill="'+BL+'"/><path d="M26 20V14H38V20M32 14V8M27 8H37M20 36H44" fill="none"/>';},
 drop:function(){return '<path class="a-drip" d="M32 5C32 5 15 27 15 40A17 17 0 0 0 49 40C49 27 32 5 32 5Z" fill="'+WA+'"/><path d="M24 40A8 8 0 0 0 31 49" fill="none" stroke="#fff"/>';},
 backpack:function(){return '<path d="M24 20V15A8 8 0 0 1 40 15V20" fill="none"/><rect x="14" y="19" width="36" height="40" rx="12" fill="'+GR+'"/><rect x="21" y="38" width="22" height="15" rx="5" fill="'+YE+'"/><path d="M21 44H43M14 31H50" fill="none"/>';},
 radio:function(){return '<path d="M16 22L46 6" fill="none"/><rect x="6" y="22" width="52" height="34" rx="7" fill="'+YE+'"/><circle cx="21" cy="39" r="8" fill="#fff"/><path d="M36 33H50M36 39H50M36 45H50" fill="none"/>';},
 torch:function(){return '<g transform="rotate(-35 32 34)"><rect x="22" y="32" width="20" height="26" rx="4" fill="'+GR+'"/><path d="M19 32H45L41 20H23Z" fill="'+YE+'"/><path d="M32 6V13M20 10L23 15M44 10L41 15" fill="none"/></g>';},
 kit:function(){return '<path d="M22 20V14H42V20" fill="none"/><rect x="8" y="20" width="48" height="36" rx="7" fill="#fff"/><path d="M32 28V48M22 38H42" stroke="'+RD+'" stroke-width="6" fill="none"/>';},
 chat:function(){return '<path d="M8 14H56V42H30L18 54V42H8Z" fill="'+BL+'"/><path d="M18 24H46M18 32H38" fill="none"/>';},
 mail:function(){return '<rect x="6" y="14" width="52" height="36" rx="5" fill="'+YE+'"/><path d="M6 18L32 36L58 18" fill="none"/>';},
 call:function(){return '<rect x="18" y="6" width="28" height="52" rx="7" fill="#fff"/><path d="M28 50H36" fill="none"/><path class="a-sig" d="M9 18Q4 26 9 34M55 18Q60 26 55 34" fill="none"/>';},
 cell:function(){return '<path d="M32 22L20 58M32 22L44 58M25 44H39" fill="none"/><circle cx="32" cy="18" r="4" fill="'+RD+'"/><path class="a-sig" d="M22 12Q18 18 22 24M42 12Q46 18 42 24M16 8Q9 18 16 28M48 8Q55 18 48 28" fill="none"/>';},
 pin:function(){return '<path d="M32 58C32 58 14 38 14 26A18 18 0 0 1 50 26C50 38 32 58 32 58Z" fill="'+RD+'"/><circle cx="32" cy="26" r="7" fill="#fff"/>';},
 mask:function(){return '<path d="M10 24Q32 14 54 24V36Q54 52 32 56Q10 52 10 36Z" fill="'+BL+'"/><path d="M18 32H46M18 40H46" fill="none"/><path d="M10 28H4M54 28H60" fill="none"/>';},
 paw:function(){return '<ellipse cx="32" cy="42" rx="13" ry="11" fill="'+YE+'"/><circle cx="14" cy="28" r="5" fill="'+YE+'"/><circle cx="26" cy="18" r="5" fill="'+YE+'"/><circle cx="38" cy="18" r="5" fill="'+YE+'"/><circle cx="50" cy="28" r="5" fill="'+YE+'"/>';},
 bucket:function(){return '<path d="M14 22H50L45 56H19Z" fill="'+WA+'"/><path d="M14 22Q32 8 50 22" fill="none"/><path d="M19 34H45" fill="none"/>';},
 ladder:function(){return '<path d="M20 6L14 58M44 6L50 58" fill="none"/><path d="M18 18H46M16 30H48M15 42H49" fill="none" stroke="'+OR+'"/>';},
 check:function(){return '<circle cx="32" cy="32" r="24" fill="'+GR+'"/><path class="a-tick" d="M20 33L29 42L45 24" fill="none" stroke-width="5"/>';}
};
function wrap(inner,extra){return '<g fill="none" stroke="'+INK+'" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"'+(extra||'')+'>'+inner+'</g>';}
function icon(name,cls){if(!I[name])return '';return '<svg class="aico '+(cls||'')+'" viewBox="0 0 64 64" aria-hidden="true" focusable="false">'+wrap(I[name]())+'</svg>';}
function ic(name,x,y,s,delay,anim){return '<g transform="translate('+x+' '+y+') scale('+s+')"><g class="'+(anim||'a-bob')+'" style="animation-delay:'+(delay||0)+'s">'+wrap(I[name]())+'</g></g>';}
function T(x,y,txt,size,opt){opt=opt||{};return '<text x="'+x+'" y="'+y+'" font-size="'+size+'" text-anchor="'+(opt.a||'middle')+'" fill="'+(opt.f||INK)+'" '+(opt.b?'font-weight="700" ':'')+'stroke="none">'+txt+'</text>';}


function wrapIn(inner){return '<g fill="none" stroke="'+INK+'" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">'+inner+'</g>';}
function floodS(level){
  var y=[400,318,262][level],rain='';
  if(level>0){rain='<g class="a-rain" stroke="#8FB4D0" stroke-width="2" stroke-linecap="round" opacity=".7">';for(var i=0;i<26;i++){var x=20+i*30+(i%3)*6,yy=14+((i*37)%70);rain+='<line x1="'+x+'" y1="'+yy+'" x2="'+(x-6)+'" y2="'+(yy+16)+'"/>';}rain+='</g>';}
  var o='<rect width="800" height="400" fill="'+(level?'#DCE6EE':'#E8F2F8')+'" stroke="none"/>'
  +'<ellipse cx="170" cy="46" rx="62" ry="20" fill="#fff" stroke="none" opacity=".9"/><ellipse cx="215" cy="38" rx="44" ry="18" fill="#fff" stroke="none" opacity=".9"/><ellipse cx="600" cy="56" rx="70" ry="20" fill="#fff" stroke="none" opacity=".9"/>'
  +rain+'<rect y="290" width="800" height="110" fill="#E9DFC8" stroke="none"/><rect x="400" y="290" width="400" height="20" fill="#D4CFC6" stroke="none"/><rect x="468" y="296" width="34" height="8" rx="3" fill="#8D8678" stroke-width="2"/>'
  +'<rect x="700" y="310" width="100" height="70" fill="#BCD8EA" stroke-width="2"/>'
  +'<rect x="90" y="290" width="300" height="90" fill="#EDE5D6" stroke-width="3" stroke-dasharray="9 6"/><rect x="90" y="150" width="300" height="140" fill="#FFF6E7"/><line x1="90" y1="220" x2="390" y2="220" stroke-width="2"/>'
  +'<polygon points="76,152 240,78 404,152" fill="#EFC3B2"/><line x1="76" y1="152" x2="76" y2="290" stroke="#6D7E8A" stroke-width="5"/>'
  +'<rect x="200" y="238" width="38" height="52" fill="#E3D2B6" stroke-width="2.5"/><rect x="120" y="172" width="50" height="36" fill="#CFE3F1" stroke-width="2.5"/><rect x="300" y="172" width="50" height="36" fill="#CFE3F1" stroke-width="2.5"/>'
  +'<rect x="330" y="236" width="28" height="38" rx="3" fill="#fff" stroke-width="2.5"/><path d="M346 242L340 256H347L344 268L353 252H346Z" fill="#E5B73B" stroke-width="1.2"/>'
  +'<circle cx="150" cy="252" r="8" fill="#F3CDB8" stroke-width="2"/><path d="M138 290Q138 264 150 262Q162 264 162 290Z" fill="#C9B8E0" stroke-width="2"/>'
  +'<rect x="120" y="330" width="46" height="34" fill="#D9C7A6" stroke-width="2"/><rect x="300" y="322" width="64" height="42" fill="#D9C7A6" stroke-width="2"/>'
  +'<rect x="560" y="262" width="110" height="30" rx="9" fill="#BFD6EA"/><rect x="580" y="246" width="62" height="22" rx="8" fill="#DCEAF5"/><circle cx="585" cy="294" r="11" fill="#6D6A73" stroke-width="2"/><circle cx="647" cy="294" r="11" fill="#6D6A73" stroke-width="2"/>'
  +'<rect x="0" y="'+y+'" width="800" height="'+(400-y)+'" fill="#7FB2D6" opacity=".5" stroke="none"/>';
  if(level){var d='M0 '+y,k;d+='q25 -8 50 0';for(k=0;k<15;k++)d+=' t50 0';o+='<g class="a-wv3"><path d="'+d+'" fill="none" stroke="#fff" stroke-width="3" opacity=".8"/></g>';}
  return o;
}
var S={
 family:function(){
  return '<ellipse cx="200" cy="196" rx="175" ry="10" fill="#EAF3EC" stroke="none"/>'
  +'<rect x="226" y="62" width="14" height="30" fill="'+GR+'"/>'
  +'<rect x="150" y="104" width="100" height="84" fill="'+YE+'"/>'
  +'<path d="M138 106L200 52L262 106Z" fill="'+RD+'"/>'
  +'<rect x="188" y="146" width="24" height="42" fill="'+GR+'"/><circle cx="206" cy="168" r="2" fill="'+INK+'"/>'
  +'<rect x="162" y="120" width="22" height="22" fill="'+BL+'"/><rect x="216" y="120" width="22" height="22" fill="'+BL+'"/>'
  +'<path class="a-beat" d="M227 138C218 131 219 123 224 123C226 123 227 125 227 125C227 125 228 123 230 123C235 123 236 131 227 138Z" fill="'+RD+'" stroke-width="2"/>'
  +ic('flame',22,16,.95,0)+ic('quake',22,112,.95,.5)+ic('wave',314,16,.95,.25)+ic('sun',314,112,.95,.75);
 },
 alert:function(){
  var c=function(d){return '<circle class="a-ring2" cx="80" cy="56" r="16" fill="none" stroke="'+DG+'" stroke-width="3" style="animation-delay:'+d+'s"/>';};
  return '<path d="M80 62L58 192M80 62L102 192M66 142H94M72 112H88" fill="none"/><circle cx="80" cy="56" r="8" fill="'+RD+'"/>'+c(0)+c(.9)+c(1.8)
  +'<path class="a-dash" d="M112 70Q180 18 244 58" fill="none" stroke="'+DG+'" stroke-dasharray="6 9"/>'
  +'<g class="a-phone"><rect x="250" y="22" width="86" height="170" rx="16" fill="#fff"/><rect x="259" y="42" width="68" height="132" rx="6" fill="'+BL+'"/>'
  +'<rect x="264" y="68" width="58" height="56" rx="8" fill="'+RD+'"/>'+T(293,92,'112',20,{b:1,f:'#fff'})+T(293,110,'GR-Alert',10,{b:1,f:'#fff'})
  +'<rect x="265" y="134" width="56" height="6" rx="3" fill="#CFC8BA" stroke="none"/><rect x="265" y="147" width="38" height="6" rx="3" fill="#CFC8BA" stroke="none"/></g>'
  +T(80,214,'Cell Broadcast',12,{b:1});
 },
 meet:function(){
  var path='M59 142L59 188L250 188L292 152';
  var dot=reduce?'':'<circle r="6" fill="'+INK+'" stroke="#fff"><animateMotion dur="6s" repeatCount="indefinite" path="'+path+'"/></circle>';
  return '<rect x="2" y="2" width="396" height="216" rx="14" fill="#EAF3EC"/>'
  +'<rect x="3" y="170" width="394" height="34" fill="#fff" stroke="none"/><path d="M3 187H397" stroke="'+WA+'" stroke-dasharray="10 8" stroke-width="2"/>'
  +'<path d="M3 36H397" stroke-width="2"/><path d="M200 36V62M96 36V62M84 46H108M188 46H212" stroke-width="2.5"/>'+T(200,26,'Καλώδια',12,{f:'#5E5A66'})
  +'<rect x="24" y="86" width="70" height="56" fill="'+YE+'"/><path d="M16 88L59 52L102 88Z" fill="'+RD+'"/><rect x="50" y="108" width="18" height="34" fill="'+GR+'"/>'+T(50,166,'Σπίτι',12,{b:1,a:'end'})
  +'<path d="M128 130V112M152 134V122" /><circle cx="128" cy="98" r="20" fill="#9BC9A5"/><circle cx="153" cy="114" r="15" fill="#9BC9A5"/>'+T(140,70,'Δέντρα',12,{f:'#5E5A66'})
  +'<rect x="228" y="62" width="150" height="92" rx="10" fill="'+YE+'" stroke-dasharray="7 6"/>'+T(303,54,'Ανοιχτός χώρος',12,{f:'#5E5A66'})
  +'<circle class="a-ring2" cx="303" cy="112" r="14" fill="'+DG+'" fill-opacity=".25" stroke="none"/><circle cx="303" cy="112" r="8" fill="'+DG+'"/>'
  +'<path d="M303 112V82" stroke-width="2.5"/><path class="a-flag" d="M303 82L325 90L303 98Z" fill="'+RD+'" stroke-width="2"/>'+T(303,146,'Σημείο συνάντησης',12,{b:1})
  +'<path class="a-march" d="'+path+'" fill="none" stroke="'+DG+'" stroke-width="3.5" stroke-dasharray="2 9"/>'+dot;
 },
 bag:function(){
  return '<ellipse cx="200" cy="198" rx="150" ry="9" fill="#EAF3EC" stroke="none"/>'
  +'<g transform="translate(152 82) scale(1.5)"><g fill="none" stroke="'+INK+'" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">'+I.backpack()+'</g></g>'
  +ic('radio',70,26,.85,0,'a-pop')+ic('torch',174,6,.85,1.2,'a-pop')+ic('kit',270,26,.85,2.4,'a-pop')
  +'<rect x="296" y="148" width="92" height="40" rx="12" fill="'+YE+'"/>'+T(342,174,'≈ 72 ώρες',15,{b:1});
 },
 table:function(){
  var P=function(x,fill,s,dy){var by=150+(dy||0);return '<g class="a-nod" style="animation-delay:'+(x%3*.4)+'s"><path d="M'+(x-26*s)+' '+by+'Q'+(x-26*s)+' '+(by-38*s)+' '+x+' '+(by-38*s)+'Q'+(x+26*s)+' '+(by-38*s)+' '+(x+26*s)+' '+by+'Z" fill="'+fill+'"/><circle cx="'+x+'" cy="'+(by-58*s)+'" r="'+(18*s)+'" fill="'+YE+'"/><circle cx="'+(x-6*s)+'" cy="'+(by-60*s)+'" r="1.6" fill="'+INK+'"/><circle cx="'+(x+6*s)+'" cy="'+(by-60*s)+'" r="1.6" fill="'+INK+'"/><path d="M'+(x-6*s)+' '+(by-52*s)+'Q'+x+' '+(by-47*s)+' '+(x+6*s)+' '+(by-52*s)+'" stroke-width="2" fill="none"/></g>';};
  var B=function(x,y,d){return '<path d="M'+x+' '+y+'h46a8 8 0 0 1 8 8v16a8 8 0 0 1-8 8h-26l-10 9v-9h-10a8 8 0 0 1-8-8v-16a8 8 0 0 1 8-8z" fill="#fff"/>'+[0,1,2].map(function(i){return '<circle class="a-dot" cx="'+(x+14+i*14)+'" cy="'+(y+16)+'" r="3" fill="'+INK+'" stroke="none" style="animation-delay:'+(d+i*.25)+'s"/>';}).join('');};
  return P(70,GR,1)+P(150,BL,1)+P(250,RD,.72,16)+P(330,OR,1)
  +'<rect x="30" y="148" width="340" height="20" rx="7" fill="#D9C3A0"/><path d="M60 168V196M340 168V196"/>'
  +'<rect x="168" y="138" width="64" height="10" rx="2" fill="#fff" stroke-width="2"/>'
  +B(30,20,0)+B(316,20,.6)
  +'<circle cx="200" cy="40" r="24" fill="#fff"/><path d="M200 22V24M200 56V58M182 40H184M216 40H218" stroke-width="2"/><path class="a-hand" d="M200 40V24" stroke-width="3"/><circle cx="200" cy="40" r="2.5" fill="'+INK+'"/>'
  +T(200,208,'6 στάσεις × 5 λεπτά',13,{b:1});
 },
 firemap:function(){
  var cols=['#DDEBD5','#F1F2C6','#FBE6B8','#F7CBAE','#EFA9A4'],nm=['Χαμηλή','Μέση','Υψηλή','Πολύ υψηλή','Συναγερμός'],s='';
  for(var k=0;k<5;k++){var x=24+k*72;s+='<rect x="'+x+'" y="70" width="64" height="76" rx="10" fill="'+cols[k]+'"/>'+T(x+32,106,String(k+1),26,{b:1})+T(x+32,130,nm[k],10.5,{});}
  return s+'<g class="a-bob"><path d="M232 24L222 44H242Z" fill="'+RD+'"/><path d="M232 44V60" stroke-width="3"/></g>'+T(200,176,'Ισχύει για την επόμενη ημέρα',13,{b:1})+T(200,196,'Βγαίνει πριν τις 12:30 της προηγούμενης',11,{f:'#5E5A66'});
 },
 perimeter:function(){
  var em=function(x,d){return '<circle class="a-ember" cx="'+x+'" cy="130" r="4" fill="'+OR+'" stroke="none" style="animation-delay:'+d+'s"/>';};
  return '<ellipse cx="200" cy="198" rx="180" ry="10" fill="#EAF3EC" stroke="none"/>'
  +'<ellipse class="a-ring2" cx="200" cy="150" rx="110" ry="40" fill="none" stroke="'+DG+'" stroke-dasharray="7 7"/>'
  +'<rect x="156" y="100" width="88" height="80" fill="'+YE+'"/><path d="M146 102L200 54L254 102Z" fill="'+RD+'"/><rect x="190" y="138" width="20" height="42" fill="'+GR+'"/><rect x="166" y="116" width="18" height="18" fill="'+BL+'"/><rect x="216" y="116" width="18" height="18" fill="'+BL+'"/>'
  +'<g class="a-sway"><rect x="40" y="160" width="50" height="14" rx="3" fill="#C8A57E"/><rect x="48" y="146" width="50" height="14" rx="3" fill="#D8B88E"/><path d="M62 160V174M76 160V174" fill="none"/></g>'
  +'<g class="a-sway" style="animation-delay:.6s"><path d="M300 176L330 150L356 176Z" fill="#E8D9A0"/><path d="M310 176L330 160L346 176" fill="none"/></g>'
  +'<path d="M260 180Q280 150 300 180" fill="none" stroke="'+DG+'" stroke-width="4"/>'
  +'<path d="M14 168Q24 150 34 168T54 168" fill="none" stroke="#C9B45E"/>'
  +em(120,0)+em(300,1.1)+em(70,2.1)+T(200,214,'Οι καύτρες ανάβουν ό,τι εύφλεκτο βρίσκεται δίπλα στο σπίτι',11.5,{b:1});
 },
 call199:function(){
  var bub=function(x,y,d,txt,ic2){return '<g class="a-pop2" style="animation-delay:'+d+'s"><rect x="'+x+'" y="'+y+'" width="150" height="46" rx="14" fill="#fff"/>'+ic(ic2,x+6,y+3,.62,0,'')+T(x+92,y+28,txt,12,{b:1})+'</g>';};
  return '<g class="a-phone"><rect x="30" y="26" width="80" height="164" rx="16" fill="#fff"/><rect x="38" y="46" width="64" height="124" rx="6" fill="'+BL+'"/><rect x="46" y="70" width="48" height="46" rx="8" fill="'+RD+'"/>'+T(70,100,'199',20,{b:1,f:'#fff'})+'</g>'
  +bub(160,30,0,'Πού είμαι','pin')+bub(160,92,1.2,'Πού είναι η φωτιά','flame')+bub(160,154,2.4,'Τι καίγεται','bucket');
 },
 smoke:function(){
  var cl=function(x,y,d){return '<g class="a-drift" style="animation-delay:'+d+'s"><ellipse cx="'+x+'" cy="'+y+'" rx="36" ry="18" fill="#D9D5CF"/><ellipse cx="'+(x+22)+'" cy="'+(y-10)+'" rx="26" ry="15" fill="#E5E1DB"/></g>';};
  return cl(60,56,0)+cl(120,100,1.6)+cl(30,130,3.2)
  +'<rect x="190" y="80" width="150" height="104" fill="'+YE+'"/><path d="M180 82L265 30L350 82Z" fill="'+RD+'"/>'
  +'<rect x="206" y="104" width="34" height="34" fill="'+BL+'"/><path d="M206 121H240M223 104V138" fill="none"/><rect x="290" y="104" width="34" height="34" fill="'+BL+'"/><path d="M290 121H324M307 104V138" fill="none"/>'
  +'<rect x="250" y="142" width="30" height="42" fill="'+GR+'"/>'
  +'<g transform="translate(228 152) scale(.5)"><g fill="none" stroke="'+INK+'" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">'+I.mask()+'</g></g>'
  +T(200,206,'Κλειστά παράθυρα όσο υπάρχει καπνός',12,{b:1});
 },

 flood:function(){return floodS(0);},
 flood1:function(){return floodS(1);},
 flood2:function(){return floodS(2);},
 quakeroom:function(){
  return '<rect x="20" y="30" width="360" height="150" fill="#FBF6EA" stroke="none"/><path d="M20 180H380" stroke-width="4"/>'
  +'<g class="a-shk"><rect x="36" y="46" width="62" height="134" fill="#D8B88E"/><path d="M36 82H98M36 118H98M36 152H98" fill="none"/>'
  +'<rect x="42" y="58" width="16" height="22" fill="#9CC5E3" stroke-width="2"/><rect x="62" y="62" width="14" height="18" fill="#E4745E" stroke-width="2"/><rect x="46" y="94" width="24" height="22" fill="#CFE3D4" stroke-width="2"/></g>'
  +'<g class="a-shk" style="animation-delay:.3s"><rect x="106" y="56" width="26" height="42" rx="8" fill="#E5F0F8"/><path d="M106 70H132" fill="none"/></g>'
  +'<g class="a-shk" style="animation-delay:.2s"><path d="M160 30V50" fill="none"/><ellipse cx="160" cy="62" rx="18" ry="11" fill="#F5ECC9"/></g>'
  +'<g class="a-shk" style="animation-delay:.1s"><rect x="138" y="76" width="54" height="30" fill="#CFE3D4"/><path d="M148 96L160 86L172 98L182 88" fill="none" stroke-width="2"/></g>'
  +'<rect x="124" y="132" width="86" height="34" rx="9" fill="#C9B8E0"/><rect x="124" y="164" width="86" height="16" fill="#C9B8E0"/>'
  +'<rect x="236" y="124" width="82" height="9" rx="3" fill="#C8A57E"/><path d="M244 133V180M310 133V180" fill="none"/>'
  +'<rect x="332" y="60" width="40" height="62" fill="#E5F0F8"/><path d="M352 60V122M332 91H372" fill="none"/>'
  +T(200,204,'Σε κάθε δωμάτιο: τι μπορεί να πέσει και πού κρύβομαι',12,{b:1});
 },
 heatday:function(){
  var r='';for(var k=0;k<8;k++){var a=k*Math.PI/4,c=Math.cos(a),sn=Math.sin(a);r+='<path d="M'+(60+36*c).toFixed(1)+' '+(60+36*sn).toFixed(1)+'L'+(60+50*c).toFixed(1)+' '+(60+50*sn).toFixed(1)+'"/>';}
  var hrs=[8,11,14,17,20],s='';
  hrs.forEach(function(hh,i){var x=130+i*62;s+=T(x,150,(hh<10?'0':'')+hh+':00',11,{b:i==1||i==3});s+='<path d="M'+x+' 128V138" fill="none"/>';});
  return '<g class="a-rays" style="transform-origin:60px 60px"><g>'+r+'</g></g><circle cx="60" cy="60" r="26" fill="#F5D76E"/>'
  +'<rect x="192" y="118" width="186" height="10" rx="5" fill="#E8E2D0"/><rect x="192" y="118" width="124" height="10" rx="5" fill="'+RD+'" stroke="none" opacity=".85"/>'
  +'<path d="M130 128H378" fill="none"/>'+s
  +T(254,106,'11:00 – 17:00',15,{b:1})+T(254,180,'Οι πιο ζεστές ώρες της ημέρας',12,{f:'#5E5A66'})
  +'<g transform="translate(20 140) scale(.7)"><g class="a-bob">'+wrapIn(I.drop())+'</g></g>';
 },
 circle:function(){
  return '<circle cx="200" cy="100" r="92" fill="#EAF3EC" stroke-dasharray="5 6"/><circle cx="200" cy="100" r="62" fill="'+GR+'"/><circle cx="200" cy="100" r="32" fill="'+YE+'"/>'
  +'<g class="a-beat"><path d="M200 112C190 104 192 94 197 94C199 94 200 96 200 96C200 96 201 94 203 94C208 94 210 104 200 112Z" fill="'+RD+'" stroke-width="2"/></g>'
  +T(200,134,'Εγώ και οι δικοί μου',9.5,{b:1})+T(200,170,'Γείτονες και συγγενείς',11,{b:1})+T(200,20,'Δήμος · Πολιτική Προστασία · εθελοντές',11,{b:1})
  +'<circle cx="124" cy="100" r="7" fill="#fff"/><circle cx="276" cy="100" r="7" fill="#fff"/><circle cx="200" cy="170" r="0"/><circle cx="154" cy="146" r="7" fill="#fff"/><circle cx="246" cy="146" r="7" fill="#fff"/>';
 },
 quiz:function(){
  var row=function(y,d){return '<rect x="150" y="'+y+'" width="24" height="24" rx="6" fill="#fff"/><path class="a-tk" style="animation-delay:'+d+'s" d="M154 '+(y+13)+'L161 '+(y+20)+'L172 '+(y+6)+'" stroke="'+DG+'" stroke-width="4" fill="none"/><rect x="186" y="'+(y+4)+'" width="'+(d?70:90)+'" height="6" rx="3" fill="#CFC8BA" stroke="none"/><rect x="186" y="'+(y+15)+'" width="50" height="5" rx="2.5" fill="#E1DBCE" stroke="none"/>';};
  return '<rect x="128" y="20" width="150" height="176" rx="14" fill="'+YE+'"/><rect x="176" y="10" width="54" height="22" rx="8" fill="'+GR+'"/>'+row(50,0)+row(94,1)+row(138,2)+'<g class="a-bob"><path d="M318 64L328 86L352 89L334 105L339 129L318 118L297 129L302 105L284 89L308 86Z" fill="#F2A65A"/></g>'+T(334,168,'10 ερωτήσεις',13,{b:1});
 },
 calm:function(){
  return '<g class="a-breath"><circle cx="200" cy="96" r="76" fill="#EAF3EC"/><circle cx="200" cy="96" r="54" fill="'+GR+'"/><circle cx="200" cy="96" r="32" fill="'+DG+'" stroke="none"/></g>'
  +'<g class="a-in">'+T(200,200,'Εισπνοή…',15,{b:1})+'</g><g class="a-out">'+T(200,200,'…εκπνοή',15,{b:1})+'</g>';
 }
};
var H={flood:[800,400],flood1:[800,400],flood2:[800,400],quakeroom:[400,214],heatday:[400,196],circle:[400,206],firemap:[400,208],perimeter:[400,222],call199:[400,208],smoke:[400,214],quiz:[400,210],family:[400,224],alert:[400,224],meet:[400,220],bag:[400,214],table:[400,216],calm:[400,210]};
var ALT={flood:'Τομή σπιτιού με υπόγειο, δρόμο, αυτοκίνητο και ρέμα, χωρίς νερό.',flood1:'Το ίδιο σπίτι με βροχή και ανεβασμένο νερό στον δρόμο.',flood2:'Το ίδιο σπίτι με βροχή και νερό που φτάνει στο ισόγειο.',quakeroom:'Δωμάτιο με βιβλιοθήκη, φωτιστικό, τραπέζι και παράθυρο, που κουνιούνται λίγο.',heatday:'Ήλιος και ώρες της ημέρας με τονισμένο το διάστημα 11:00 έως 17:00.',circle:'Ομόκεντροι κύκλοι: η οικογένεια στο κέντρο, γείτονες και συγγενείς γύρω της, και ο Δήμος και οι εθελοντές στον εξωτερικό κύκλο.',firemap:'Πέντε κατηγορίες κινδύνου πυρκαγιάς, από χαμηλή έως συναγερμός, και ένας δείκτης που δείχνει την ημέρα που ισχύει ο χάρτης.',perimeter:'Σπίτι με ξύλα, ξαπλώστρα και ξερά φύλλα γύρω του και καύτρες που πετούν στον αέρα.',call199:'Κινητό με τον αριθμό 199 και τρεις πληροφορίες που λες: πού είμαι, πού είναι η φωτιά, τι καίγεται.',smoke:'Σπίτι με κλειστά παράθυρα ενώ καπνός περνά απ’ έξω, και μάσκα προστασίας.',quiz:'Λίστα ελέγχου με τρία τικ και ένα αστέρι: το τελικό κουίζ.',family:'Σπίτι με τέσσερα εικονίδια γύρω του: φωτιά, σεισμός, πλημμύρα και καύσωνας.',alert:'Κεραία στέλνει ειδοποίηση 112 GR-Alert σε κινητό τηλέφωνο.',meet:'Χάρτης γειτονιάς: διαδρομή από το σπίτι προς ανοιχτό χώρο μακριά από δέντρα και καλώδια.',bag:'Σακίδιο έκτακτης ανάγκης με ραδιόφωνο, φακό και κουτί πρώτων βοηθειών.',table:'Οικογένεια γύρω από ένα τραπέζι συζητά, με ρολόι των 30 λεπτών.',calm:'Κύκλος που μεγαλώνει και μικραίνει, για αργή αναπνοή.'};
function scene(name){
  if(!S[name])return '';var d=H[name]||[400,220];
  return '<svg class="ascene" viewBox="0 0 '+d[0]+' '+d[1]+'" role="img" aria-label="'+ALT[name]+'"><g fill="none" stroke="'+INK+'" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">'+S[name]()+'</g></svg>';
}
window.EC_ART={icon:icon,scene:scene,names:Object.keys(I)};
})();
