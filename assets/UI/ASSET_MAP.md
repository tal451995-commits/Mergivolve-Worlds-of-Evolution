# assets/ui — asset map (component -> file -> role -> what it triggers)
Source of the whole design: `assets/mergivolve/merge-home-shell.png` (736x1403, never modified). Sizes/positions: `ui-manifest.json`. Visual check of every file: `qa-gallery.html`.

| Home-screen component | File | Real element | Action (existing game function, no new system) |
|---|---|---|---|
| Logo | banners/logo_mergivolve.png | decoration | - |
| Avatar | buttons/btn_avatar.png | button | opens Settings (language, music/effects) |
| Cart | buttons/btn_cart.png | button | opens Shop |
| Energy pill | panels/pill_energy_blank.png + tab | button + live `#energyFill/#energyVal` | opens Shop; bar and number are the game's own live elements |
| Coins / Gems pills | panels/pill_coins_blank.png, pill_gems_blank.png | button + live `#coinsVal/#gemsVal` | open Shop |
| Event card (Dragon's Lair) | panels/card_event_dragons_lair.png | button | opens the 3D Digital World overlay |
| Daily Quests card | panels/card_daily_quests.png | button | opens Missions |
| Goal banner | banners/banner_goal_progress_blank.png | plate + live `#worldProgress` fill + `#mergeCount` | "i" opens Missions, "X" shows/hides the progress |
| Board frame | panels/frame_board_7x9.png | decoration (interior transparent) | the real 7x9 board sits inside |
| Gate | decoration/gate_keyhole_arch.png | drawn on the bottom-centre cell | decoration (items placed there stay visible/tappable) |
| Inventory / Daily Free / Special Offer | buttons/btn_inventory.png, btn_daily_free.png, btn_special_offer.png | buttons | Sanctuary / Missions (free rewards) / Shop |
| Info panel | panels/panel_info_blank.png | panel + live text | shows the selected item (name, level) |
| Bottom-left chest / tool | buttons/btn_bar_chest.png, btn_bar_tool.png | buttons | Sanctuary / the game's own Create (summon) |

Sample-data pieces still baked into art (no event/quest system exists yet): event name + "1d 11h" timers, the Daily Quests text, button labels (English), milestone icons on the goal banner.
`items/` = board-item candidates (potions, eggs, chests, gems, coins, monsters, hi-res singles) with real alpha; not wired into the board yet.

## Added in the world/menus step
| Use | File | Notes |
|---|---|---|
| Menus + world sheets + world buttons | menus/panel_cream_9s.png, btn_green_9s.png, btn_blue_9s.png | real 9-slice (border-image); label/icon removed from the design buttons, caps mirrored |
| Habitat nests (Forest / Flame Valley) | icons/pack/icon_egg_moss.png, icon_egg_ember.png | from the supplied icon pack, native pixels |
| Currency icons in menus/world | icons/banner_milestone_coin.png, _gem.png, _bolt.png | exact pixels from the design |
| Shop product art | items/*.png | see MergivolveMenus.report() for exact / close / category-placeholder |

## Icon pack status (15 icons listed in the supplied gallery)
Only 2 are embedded in the HTML file (moss egg, ember egg). The other 13 are Google-hosted links that cannot be downloaded from here, so they are NOT integrated yet.
| Pack icon | Intended slot |
|---|---|
| icon_avatar_player | Merge Home avatar ring (buttons/btn_avatar.png) |
| icon_gold_coin | coin icon in pills / shop / world (replaces banner_milestone_coin.png) |
| icon_chest_treasure | Daily Free + Special Offer buttons (chest art) |
| icon_dragon_event | Event card portrait (Dragon's Lair) |
| icon_quest_keeper | Daily Quests card portrait |
| icon_egg_moss, icon_egg_ember | DONE: Forest and Flame Valley nests |
| icon_egg_crystal | Crystal Caves nest (slot ready: add `egg:` in world-data.js) |
| icon_egg_starlight | Mystic Lake nest (slot ready) |
| icon_creature_fluff / _sprout / _cyclops | board monster art candidates (no fixed slot yet) |
| icon_potion_energy | Energy pill bolt + shop "Energy Dew" |
| icon_potion_elixir | shop boosts |
| icon_portal_gate | dedicated Digital World button (today the Dragon's Lair card is the entrance) |
