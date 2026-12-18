/* Home screen builder: real DOM components over the assets/ui library. Reuses the game's own live elements (energy/coins/gems/progress/board)
   and triggers the game's own buttons/handlers — no parallel systems. */
(function(){'use strict';var root=document.querySelector('.game-shell');if(!root||!document.getElementById('board'))return;
 var H=document.documentElement,$=function(s){return document.querySelector(s)},U='./assets/UI/';
 function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
 function img(p,alt){p=p.replace(/^buttons\//,'Buttons/').replace(/^panels\//,'Panels/').replace(/^icons\//,'Icons/');return'<img src="'+U+p+'" alt="'+(alt||'')+'" draggable="false">'}
 function fire(sel){var b=$(sel);if(b)b.click()}
 var home=el('div');home.id='homeScreen';var st=el('div');st.id='hsStage';home.appendChild(st);root.insertBefore(home,root.firstChild);H.classList.add('hs-on');
 function btn(cls,art,label,sel){var b=el('button','hs-btn '+cls,img(art));b.type='button';b.setAttribute('aria-label',label);b.onclick=function(){fire(sel)};st.appendChild(b);return b}
 /* top: logo, avatar, cart */
 st.appendChild(el('div','hs-logo',img('banners/logo_mergivolve.png','Mergivolve')));
 btn('hs-avatar','Buttons/icon_avatar_player.png_1024_1024.png','Settings','#settingsBtn');btn('hs-cart','buttons/btn_cart.png','Shop','#shopBtn');
 /* resource pills: art + the game's own live number elements */
 function pill(cls,art,label){var b=el('button','hs-pill '+cls,img(art));b.type='button';b.setAttribute('aria-label',label);b.onclick=function(){fire('#shopBtn')};st.appendChild(b);return b}
 var pe=pill('hs-energy','panels/pill_energy_blank.png','Energy — open shop'),bar=el('div','hs-ebar'),en=el('div','hs-enum');
 var ef=$('#energyFill'),ev=$('#energyVal');if(ef)bar.appendChild(ef);if(ev)en.appendChild(ev);pe.append(bar,en);
 var tab=el('div','hs-tab',img('panels/pill_energy_tab_blank.png')+'<span class="hs-t" id="hsEMax">/100</span>');st.appendChild(tab);
 var pc=pill('hs-coins','panels/pill_coins_blank.png','Coins — open shop'),cn=el('div','hs-num'),cv=$('#coinsVal');if(cv)cn.appendChild(cv);pc.appendChild(cn);
 var pg=pill('hs-gems','panels/pill_gems_blank.png','Gems — open shop'),gn=el('div','hs-num'),gv=$('#gemsVal');if(gv)gn.appendChild(gv);pg.appendChild(gn);
 /* cards */
 var ev=btn('hs-event','panels/card_event_dragons_lair_blank.png',"Dragon's Lair — enter the Digital World",null);ev.onclick=function(){var r=ev.getBoundingClientRect();if(window.MergivolveWorld)window.MergivolveWorld.open({x:r.left+r.width/2,y:r.top+r.height/2});else fire('#world3dBtn')};var qb=btn('hs-quests','panels/card_daily_quests_blank.png','Daily Quests','#missionsBtn');qb.insertAdjacentHTML('beforeend','<span class="hs-qt" id="hsQT"></span><span class="hs-qr hs-qr1" id="hsQ1"></span><span class="hs-qr hs-qr2" id="hsQ2"></span><span class="hs-qc" id="hsQC"></span>');ev.insertAdjacentHTML('beforeend','<span class="hs-et" id="hsET"></span>');
    ev.insertAdjacentHTML('beforeend','<img class="hs-event-art" src="'+U+'Buttons/icon_dragon_event.png_1024_1024.png" alt="">');
  qb.insertAdjacentHTML('beforeend','<img class="hs-quest-art" src="'+U+'Buttons/icon_quest_keeper.png_1024_1024.png" alt="">');          
 /* goal banner: plate + live progress fill + merge count + real i / X buttons */
 var bn=el('div','hs-banner',img('banners/banner_goal_progress_blank.png'));st.appendChild(bn);
 var gt=el('div','hs-gtrack'),wp=$('#worldProgress');if(wp)gt.appendChild(wp);st.appendChild(gt);
 st.appendChild(el('div','hs-ms hs-ms-coin',img('icons/banner_milestone_coin.png')));st.appendChild(el('div','hs-ms hs-ms-gem',img('icons/banner_milestone_gem.png')));
 var gl=el('div','hs-glabel'),mc=$('#mergeCount');if(mc)gl.appendChild(mc);gl.appendChild(el('span','','&nbsp;<span id="hsMU">merges</span>'));st.appendChild(gl);
 btn('hs-info','buttons/btn_goal_info.png','Goal info','#missionsBtn');
 var xb=btn('hs-close','buttons/btn_goal_close.png','Show / hide progress',null);xb.onclick=function(){var c=bn.classList.toggle('hs-collapsed');try{localStorage.setItem('mergivolve-home-goal-collapsed',c?'1':'0')}catch(e){}};
 try{if(localStorage.getItem('mergivolve-home-goal-collapsed')==='1')bn.classList.add('hs-collapsed')}catch(e){}
 /* board + frame (frame is decoration above the board; its interior is transparent) */
 var bd=el('div','hs-board'),bf=$('.board-frame');if(bf)bd.appendChild(bf);st.appendChild(bd);st.appendChild(el('div','hs-frame',img('panels/frame_board_7x9.png')));
 btn('hs-inv','buttons/btn_inventory.png','Inventory','#collectionBtn');btn('hs-daily','buttons/btn_daily_free.png','Daily Free rewards','#missionsBtn');btn('hs-offer','buttons/btn_special_offer.png','Special Offer','#shopBtn');
 /* bottom bar */
 var pn=el('div','hs-panel',img('panels/panel_info_blank.png')+'<div class="hs-ptext" id="hsInfo"></div>');st.appendChild(pn);
 btn('hs-chest','buttons/btn_bar_chest.png','Sanctuary','#collectionBtn');btn('hs-tool','buttons/btn_bar_tool.png','Create','#summonBtn');
 /* live read-only updates: energy max tab, info panel */
 var infoEl=document.getElementById('hsInfo'),last='';
 function txt(){var lang=(document.documentElement.lang||'').indexOf('he')===0||document.documentElement.dir==='rtl';var d={en:'TAP an item to read its details here.',he:'לחצו על פריט כדי לקרוא עליו כאן.'};
  var c=$('.hs-board #board .cell.selected .board-item'),s;
  if(!c)s=lang?d.he:d.en;else{var ds=c.dataset,G=window.MergivolveGame,sp=ds.species&&window.MERGIVOLVE_SPECIES&&window.MERGIVOLVE_SPECIES[ds.species];
   var nm=sp?(lang?sp.nameHe:sp.nameEn):((G&&G.levelName&&G.state)?G.levelName({type:ds.type,level:+ds.level}):(ds.type||'')+' ');s=(nm||'')+' · '+(lang?'רמה ':'Level ')+ds.level+(ds.egg?(lang?' · ביצה':' · egg'):'')}
  if(s!==last){last=s;infoEl.textContent=s}
  [['coinsVal',68,29],['gemsVal',58,29]].forEach(function(c){var e=document.getElementById(c[0]);if(e&&e.parentElement){var L=(e.textContent||'').length;e.parentElement.style.fontSize=(L>=7?18:L>=5?23:29)+'px';e.style.fontSize=(L>=7?18:L>=5?23:29)+'px'}});
  (function(){var G=window.MergivolveGame,he=lang;if(!G||!G.missions)return;var M=G.missions(),T=function(k){return G.t(k)},done=M.filter(function(m){return m.done}).length;
   var q=document.getElementById('hsQT');if(q)q.textContent=he?'יעדים יומיים':'Daily Quests';
   [0,1].forEach(function(i){var m=M[i],e=document.getElementById('hsQ'+(i+1));if(!e||!m)return;var ok=m.done||m.claimed;e.innerHTML=(ok?'<img src="'+U+'Icons/quest_check.png" alt="">':'<i class="hs-cb"></i>')+'<span>'+m.title+' '+Math.min(m.val,m.goal)+'/'+m.goal+'</span>'});
   var c=document.getElementById('hsQC');if(c)c.textContent=done+'/'+M.length;
   var E=window.MERGIVOLVE_EVENTS&&window.MERGIVOLVE_EVENTS.current,end;if(E&&E.endsAt)end=new Date(E.endsAt).getTime();else{var d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()+((8-d.getDay())%7||7));end=d.getTime()}
   var ms=Math.max(0,end-Date.now()),dd=Math.floor(ms/864e5),hh=Math.floor(ms%864e5/36e5),mm=Math.floor(ms%36e5/6e4),et=document.getElementById('hsET');if(et)et.textContent=dd>0?dd+'d '+hh+'h':hh+'h '+mm+'m'})();
  var mu=document.getElementById('hsMU');if(mu)mu.textContent=lang?'מיזוגים':'merges';
  var m=document.getElementById('hsEMax'),e=document.getElementById('energyVal');if(m&&e)m.textContent=(e.textContent||'0').trim()+'/100'}
 setInterval(txt,250);txt();
 /* scale the 736x1403 design to the viewport (keeps proportions) */
 function fit(){var s=Math.min(innerWidth/736,innerHeight/1403);st.style.transform='scale('+s+')';st.style.left=((innerWidth-736*s)/2)+'px';st.style.top=((innerHeight-1403*s)/2)+'px'}
 addEventListener('resize',fit);fit();window.MergivolveHome={stage:st,fit:fit};
})();
