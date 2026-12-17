/* Digital World — DESIGN DATA (not engine code). Costs and keyword rules are PROPOSALS: edit freely.
   A species lives in the first restored zone whose `rule` matches "<category> <id>"; otherwise in the Meadow (always open). */
window.MERGIVOLVE_WORLD={version:1,
 zones:[
  {id:'meadow',start:true,cost:0,pos:[368,1030],en:'Sunny Meadow',he:'ערבה שטופת שמש',descEn:'Every new monster settles here first.',descHe:'כל מפלצת חדשה מתיישבת כאן קודם.'},
  {id:'forest',cost:300,pos:[180,830],rule:'forest|nature|tree|fae|house|mushroom|leshy|hulder|wolf|fox',en:'Enchanted Forest',he:'יער קסום',descEn:'Moss, roots and glowing mushrooms.',descHe:'אזוב, שורשים ופטריות זוהרות.',egg:'icon_egg_moss'},
  {id:'crystal',cost:600,pos:[556,660],rule:'cave|giant|golem|metal|mountain|ice|yeti|troll|cyclops|titan',en:'Crystal Caves',he:'מערות הגבישים',descEn:'Echoing caves full of living crystal.',descHe:'מערות מהדהדות מלאות גבישים חיים.'},
  {id:'flame',cost:900,pos:[180,490],rule:'fire|hell|demon|volcan|ifrit|phoenix|inferno|rakshasa|cerberus',en:'Flame Valley',he:'עמק הלהבות',descEn:'A valley of lava rivers and warm embers.',descHe:'עמק של נהרות לבה וגחלים חמות.',egg:'icon_egg_ember'},
  {id:'lake',cost:1200,pos:[556,330],rule:'water|sea|lake|river|aquatic|kappa|siren|selkie|naga|kraken|hydra|kelpie',en:'Mystic Lake',he:'האגם המסתורי',descEn:'A still lake that glows at night.',descHe:'אגם שקט שזוהר בלילה.'}
 ],
 order:['lake','flame','crystal','forest'],
 /* ART SLOTS — set a path to use real artwork instead of the vector fallback. Sizes are in design pixels (stage 736x1403).
    background: one full-scene PNG/WebP 736x1403 (sky, mountains, ground, path); zones: per-zone art centred on the plot (about 340x200): restored / locked. */
 art:{background:'',zones:{meadow:{restored:'',locked:''},forest:{restored:'',locked:''},crystal:{restored:'',locked:''},flame:{restored:'',locked:''},lake:{restored:'',locked:''}}}};
