
/* Menu art: swaps the emoji used by the game's menus for real artwork. */
(function(){'use strict';

 var UI='./assets/UI/';
 var COIN=UI+'Icons/banner_milestone_coin.png';
 var GEM=UI+'Icons/banner_milestone_gem.png';
 var BOLT=UI+'Icons/banner_milestone_bolt.png';
 var BOARD=UI+'Items/game_board_empty__C.png';

 var D=UI+'Items/',I=UI+'Items/';

 var SHOP={
  'boost-energy':[I+'energy_potion_green__A.png','exact'],
  'boost-lucky':[I+'vitality_brew_pink__B.png','close'],
  'boost-coins':[I+'coin_stack__C.png','exact'],
  'boost-magnet':[I+'mana_elixir_purple__B.png','needs-icon'],
  'boost-seed':[UI+'Buttons/icon_egg_moss.png_1024_1024.png','close'],
  'boost-hammer':[UI+'Buttons/btn_bar_tool.png','needs-icon'],
  'boost-maker':[I+'egg_forest__B.png','close'],

  'board-moon':[D+'board_moon.png','exact'],
  'board-ocean':[D+'board_ocean.png','exact'],
  'board-sunset':[D+'board_sunset.png','exact'],
  'board-cosmic':[D+'board_cosmic.png','exact'],

  'look-gold':[D+'maker_gold.png','exact'],
  'look-moon':[D+'maker_moon.png','exact'],
  'look-rainbow':[D+'maker_rainbow.png','exact'],

  'fx-gold':[I+'coin_gold__C.png','close'],
  'fx-petal':[I+'flower_bag__B.png','close'],
  'fx-crystal':[I+'gems_pile__C.png','exact'],
  'fx-rainbow':[I+'gems_cluster__D.png','close'],
  'fx-meteor':[UI+'Buttons/icon_egg_ember.png_1024_1024.png','close'],

  'aura-gold':[I+'egg_star__B.png','close'],
  'aura-moon':[I+'egg_nebula__B.png','close'],
  'aura-rainbow':[I+'egg_crystal__B.png','close'],

  'charm-crown':[D+'charm_crown.png','exact'],
  'charm-flower':[I+'flower_bag__B.png','close'],
  'charm-halo':[I+'gems_pink__C.png','close']
 };

 var EMO={
  '\u{1FA99}':COIN,
  '\u{1F4A0}':GEM,
  '\u{1F48E}':GEM,
  '\u26A1':BOLT
 };

 var RE=/[\u{1F300}-\u{1FAFF}\u2600-\u26FF\u2B50\u2728\u26A1\uFE0F]/gu;

 function img(src){
  var i=document.createElement('img');
  i.className='mv-ico';
  i.src=src;
  i.alt='';
  i.draggable=false;
  return i;
 }

 function walk(n){
  if(n.nodeType===3){
   var t=n.nodeValue;
   if(!RE.test(t)){
    RE.lastIndex=0;
    return;
   }
   RE.lastIndex=0;
   var f=document.createDocumentFragment(),last=0,m;
   while((m=RE.exec(t))){
    f.appendChild(document.createTextNode(t.slice(last,m.index)));
    var s=EMO[m[0]];
    if(s)f.appendChild(img(s));
    last=m.index+m[0].length;
   }
   f.appendChild(document.createTextNode(t.slice(last)));
   RE.lastIndex=0;
   n.parentNode.replaceChild(f,n);
   return;
  }

  if(n.nodeType!==1||n.classList.contains('mv-ico'))return;
  Array.prototype.slice.call(n.childNodes).forEach(walk);
 }

 function convert(root){
  root.querySelectorAll('.shop-product').forEach(function(p){
   var b=p.querySelector('[data-shop-item]');
   var ic=p.querySelector('.shop-product-icon');
   if(!b||!ic||ic.querySelector('img'))return;

   var m=SHOP[b.dataset.shopItem];
   ic.textContent='';

   if(m){
    var i=img(m[0]);
    i.className='';
    i.dataset.match=m[1];
    ic.appendChild(i);
   }
  });

  walk(root);
  hideEmptyIcons(root);
 }

 function hideEmptyIcons(root){
  root.querySelectorAll('[class*="icon"],.shop-art').forEach(function(e){
   if(e.classList.contains('mv-ico')||e.classList.contains('shop-product-icon'))return;
   if(!e.querySelector('img')&&!(e.textContent||'').trim()){
    e.classList.add('mv-empty-icon');
   }
  });
 }

 var mo,busy=false;

 function run(){
  if(busy)return;
  busy=true;
  try{
   var b=document.getElementById('modalBackdrop');
   if(b)convert(b);
  }finally{
   busy=false;
  }
 }

 document.addEventListener('DOMContentLoaded',function(){
  var b=document.getElementById('modalBackdrop');
  if(!b)return;
  mo=new MutationObserver(run);
  mo.observe(b,{
   childList:true,
   subtree:true,
   characterData:true
  });
  run();
 });

 window.MergivolveMenus={
  SHOP:SHOP,
  report:function(){
   var o={exact:[],close:[],'needs-icon':[]};
   Object.keys(SHOP).forEach(function(k){
    o[SHOP[k][1]].push(k);
   });
   return o;
  }
 };

})();

