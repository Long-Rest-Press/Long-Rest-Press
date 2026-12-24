// The catalog: every post on the site lives in this one file.
// The home page, "Latest" section, fandom cards and Browse search all read from here.
// Released posts have a date and a url. Planned posts have soon: true instead.

window.SITE = {
  types: ["Subclass", "Adventure", "Setting", "Optional Rules", "Magic Item", "Spell", "Monster"],

  classes: ["Artificer", "Barbarian", "Bard", "Cleric", "Druid", "Fighter", "Monk", "Paladin",
            "Ranger", "Rogue", "Sorcerer", "Warlock", "Wizard"],

  // planned = how many subclasses are in the queue for this fandom (the big gold number).
  // The card shows whichever is higher: planned, or the subclasses actually listed below.
  fandoms: [
    { name: "Hollow Knight & Silksong",    planned: 16, blurb: "Soul, silk, charms, and crests, one for every class" },
    { name: "Destiny",                     planned: 15, blurb: "Light-wielding Guardians" },
    { name: "Final Fantasy",               planned: 15, blurb: "Classic jobs, reforged for the 2024 rules" },
    { name: "Elden Ring",                  planned: 2,  blurb: "Knights and hunters of the Lands Between" },
    { name: "Dishonored",                  planned: 6,  blurb: "The Outsider's marked and the Empire's inventors" },
    { name: "Book & Anime",                planned: 2,  blurb: "Soulstamp forgers and sworn slayers" },
    { name: "Pokémon",                     planned: 5,  blurb: "One evolution line per subclass, from humble start to final form" },
    { name: "Spell-cialists",              planned: 4,  blurb: "One spell, built into a whole fighting style" },
    { name: "Standalones",                 planned: 3,  blurb: "Grid-runners, portal-throwers, and legendary arcanists" }
  ],

  posts: [
    // ---- Released ----
    {
      title: "Warrior of the Void",
      type: "Subclass",
      class: "Monk",
      fandom: "Hollow Knight & Silksong",
      inspired: "Hollow Knight",
      date: "2026-10-15",
      version: "Release 1 · v0.1 Playtest",
      url: "warrior-of-the-void.html",
      image: "",
      summary: "A silent warrior who tears Soul from enemies with every nail strike, then spends it to heal or to unleash screaming spirits, with charms that change how you fight and hidden resonances to discover."
    },

    // ---- Launch set (released together; same-day posts appear on the home page in this order) ----
    { title: "Silk Hunter",          type: "Subclass", class: "Ranger",    fandom: "Hollow Knight & Silksong", inspired: "Hornet Silksong crests Bind needle", date: "2026-10-22", version: "v0.1 Playtest", url: "silk-hunter.html", image: "images/silk-hunter.jpg",
      summary: "A swift hunter who fights with a thread-bound needle, weaves Silk from every strike, crafts deadly tools, and changes her whole fighting style by the crest she wears." },
    { title: "Voidwalker",           type: "Subclass", class: "Wizard",    fandom: "Destiny", guide: "destiny-overview.html", inspired: "Destiny 2 Warlock Void Nova Bomb Nova Warp Devour", date: "2026-10-22", version: "v0.1 Playtest", url: "voidwalker.html", image: "",
      summary: "A glass cannon who survives by consuming enemies: a lingering Vortex Grenade, a life-draining melee cantrip, and Nova Bomb or Nova Warp." },
    { title: "Oath of the Wyrmguard", type: "Subclass", class: "Paladin",  fandom: "Final Fantasy", inspired: "Dragoon Final Fantasy Tactics FFT FFTA lance wyvern jump", date: "2026-10-22", version: "v0.1 Playtest", url: "oath-of-the-wyrmguard.html", image: "",
      summary: "The Dragoon reimagined: dragon-bonded knights who leap into battle on wyvern-back, and the order's executioners when one of their own falls to corruption." },
    { title: "The Outsider",         type: "Subclass", class: "Warlock",   fandom: "Dishonored", inspired: "Outsider patron Corvo Emily Daud Billie Blink Bend Time", date: "2026-10-22", version: "v0.1 Playtest", url: "the-outsider.html", image: "",
      summary: "A bored god in a pale suit marks you. Blink, see through walls, stop time, and build Corvo, Emily, Daud, or Billie through invocations." },
    { title: "Machinist",            type: "Subclass", class: "Artificer", fandom: "Final Fantasy", inspired: "Final Fantasy FFXIV FFVI Edgar firearms gun", date: "2026-10-22", version: "v0.1 Playtest", url: "machinist.html", image: "",
      summary: "Every shot builds Heat, spent on gadgets or unleashed in a rapid-fire Hypercharge, at the risk of overheating. Build, spend, overheat, repeat." },
    { title: "Striker",              type: "Subclass", class: "Barbarian", fandom: "Destiny", guide: "destiny-overview.html", inspired: "Destiny 2 Titan Arc Fists of Havoc Thundercrash", date: "2026-10-22", version: "v0.1 Playtest", url: "striker.html", image: "",
      summary: "The storm given fists. Close the distance with a Shoulder Charge, hit like a thunderclap, and get faster with every enemy that drops." },
    { title: "Red Magic Sorcery",    type: "Subclass", class: "Sorcerer",  fandom: "Final Fantasy", inspired: "Red Mage Final Fantasy FFTA2 FFXIV rapier Dualcast", date: "2026-10-22", version: "v0.1 Playtest", url: "red-magic-sorcery.html", image: "",
      summary: "The Red Mage: rapier and spell together, fencing in close and leaping back out to cast. Twin spells early, stack Metamagic later, then cast two at once." },
    { title: "Gearwright",           type: "Subclass", class: "Rogue",     fandom: "Dishonored", inspired: "gadgets crossbow sleep dart mines grenades blueprints Daud Corvo Emily", date: "2026-10-22", version: "v0.1 Playtest", url: "gearwright.html", image: "",
      summary: "An underworld inventor with a pocket full of sleep darts, mines, and grenades, plus blueprints and masterwork weapons found in safes and vaults." },
    { title: "Sunslinger",           type: "Subclass", class: "Rogue",     fandom: "Destiny", guide: "destiny-overview.html", inspired: "Destiny 2 Hunter Solar Golden Gun Blade Barrage", date: "2026-10-22", version: "v0.1 Playtest", url: "sunslinger.html", image: "",
      summary: "The Light's sharpshooter: tripmines, fans of Solar knives, and a Golden Bow of three devastating shots." },
    { title: "Energy Drain",         type: "Spell", kindLabel: "Evocation cantrip", class: "Wizard", fandom: "Destiny", inspired: "Voidwalker cantrip Void Force temporary hit points melee spell attack Destiny 2", date: "2026-10-22", version: "v0.1 Playtest", url: "energy-drain.html", image: "",
      summary: "The Voidwalker's life-draining melee cantrip. A touch of Void deals Force damage, and you gain Temporary Hit Points equal to the damage dealt." },

    { title: "Blue Mage",            type: "Subclass", class: "Wizard",    fandom: "Final Fantasy", inspired: "Blue Mage Final Fantasy Tactics A2 FFTA2 monster abilities Blue Magic saber Libra", date: "2026-10-26", version: "v0.1 Playtest", url: "blue-mage.html", image: "",
      summary: "A saber-wielding Wizard who learns spells from monsters, by surviving their attacks or studying what's left of them, with a Blue Magic table for every creature type." },

    // ---- Threadrunner drop (subclass first so it's the featured release; its Exotics drop follows) ----
    { title: "Threadrunner",         type: "Subclass", class: "Ranger",    fandom: "Destiny", guide: "destiny-overview.html", inspired: "Destiny 2 Hunter Strand Grapple Threaded Spike Silkstrike Woven Mail Unraveled", date: "2026-10-29", version: "v0.1 Playtest", url: "threadrunner.html", image: "",
      summary: "The Strand Hunter: grapple across the battlefield on a line of thread, hurl a ricocheting Threaded Spike, and unleash the Silkstrike rope dart." },
    { title: "Exotics Drop 01: Threadrunner", type: "Magic Item", kindLabel: "Destiny Exotics", fandom: "Destiny", guide: "destiny-exotics.html", inspired: "Destiny 2 Exotic weapons armor Ghost Cyrtarachne's Facade Quicksilver Storm Wish-Keeper Final Warning Hawkmoon Raze-Lighter Bolt-Caster Dark-Drinker forged swords Strand", date: "2026-10-29", version: "v0.1 Playtest", url: "destiny-exotics-drop-01.html", image: "",
      summary: "Nine items released with the Threadrunner: a Ghost companion, Cyrtarachne's Facade, Quicksilver Storm, Wish-Keeper, Final Warning, Hawkmoon, and three forged swords." },

    // ---- Nightmare Troupe drop (subclass first so it's the featured release; the Hallownest setting follows) ----
    { title: "College of the Nightmare Troupe", type: "Subclass", class: "Bard", fandom: "Hollow Knight & Silksong", inspired: "Grimm Troupe Grimmchild Nightmare King Grimm Brumm Carefree Melody Nightmare Lantern Ritual", date: "2026-11-02", version: "v0.1 Playtest", url: "college-of-the-nightmare-troupe.html", image: "",
      summary: "A troupe performer who dances through scarlet fire, vanishes when struck, and raises a hungry Grimmchild, until the Ritual demands a final choice: continue it or banish the Troupe." },
    { title: "Hallownest",           type: "Setting", fandom: "Hollow Knight & Silksong", inspired: "Hollow Knight location Underdark Dirtmouth Infection Radiance Pale King benches Crossroads Greenpath City of Tears Deepnest Elderbug Cornifer Quirrel Seer Hornet", date: "2026-11-02", version: "v0.1 Playtest", url: "hallownest.html", image: "",
      summary: "A fallen bug kingdom on the edge of the Underdark: Infection rules, safe benches, places and people, a d6 travel table, and three adventure hooks." },

    // ---- Nailmaster drop (subclass first so it's the featured release; the City of Tears location follows) ----
    { title: "Nailmaster",           type: "Subclass", class: "Fighter",   fandom: "Hollow Knight & Silksong", inspired: "Nailmasters Oro Mato Sheo Great Nailsage Nail Arts Great Slash Dash Slash Cyclone Slash Nailsmith Pure Nail", date: "2026-11-05", version: "v0.1 Playtest", url: "nailmaster.html", image: "",
      summary: "Plant your feet and unleash charged Nail Arts, the Great Slash, Dash Slash, and Cyclone Slash, taught by one of three brothers, while a Nailsmith reforges your nail into the Pure Nail." },
    { title: "The City of Tears",    type: "Setting", fandom: "Hollow Knight & Silksong", inspired: "Hollow Knight location Hallownest capital rain Blue Lake Lurien Watcher Dreamer seal Soul Sanctum Soul Master Collector Tower of Love Lemm Marissa Pleasure House", date: "2026-11-05", version: "v0.1 Playtest", url: "city-of-tears.html", image: "",
      summary: "Hallownest's rain-drowned capital: rules for the endless rain, the Dreamer's seal, six places and six NPCs, a d6 event table, and three adventure hooks." },

    { title: "School of the Soul Sanctum", type: "Subclass", class: "Wizard", fandom: "Hollow Knight & Silksong", inspired: "Soul Sanctum Soul Master Soul Tyrant Soul Warrior Soul Eater City of Tears homing orbs teleport", date: "2026-11-09", version: "v0.1 Playtest", url: "school-of-the-soul-sanctum.html", image: "",
      summary: "A scholar who harvests Soul from the dying, hurls it as homing orbs, blinks between spells, binds a Soul Warrior, and risks the same hubris that ruined the Sanctum's master." },

    { title: "Path of the Hive",     type: "Subclass", class: "Barbarian", fandom: "Hollow Knight & Silksong", inspired: "Hive Knight Hiveblood Vespa Hive Queen bees Kingdom's Edge honey stingers", date: "2026-11-12", version: "v0.1 Playtest", url: "path-of-the-hive.html", image: "",
      summary: "A relentless guardian who rages inside a storm of bees, lunges at intruders, mends on the Hive's royal blood, and takes the blows meant for whoever they've sworn to protect." },

    { title: "Dawnblade",            type: "Subclass", class: "Warlock",   fandom: "Destiny", guide: "destiny-overview.html", inspired: "Destiny 2 Warlock Solar Daybreak Well of Radiance Celestial Fire Icarus Dash Incendiary Grenade Pact of the Blade", date: "2026-11-16", version: "v0.1 Playtest", url: "dawnblade.html", image: "",
      summary: "Wings of flame and a sword of the sun. Hang in the air raining fire on the battlefield, or plant a Well of Radiance and keep your whole party standing." },
    { title: "Exotics Drop 02: Dawnblade", type: "Magic Item", kindLabel: "Destiny Exotics", fandom: "Destiny", guide: "destiny-exotics.html", inspired: "Destiny 2 Exotic weapons armor Phoenix Protocol Transversive Steps Dragon's Breath Edge of Concurrence Jotunn Jötunn Sturm Drang Ticcu's Divination One Thousand Voices Solar", date: "2026-11-16", version: "v0.1 Playtest", url: "destiny-exotics-drop-02.html", image: "",
      summary: "Eight items released with the Dawnblade: Phoenix Protocol, Transversive Steps, Dragon's Breath, Edge of Concurrence, Jötunn, Sturm & Drang, Ticcu's Divination, and One Thousand Voices." },
    { title: "Celestial Fire",       type: "Spell", kindLabel: "Evocation cantrip", class: "Warlock", fandom: "Destiny", inspired: "Dawnblade cantrip Solar Fire ranged spell attack three flames Pact of the Blade Destiny 2", date: "2026-11-16", version: "v0.1 Playtest", url: "celestial-fire.html", image: "",
      summary: "The Dawnblade's ranged cantrip. A spiral of three small flames deals Fire damage, and Pact of the Blade warlocks can cast it in place of an attack." },

    // ---- Nightstalker drop (subclass first so it's the featured release; its Exotics drop follows) ----
    { title: "Nightstalker",         type: "Subclass", class: "Ranger",    fandom: "Destiny", guide: "destiny-overview.html", inspired: "Destiny 2 Hunter Void Shadowshot Deadfall Moebius Quiver tether Vanish in Smoke Snare Bomb Suppressor Grenade support", date: "2026-11-19", version: "v0.1 Playtest", url: "nightstalker.html", image: "",
      summary: "The support Hunter of Void: tether enemies together with Shadow Tether and Shadowshot so every hit your party lands spreads across the pack, then vanish in smoke." },
    { title: "Exotics Drop 03: Nightstalker", type: "Magic Item", kindLabel: "Destiny Exotics", fandom: "Destiny", guide: "destiny-exotics.html", inspired: "Destiny 2 Exotic weapons armor Orpheus Rig Mask of Bakris Le Monarque Leviathan's Breath Graviton Lance Collective Obligation Telesto Black Talon Bad Juju Void", date: "2026-11-19", version: "v0.1 Playtest", url: "destiny-exotics-drop-03.html", image: "",
      summary: "Nine items released with the Nightstalker: Orpheus Rig, Mask of Bakris, Le Monarque, Leviathan's Breath, Graviton Lance, Collective Obligation, Telesto, Black Talon, and Bad Juju." },

    // ---- Sunbreaker drop (subclass first so it's the featured release; its Exotics drop and the Iron Lords setting follow) ----
    { title: "Sunbreaker",           type: "Subclass", class: "Cleric",    fandom: "Destiny", guide: "destiny-overview.html", inspired: "Destiny 2 Titan Solar Hammer of Sol Burning Maul Sunspots Sol Invictus Consecration Thermite Grenade Throwing Hammer Khepri's Horn Sunforge Barricade", date: "2026-11-23", version: "v0.1 Playtest", url: "sunbreaker.html", image: "",
      summary: "Forge-priests of the Light. Hammer the battlefield into healing Sunspots, knock foes flat with Consecration, and rain down a Hammer of Sol or swing a Burning Maul." },
    { title: "Exotics Drop 04: Sunbreaker", type: "Magic Item", kindLabel: "Destiny Exotics", fandom: "Destiny", guide: "destiny-exotics.html", inspired: "Destiny Rise of Iron Iron Lord Arms Jolder's Hammer Efrideet's Spear Timur's Lash Saladin's Iron Battle Axe Iron Lords' Memories Young Wolf's Howl Gjallarhorn Wolfpack Rounds", date: "2026-11-23", version: "v0.1 Playtest", url: "destiny-exotics-drop-04.html", image: "",
      summary: "Seven items released with the Sunbreaker: the four Iron Lord Arms, Iron Lords' Memories, The Young Wolf's Howl, and Gjallarhorn." },
    { title: "The Iron Lords",       type: "Setting", fandom: "Destiny", inspired: "Destiny Rise of Iron Dark Age faction Risen knights Radegast Saladin Jolder Perun Efrideet Skorri Timur Silimar Gheleon Felwinter Warlords SIVA Iron Banner Iron Wolves Renown", date: "2026-11-23", version: "v0.1 Playtest", url: "iron-lords.html", image: "",
      summary: "Risen knights of a Dark Age who protect the powerless instead of ruling them: a reskin key for any fantasy world, the Code of Iron, ten Lords, Renown ranks, the Iron Banner, and five adventure hooks." },

    // ---- Sentinel drop (subclass first so it's the featured release; its Exotics drop follows) ----
    { title: "Oath of the Sentinel", type: "Subclass", class: "Paladin",   fandom: "Destiny", guide: "destiny-overview.html", inspired: "Sentinel Destiny 2 Titan Void Sentinel Shield Ward of Dawn Weapons of Light Void Overshield Magnetic Grenade Shield Throw Bastion Unbreakable Last City", date: "2026-11-30", version: "v0.1 Playtest", url: "oath-of-the-sentinel.html", image: "",
      summary: "The shield of the Last City. Overshield your allies, ricochet a thrown shield of Void Light, and raise a Ward of Dawn your enemies can't touch." },
    { title: "Exotics Drop 05: Sentinel", type: "Magic Item", kindLabel: "Destiny Exotics", fandom: "Destiny", guide: "destiny-exotics.html", inspired: "Destiny 2 Exotic weapons armor Helm of Saint-14 Bastion Arbor Warden Edge of Action Vexcalibur Aegis Vex Mythoclast Lantern of Osiris Gate Lord's Eye Vault of Glass Void", date: "2026-11-30", version: "v0.1 Playtest", url: "destiny-exotics-drop-05.html", image: "",
      summary: "Nine items released with the Sentinel: Helm of Saint-14, Bastion, Arbor Warden, Edge of Action, Vexcalibur, The Aegis, Vex Mythoclast, The Lantern of Osiris, and The Gate Lord's Eye." },

    { title: "Storm Mouse Patron",   type: "Subclass", class: "Warlock",   fandom: "Pokémon", inspired: "Pokemon Pichu Pikachu Raichu Alolan pika-clones Morpeko Plusle Minun Pachirisu Dedenne Togedemaru Emolga Mimikyu Pawmot Thunderbolt Volt Tackle Thunderstone electric mouse lightning", date: "2026-11-30", version: "v0.1 Playtest", url: "storm-mouse-patron.html", image: "",
      summary: "A crackling storm spirit rides your shoulder. Evolve from a sparkling that shocks itself to a full storm, then take the stone, surf the current, or stay small forever, while Kindred invocations borrow a trick from every other class." },

    { title: "Adaptive Sorcery",     type: "Subclass", class: "Sorcerer",  fandom: "Pokémon", inspired: "Pokemon Eevee eeveelutions Espeon Umbreon Sylveon Vaporeon Jolteon Flareon Leafeon Glaceon evolution stones", date: "2026-12-07", version: "v0.1 Playtest", url: "adaptive-sorcery.html", image: "",
      summary: "Unstable magic that can become almost anything. A stone, a place, a time of day, or a deep bond tips it, and you evolve into one of eight forms." },

    { title: "Path of the Leviathan", type: "Subclass", class: "Barbarian", fandom: "Pokémon", inspired: "Pokemon Magikarp Gyarados Mega late bloomer sea serpent Splash Thrash Dragon Dance Hyper Beam Intimidate", date: "2026-12-07", version: "v0.1 Playtest", url: "path-of-the-leviathan.html", image: "",
      summary: "A warrior everyone underestimates soaks up every insult and injury, until it all comes out at once as a rampaging sea serpent." },

    { title: "Circle of Thistledown", type: "Subclass", class: "Druid",     fandom: "Pokémon", inspired: "Pokemon Cottonee Whimsicott Black and White Prankster Cotton Spore Cotton Guard Encore Tailwind Sunbloom fairy grass trickster", date: "2026-12-10", version: "v0.1 Playtest", url: "circle-of-thistledown.html", image: "",
      summary: "A mischief-maker carried on the wind who always acts first, smothers enemies in sticky cotton, and slips through keyholes to leave pranks behind." },

    // ---- Bloodhound Knight drop (subclass first so it's the featured release; Ashes of War follows) ----
    { title: "Bloodhound Knight",    type: "Subclass", class: "Ranger",    fandom: "Elden Ring", inspired: "Elden Ring Bloodhound Knight Darriwil claws greatsword Bloodhound's Step blood loss hemorrhage Hunter's Mark teleport", date: "2026-12-14", version: "v0.1 Playtest", url: "bloodhound-knight.html", image: "",
      summary: "A relentless hunter who blinks to their quarry, builds Blood Loss with every hit, and bursts it in a spray of necrotic damage. Fight with a curved greatsword or the new Bloodhound Claws." },
    { title: "Ashes of War",         type: "Optional Rules", fandom: "Elden Ring", inspired: "Elden Ring weapon skills loot unique weapons Strike Buff Guard shield Kick Parry Lion's Claw Sacred Blade Quickstep Wild Strikes Bloody Slash Barricade Shield Lightning Ram Flame of the Redmanes Golden Vow Stormveil Storm Stomp Storm Blade Storm Wall Storm Assault", date: "2026-12-14", version: "v0.1 Playtest", url: "ashes-of-war.html", image: "",
      summary: "Magical techniques bound to a weapon or shield. Martial characters find them as loot and gain a limited supply of special moves, with rules for unique weapons and 16 sample ashes." },

    { title: "Godslayer Domain",     type: "Subclass", class: "Cleric",    fandom: "Elden Ring", inspired: "Elden Ring Godskin Apostle Godskin Noble Gloam-Eyed Queen Black Flame Blade Destined Death twinblade double weapon burn giants dragons Necrotic fire", date: "2026-12-18", version: "v0.1 Playtest", url: "godslayer-domain.html", image: "",
      summary: "A servant of a dead power that once killed gods. Set your prey burning with black flame that grows hotter the larger it is, stretch in ways no body should, and fight with the new Twinblade." },

    { title: "Oath of the Crucible", type: "Subclass", class: "Paladin",   fandom: "Elden Ring", inspired: "Elden Ring Crucible Knight Ordovis Siluria shield greatsword counter tail horns wings breath Aspects of the Crucible primordial Erdtree", date: "2026-12-21", version: "v0.1 Playtest", url: "oath-of-the-crucible.html", image: "",
      summary: "A shield-and-counter knight of the primeval Crucible. Punish every miss, then manifest a sweeping tail, horns, wings, and finally a breath of radiant fire." },

    // ---- Confessor drop (subclass first so it's the featured release; its spell follows) ----
    { title: "Confessor",            type: "Subclass", class: "Rogue",     fandom: "Elden Ring", inspired: "Elden Ring Confessor starting class church spy assassin interrogator inquisitor Assassin's Approach Cleric spells divine Arcane Trickster lie detection Speak with Dead", date: "2026-12-24", version: "v0.1 Playtest", url: "confessor.html", image: "",
      summary: "The church's hidden hand: a Rogue with Cleric spells who moves unheard, hears every lie, and questions the dead, then names your sins and passes judgment with a blade." },
    { title: "Assassin's Approach",  type: "Spell", kindLabel: "Level 1 illusion", class: "Rogue", fandom: "Elden Ring", inspired: "Elden Ring Confessor incantation silence stealth fall damage falling Bonus Action Concentration", date: "2026-12-24", version: "v0.1 Playtest", url: "assassins-approach.html", image: "",
      summary: "The Confessor's holy silence. For up to 10 minutes you move without a sound, take no damage from falling, and have Advantage on Stealth checks." },

    {
      title: "Destiny Overview & Chassis",
      kindLabel: "Shared subclass rules",
      reference: true, // a rules page, not a release: kept out of the home page's "Latest" section
      type: "Subclass",
      fandom: "Destiny",
      inspired: "Destiny 2 Guardians Light grenade super Rift Barricade Dodge Void Arc Solar Stasis Strand",
      date: "2026-10-22",
      version: "v0.1 Playtest",
      url: "destiny-overview.html",
      image: "",
      summary: "The rules every Destiny subclass shares: grenades, charged melee, Rift, Barricade and Dodge, Supers, and the element keywords from Volatile to Woven Mail."
    },

    {
      title: "Destiny Exotics Overview",
      kindLabel: "Shared item rules",
      reference: true, // a rules page, not a release: kept out of the home page's "Latest" section
      type: "Magic Item",
      fandom: "Destiny",
      inspired: "Destiny 2 Exotic weapons armor rarity Heavy Draw Ahamkara Whispers Boon Debts",
      date: "2026-10-29",
      version: "v0.1 Playtest",
      url: "destiny-exotics.html",
      image: "",
      summary: "The rules every Destiny Exotic shares: rarity tiers, the optional one-Exotic rule, the Heavy Draw weapon property, and the Ahamkara's Whispers, Boons, and Debts."
    },

    {
      title: "Playing a Dishonored-Style Game",
      type: "Optional Rules",
      fandom: "Dishonored",
      reference: true, // a GM guide, not a release: kept out of the home page's "Latest" section
      inspired: "GM guide stealth infiltration map guards patrols mission turns timeline takedown assassination alarm",
      date: "2026-10-22",
      version: "v0.1 Playtest",
      url: "dishonored-style-game.html",
      image: "",
      summary: "GM guidance for planning-heavy stealth: a map with hidden routes, guards tracked by facing, mission turns with a ticking timeline, and frantic alarms when things go wrong."
    },

    // ---- Coming soon: Hollow Knight & Silksong ----
    // "inspired" isn't shown on cards, but search matches it (e.g. "hornet" finds Silk Hunter).
    { soon: true, type: "Subclass", fandom: "Hollow Knight & Silksong", class: "Ranger",    inspired: "Garmond Zaza Silksong",           title: "Wandering Rider",                 summary: "A clever bug-steed, trampling charges, and a booming battle cry." },
    { soon: true, type: "Subclass", fandom: "Hollow Knight & Silksong", class: "Fighter",   inspired: "Mantis Lords",                    title: "Mantis Lord",                     summary: "Strike from the walls, fight as one with allies, and call the sisters back." },
    { soon: true, type: "Subclass", fandom: "Hollow Knight & Silksong", class: "Paladin",   inspired: "Pinstress Silksong",              title: "Oath of the Last Pin",            summary: "The last of a fallen order: thrown pins that carry your smites." },
    { soon: true, type: "Subclass", fandom: "Hollow Knight & Silksong", class: "Paladin",   inspired: "Pale King Five Great Knights",    title: "Oath of the Pale Throne",         summary: "The vows of five Great Knights, and a king's terrible creed." },
    { soon: true, type: "Subclass", fandom: "Hollow Knight & Silksong", class: "Cleric",    inspired: "Shrine Guardian Seth Silksong",   title: "Shrine Guardian Domain",          summary: "A cymbal shield, a fair warning, and a second phase when bloodied." },
    { soon: true, type: "Subclass", fandom: "Hollow Knight & Silksong", class: "Rogue",     inspired: "Shakra Silksong",                 title: "Wayfinder",                       summary: "Returning throwing rings, blink steps, and a cartographer's eye." },
    { soon: true, type: "Subclass", fandom: "Hollow Knight & Silksong", class: "Warlock",   inspired: "Radiance Infection",              title: "The Radiance",                    summary: "Spread an orange Infection, dream of what's coming, and grow moth wings." },
    { soon: true, type: "Subclass", fandom: "Hollow Knight & Silksong", class: "Druid",     inspired: "Unn Greenpath",                   title: "Circle of Unn",                   summary: "A healing moss-slug form, mosskin ambushes, and a goddess's dream." },
    { soon: true, type: "Subclass", fandom: "Hollow Knight & Silksong", class: "Sorcerer",  inspired: "Void Abyss Shade",                title: "Void Sorcery",                    summary: "Tendrils of the Abyss, a shade that cheats death, and a Lord of Shades." },
    { soon: true, type: "Subclass", fandom: "Hollow Knight & Silksong", class: "Artificer", inspired: "Architects Cogwork Silksong",     title: "Cogwork Architect",               summary: "Swarms of cogflies, a Cogwork Sentinel, and the Architect's Melody." },

    // ---- Coming soon: Final Fantasy (playtest drafts) ----
    { soon: true, type: "Subclass", fandom: "Final Fantasy",class: "Barbarian", inspired: "Final Fantasy Tactics A2 FFTA2",        title: "Defender",     summary: "A heavy-armored Rage, an unbreakable Bulwark, and a last-stand Meltdown." },
    { soon: true, type: "Subclass", fandom: "Final Fantasy",class: "Bard",      inspired: "Final Fantasy Tactics A2 FFTA2",        title: "Green Mage",   summary: "A support caster who Amplifies allies, shares wards, and holds two concentration spells at once." },
    { soon: true, type: "Subclass", fandom: "Final Fantasy",class: "Cleric",    inspired: "Final Fantasy",                         title: "Time Mage",    summary: "Bend time itself: Gravity, Quick, and a Time Stop capstone." },
    { soon: true, type: "Subclass", fandom: "Final Fantasy",class: "Druid",     inspired: "Final Fantasy Tactics Advance FFTA",    title: "Elementalist", summary: "Shift between the elements and rise to Elemental Dominion." },
    { soon: true, type: "Subclass", fandom: "Final Fantasy",class: "Fighter",   inspired: "Final Fantasy Tactics A2 FFTA2",        title: "Templar",      summary: "A holy warrior with Rasp, Astra, and Battle Haste." },
    { soon: true, type: "Subclass", fandom: "Final Fantasy",class: "Fighter",   inspired: "Final Fantasy Tactics Advance FFTA",    title: "Fencer",       summary: "A duelist who builds Tempo, strikes with Swallowtail, and finishes with Checkmate." },
    { soon: true, type: "Subclass", fandom: "Final Fantasy",class: "Monk",      inspired: "Final Fantasy Tactics A2 FFTA2 samurai", title: "Parivir",      summary: "A sword-dancer of Wind Slash and Elemental Edge who can Unburden their Soul." },
    { soon: true, type: "Subclass", fandom: "Final Fantasy",class: "Ranger",    inspired: "Final Fantasy Tactics FFT",              title: "Geomancer",    summary: "Terrain-based Geomancy that turns the ground into a weapon, and a Lava Walker's stride." },
    { soon: true, type: "Subclass", fandom: "Final Fantasy",class: "Rogue",     inspired: "Final Fantasy Tactics A2 FFTA2",        title: "Sniper",       summary: "Doubleshot, Vanish, and a Death Sickle that strikes from afar." },
    { soon: true, type: "Subclass", fandom: "Final Fantasy",class: "Warlock",   inspired: "Final Fantasy FFIV FFXIV FFT Cecil",    title: "Dark Knight",  summary: "Fell Sword, The Blackest Night, and the Living Dead." },
    { soon: true, type: "Subclass", fandom: "Final Fantasy",class: "Wizard",    inspired: "Final Fantasy FFT FFXIV",               title: "Black Mage",   summary: "Charge Spell, Elemental Rhythm, and the ultimate spell: Ultima." },
    { soon: true, type: "Optional Rules", fandom: "Final Fantasy",inspired: "Final Fantasy Tactics Advance Judges", title: "Clans",    summary: "Rules for clans, rivals, and Judge-refereed engagements." },

    // ---- Coming soon: Destiny (playtest drafts) ----
    // guide = the shared rules page, linked from each card and (later) each subclass page.
    { soon: true, type: "Subclass", fandom: "Destiny", class: "Sorcerer",  guide: "destiny-overview.html", inspired: "Destiny 2 Warlock Arc",    title: "Stormcaller",  summary: "A Destiny Warlock of Arc, built on the Sorcerer. Lightning grenades, a Rift, and an Arc Super." },
    { soon: true, type: "Subclass", fandom: "Destiny", class: "Druid",     guide: "destiny-overview.html", inspired: "Destiny 2 Warlock Stasis", title: "Shadebinder",  summary: "A Destiny Warlock of Stasis, built on the Druid. Cold grenades, a Rift, and a Stasis Super." },
    { soon: true, type: "Subclass", fandom: "Destiny", class: "Bard",      guide: "destiny-overview.html", inspired: "Destiny 2 Warlock Strand", title: "Broodweaver",  summary: "A Destiny Warlock of Strand, built on the Bard. Psychic grenades, a Rift, and a Strand Super." },
    { soon: true, type: "Subclass", fandom: "Destiny", class: "Artificer", guide: "destiny-overview.html", inspired: "Destiny 2 Titan Stasis",   title: "Behemoth",     summary: "A Titan of Stasis, built on the Artificer. Cold grenades, Stasis Crystals, a Barricade, and a Stasis Super." },
    { soon: true, type: "Subclass", fandom: "Destiny", class: "Fighter",   guide: "destiny-overview.html", inspired: "Destiny 2 Titan Strand",   title: "Berserker",    summary: "A Titan of Strand, built on the Fighter. Psychic grenades, a Barricade, and a Strand Super." },
    { soon: true, type: "Subclass", fandom: "Destiny", class: "Monk",      guide: "destiny-overview.html", inspired: "Destiny 2 Hunter Arc",     title: "Arcstrider",   summary: "A Hunter of Arc, built on the Monk. Lightning grenades, Dodge, and an Arc Super." },
    { soon: true, type: "Subclass", fandom: "Destiny", class: "Rogue",     guide: "destiny-overview.html", inspired: "Destiny 2 Hunter Stasis",  title: "Revenant",     summary: "A Hunter of Stasis, built on the Rogue. Cold grenades, Dodge, and a Stasis Super." },
    // ---- Coming soon: Dishonored ----
    { soon: true, type: "Subclass", fandom: "Dishonored", class: "Paladin",   inspired: "Overseer",                title: "Oath of the Broken Mask", summary: "A disgraced Overseer: an anti-magic zealot with a war hound." },
    { soon: true, type: "Subclass", fandom: "Dishonored", class: "Artificer", title: "Natural Philosopher",   summary: "An inventor who equips the party: elixirs, arc mines, Walls of Light, and a clockwork soldier." },
    { soon: true, type: "Subclass", fandom: "Dishonored", class: "Ranger",    inspired: "Daud",                    title: "Whaler",                summary: "A masked pack assassin with borrowed Void power: Transversal, Chokedust, and contracts." },
    { soon: true, type: "Subclass", fandom: "Dishonored", class: "Paladin",   inspired: "Brigmore witches Delilah", title: "Oath of the Coven",    summary: "A Brigmore witch: gravehounds, briars, bonecarving, and the Painted Shadow." },
    { soon: true, type: "Optional Rules", fandom: "Dishonored", inspired: "high chaos low chaos stealth ghost run",          title: "Chaos Tracker",          summary: "A two-layer meter of how bloody the party's methods are, per mission and across the campaign, and how the world reacts." },
    { soon: true, type: "Optional Rules", fandom: "Dishonored", inspired: "runes bone charms bonecarving shrines Outsider loot Void", title: "Runes & Bone Charms", summary: "Carved whalebone humming with the Void: runes that grant boons, bone charms with strange traits, bonecarving, and sample Outsider shrines." },
    { soon: true, type: "Adventure",      fandom: "Dishonored", inspired: "sample mission stealth heist assassination Pendrake Manor masked gala", title: "The Quiet Gala", summary: "A masked gala at a cliffside manor and a baron who deserves what's coming. Two hours, a hundred witnesses, and no one who knows your face." },

    // ---- Coming soon: Book & Anime ----
    { soon: true, type: "Subclass", fandom: "Book & Anime", class: "Artificer", inspired: "The Emperor's Soul Brandon Sanderson Cosmere novel", title: "Soulstamp Forger", summary: "Soulstamps rewrite an object's past, limited only by plausibility, and Essence Marks shift your role each day." },
    { soon: true, type: "Subclass", fandom: "Book & Anime", class: "Fighter",   inspired: "Goblin Slayer anime manga light novel",               title: "Sworn Slayer",     summary: "Choose a Sworn Foe, spend Preparation Points in flashback for the perfect tool, and unleash a battlefield-scale plan." },

    // ---- Coming soon: Pokémon (one evolution line per subclass; titles are the publishable names) ----
    { soon: true, type: "Subclass", fandom: "Pokémon", class: "Artificer", inspired: "Pokemon Tinkatink Tinkatuff Tinkaton Scarlet Violet hammer scrap", title: "Scrapsmith",            summary: "A tiny smith who scavenges scrap from every fight and bolts it onto an ever-growing war hammer, until the hammer is many times their own size." },
    { soon: true, type: "Subclass", fandom: "Pokémon", class: "Fighter",   inspired: "Pokemon Scyther Scizor Kleavor dual wield",                       title: "Mantid Blade",          summary: "A blindingly fast dual wielder whose strikes build on each other, evolving into an armored steel duelist or a towering stone-axe brute." },

    // ---- Coming soon: Spell-cialists (each subclass is built around one spell) ----
    { soon: true, type: "Subclass", fandom: "Spell-cialists", class: "Rogue",    inspired: "Mirror Image spell duplicates illusion reflections", title: "Mirrorblade",      summary: "A rogue who fights inside a crowd of their own reflections. Enemies swing at the wrong one, and at the height of the art, the reflections act on their own." },
    { soon: true, type: "Subclass", fandom: "Spell-cialists", class: "Fighter",  inspired: "Haste spell speed lethargy tempo",                    title: "Quicksilver",      summary: "A warrior who runs on Haste. At first it's a rush they can barely control and a crash that leaves them reeling; in time, they never crash at all." },
    { soon: true, type: "Subclass", fandom: "Spell-cialists", class: "Sorcerer", inspired: "Mage Armor spell force armor tank spectral knight",   title: "Aegis Sorcery",    summary: "Magic that hardens into armor and weapons of pure force. Hold the front line in spectral plate, then ride into battle as a full spectral knight." },
    { soon: true, type: "Subclass", fandom: "Spell-cialists", class: "Cleric",   inspired: "Spiritual Weapon spell divine weapon arsenal",        title: "Armory Domain",    summary: "A god who answers prayer with steel. Your spectral weapon fights beside you, changes shape, guards allies, and grows into a floating divine arsenal." },

    // ---- Coming soon: Standalones ----
    { soon: true, type: "Subclass", fandom: "Standalones", class: "Artificer", inspired: "Tron",             title: "Gridrunner",        summary: "A disc-throwing engineer who fights with a bonded Identity Disc and conjures hard-light constructs, from racing cycles to towering walls." },
    { soon: true, type: "Subclass", fandom: "Standalones", class: "Rogue",     inspired: "Portal Portal 2",  title: "Test Subject",      summary: "A rogue who wins by being clever: linked portals for impossible angles, gels that change the ground, and enemies' momentum turned against them." },
    { soon: true, type: "Subclass", fandom: "Standalones", class: "Sorcerer",  inspired: "Wizard of Legend", title: "Legendary Sorcery", summary: "A highly mobile caster who blinks around the battlefield, fires spells in rapid succession, and survives by never being where the hit lands." },
    { soon: true, type: "Subclass", fandom: "Standalones", class: "Warlock", inspired: "Shadow of Mordor Shadow of War Middle-earth Talion Celebrimbor wraith patron brand orcs", title: "The Wraith Within", summary: "A patron that shares your body: the spirit of a long-dead lord bound to you at the moment you should have died. Shadow Strike and Brand build Wrath, and the capstone unleashes it all at once." },
    { soon: true, type: "Optional Rules", fandom: "Standalones", inspired: "The Last Spell roguelike Draw Steel", title: "Siege Mode", summary: "A roguelike siege for D&D 2024 and Draw Steel: defend a ruined town for five nights, rebuilding by day and holding off escalating hordes by night." }
  ]
};
