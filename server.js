const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Item ID Mapping - 2026 meta
const items = {
    // === AXES ===
    Battleaxe: "T8_MAIN_AXE",
    "Bear Paws": "T8_2H_DUALAXE_KEEPER",
    Carrioncaller: "T8_2H_SCYTHE_HELL",
    Halberd: "T8_2H_HALBERD",
    Realmbreaker: "T8_2H_AXE_AVALON",

    // === DAGGERS ===
    Bloodletter: "T8_MAIN_DAGGER",
    "Dagger Pair": "T8_2H_DAGGERPAIR",
    Claws: "T8_2H_CLAWPAIR",
    "Black Hands": "T8_2H_IRONGAUNTLETS_HELL",
    Deathgivers: "T8_2H_DUALSCIMITAR_UNDEAD",
    "Bridled Fury": "T8_MAIN_RAPIER_MORGANA",

    // === SWORDS ===
    Broadsword: "T8_MAIN_SWORD",
    Claymore: "T8_2H_CLAYMORE",
    "Dual Swords": "T8_2H_DUALSWORD",
    "Clarent Blade": "T8_MAIN_SCIMITAR_MORGANA",
    "Carving Sword": "T8_2H_CLEAVER_HELL",
    "Galatine Pair": "T8_2H_DUALSCIMITAR_CRYSTAL",
    Kingmaker: "T8_2H_THUNDERSTAFF_LOST",

    // === MACES ===
    Mace: "T8_MAIN_MACE",
    "Heavy Mace": "T8_2H_MACE",
    "Morning Star": "T8_2H_FLAIL",
    "Bedrock Mace": "T8_MAIN_ROCKMACE_KEEPER",
    "Incubus Mace": "T8_MACE_HELL",
    "Camlann Mace": "T8_2H_MACE_MORGANA",

    // === HAMMERS ===
    Hammer: "T8_MAIN_HAMMER",
    Polehammer: "T8_2H_POLEHAMMER",
    "Great Hammer": "T8_2H_HAMMER",
    Tombhammer: "T8_2H_HAMMER_UNDEAD",
    "Forge Hammers": "T8_2H_DUALHAMMER_HELL",
    Grovekeeper: "T8_2H_HAMMER_AVALON",

    // === SPEARS ===
    "1h Spear": "T8_MAIN_SPEAR",
    Pike: "T8_2H_SPEAR",
    Glaive: "T8_2H_GLAIVE",
    "Heron Spear": "T8_2H_HARPOON_HELL",
    Spirithunter: "T8_2H_HOLYDEATH_UNDEAD",
    "Trinity Spear": "T8_2H_TRIDENT_UNDEAD",
    Daybreaker: "T8_MAIN_SPEAR_LIFEANDDEATH",

    // === BOWS ===
    Bow: "T8_2H_BOW",
    Warbow: "T8_2H_WARBOW",
    Longbow: "T8_2H_LONGBOW",
    "Whispering Bow": "T8_2H_BOW_HELL",
    "Wailing Bow": "T8_2H_BOW_KEEPER",
    "Badon Bow": "T8_2H_BOW_AVALON",
    "Bow of Badon": "T8_2H_BOW_AVALON",
    Swiftclaw: "T8_2H_BEARPAWS",

    // === CROSSBOWS ===
    Crossbow: "T8_2H_CROSSBOW",
    "Heavy Crossbow": "T8_2H_CROSSBOWLARGE",
    "Light Crossbow": "T8_MAIN_CROSSBOW",
    "Weeping Repeater": "T8_2H_REPEATINGCROSSBOW_UNDEAD",
    Boltcasters: "T8_2H_DUALCROSSBOW_HELL",
    Siegebow: "T8_2H_CROSSBOWLARGE_MORGANA",
    "Energy Shaper": "T8_2H_CROSSBOW_CANNON_AVALON",

    // === CURSED STAFFS ===
    "Cursed Staff": "T8_MAIN_CURSEDSTAFF",
    "Great Cursed Staff": "T8_2H_CURSEDSTAFF",
    "Demonic Staff": "T8_2H_DEMONICSTAFF",
    "Lifecurse Staff": "T8_MAIN_CURSEDSTAFF_UNDEAD",
    "Cursed Skull": "T8_2H_SKULLORB_HELL",
    "Damnation Staff": "T8_2H_CURSEDSTAFF_MORGANA",

    // === FIRE STAFFS ===
    "Fire Staff": "T8_MAIN_FIRESTAFF",
    "Great Fire Staff": "T8_2H_FIRESTAFF",
    "Infernal Staff": "T8_2H_INFERNOSTAFF",
    "Brimstone Staff": "T8_2H_FIRESTAFF_HELL",
    "Blazing Staff": "T8_2H_INFERNOSTAFF_MORGANA",
    Dawnsong: "T8_MAIN_FIRESTAFF_KEEPER",

    // === FROST STAFFS ===
    "Frost Staff": "T8_MAIN_FROSTSTAFF",
    "Great Frost Staff": "T8_2H_FROSTSTAFF",
    "Glacial Staff": "T8_2H_GLACIALSTAFF",
    "Hoarfrost Staff": "T8_MAIN_FROSTSTAFF_KEEPER",
    "Icicle Staff": "T8_2H_ICECRYSTAL_UNDEAD",
    "Permafrost Prism": "T8_2H_FROSTSTAFF_CRYSTAL",
    Chillhowl: "T8_MAIN_ICEGAUNTLETS_HELL",

    // === ARCANE STAFFS ===
    "Arcane Staff": "T8_MAIN_ARCANESTAFF",
    "Great Arcane Staff": "T8_2H_ARCANESTAFF",
    "Enigmatic Staff": "T8_2H_ENIGMATICORB",
    "Witchwork Staff": "T8_MAIN_ARCANESTAFF_UNDEAD",
    "Occult Staff": "T8_2H_ARCANESTAFF_HELL",
    "Malevolent Locus": "T8_2H_ARCANESTAFF_MORGANA",
    Evensong: "T8_2H_ARCANESTAFF_AVALON",

    // === HOLY STAFFS ===
    "Holy Staff": "T8_MAIN_HOLYSTAFF",
    "Great Holy Staff": "T8_2H_HOLYSTAFF",
    "Divine Staff": "T8_2H_DIVINESTAFF",
    "Lifetouch Staff": "T8_MAIN_HOLYSTAFF_MORGANA",
    "Fallen Staff": "T8_2H_HOLYSTAFF_HELL",
    "Redemption Staff": "T8_2H_HOLYSTAFF_UNDEAD",

    // === NATURE STAFFS ===
    "Nature Staff": "T8_MAIN_NATURESTAFF",
    "Great Nature Staff": "T8_2H_NATURESTAFF",
    "Wild Staff": "T8_2H_WILDSTAFF",
    "Druidic Staff": "T8_MAIN_NATURESTAFF_KEEPER",
    "Blight Staff": "T8_2H_NATURESTAFF_HELL",
    "Rampant Staff": "T8_2H_NATURESTAFF_KEEPER",
    "Ironroot Staff": "T8_MAIN_NATURESTAFF_AVALON",

    // === SHAPESHIFTERS ===
    "Bloodmoon Staff": "T8_2H_SHAPESHIFTER_MORGANA",
    "Trinity of Death": "T8_2H_SHAPESHIFTER_HELL",
    Ravenstrike: "T8_2H_SHAPESHIFTER_KEEPER",
    "Hellspawn Staff": "T8_2H_SHAPESHIFTER_STANDARD",

    // === WAR GLOVES ===
    "Battle Bracers": "T8_MAIN_GLOVES",
    "Spiked Gauntlets": "T8_2H_GLOVES",
    "Fists of Avalon": "T8_2H_GLOVES_AVALON",
    "Ursine Maulers": "T8_2H_GLOVES_MORGANA",
    "Hellfire Hands": "T8_2H_GLOVES_HELL",

    // === QUARTERSTAFFS ===
    Quarterstaff: "T8_2H_QUARTERSTAFF",
    "Iron-Clad Staff": "T8_2H_IRONCLADEDSTAFF",
    "Double Bladed Staff": "T8_2H_DOUBLEBLADEDSTAFF",
    "Black Monk Stave": "T8_2H_COMBATSTAFF_MORGANA",
    Soulscythe: "T8_2H_COMBATSTAFF_HELL",
    "Staff of Balance": "T8_2H_COMBATSTAFF_KEEPER",
    Grailseeker: "T8_2H_COMBATSTAFF_AVALON",

    // === OFFHANDS ===
    Torch: "T8_OFF_TORCH",
    Muisak: "T8_OFF_DEMONSKULL_HELL",
    Mistcaller: "T8_OFF_HORN_KEEPER",
    Facebreaker: "T8_OFF_SHIELD_HELL",
    Cryptcandle: "T8_OFF_LAMP_UNDEAD",
    Shield: "T8_OFF_SHIELD",
    Sarcophagus: "T8_OFF_TOWERSHIELD_UNDEAD",
    Candle: "T8_OFF_ORB_MORGANA",
    "Tome of Spells": "T8_OFF_BOOK",
    "Eye of Secrets": "T8_OFF_BOOK_ENCHANTED",

    // === HELMETS ===
    "Hunter Hood": "T8_HEAD_LEATHER_SET2",
    "Fiend Cowl": "T8_HEAD_CLOTH_HELL",
    "Guardian Helmet": "T8_HEAD_PLATE_SET3",
    "Scholar Cowl": "T8_HEAD_CLOTH_SET1",
    "Specter Hood": "T8_HEAD_LEATHER_UNDEAD",
    "Mercenary Hood": "T8_HEAD_LEATHER_SET1",
    "Soldier Helmet": "T8_HEAD_PLATE_SET1",
    "Assassin Hood": "T8_HEAD_LEATHER_SET3",
    "Mage Cowl": "T8_HEAD_CLOTH_SET2",
    "Druid Cowl": "T8_HEAD_CLOTH_KEEPER",
    "Royal Hood": "T8_HEAD_LEATHER_ROYAL",
    "Knight Helmet": "T8_HEAD_PLATE_SET2",
    "Helmet of Valor": "T8_HEAD_PLATE_UNDEAD",
    "Cultist Cowl": "T8_HEAD_CLOTH_MORGANA",

    // === ARMORS ===
    "Mercenary Jacket": "T8_ARMOR_LEATHER_SET1",
    "Cleric Robe": "T8_ARMOR_CLOTH_SET2",
    "Hellion Jacket": "T8_ARMOR_LEATHER_HELL",
    "Soldier Armor": "T8_ARMOR_PLATE_SET1",
    "Assassin Jacket": "T8_ARMOR_LEATHER_SET3",
    "Guardian Armor": "T8_ARMOR_PLATE_SET3",
    "Mage Robe": "T8_ARMOR_CLOTH_SET2",
    "Druid Robe": "T8_ARMOR_CLOTH_KEEPER",
    "Royal Robe": "T8_ARMOR_CLOTH_ROYAL",
    "Knight Armor": "T8_ARMOR_PLATE_SET2",
    "Cultist Robe": "T8_ARMOR_CLOTH_MORGANA",
    "Judicator Armor": "T8_ARMOR_PLATE_HELL",
    "Feyscale Robe": "T8_ARMOR_CLOTH_FEY",

    // === SHOES ===
    "Soldier Boots": "T8_SHOES_PLATE_SET1",
    "Scholar Sandals": "T8_SHOES_CLOTH_SET1",
    "Royal Sandals": "T8_SHOES_CLOTH_ROYAL",
    "Hunter Shoes": "T8_SHOES_LEATHER_SET2",
    "Guardian Boots": "T8_SHOES_PLATE_SET3",
    "Assassin Shoes": "T8_SHOES_LEATHER_SET3",
    "Mage Sandals": "T8_SHOES_CLOTH_SET2",
    "Druid Sandals": "T8_SHOES_CLOTH_KEEPER",
    "Knight Boots": "T8_SHOES_PLATE_SET2",
    "Cultist Sandals": "T8_SHOES_CLOTH_MORGANA",
    "Mistwalker Shoes": "T8_SHOES_LEATHER_MIST",
    "Sandals of Purity": "T8_SHOES_CLOTH_AVALON",
    "Boots of Valor": "T8_SHOES_PLATE_UNDEAD",
    "Deep Leap Shoes": "T8_SHOES_LEAPON_SET3",
    "Helldem Boots": "T8_SHOES_PLATE_HELL",

    // === CAPES ===
    "Thetford Cape": "T8_CAPEITEM_FW_THETFORD",
    "Martlock Cape": "T8_CAPEITEM_FW_MARTLOCK",
    "Undead Cape": "T8_CAPEITEM_UNDEAD",
    "Avalonian Cape": "T8_CAPEITEM_AVALON",
    "Caerleon Cape": "T8_CAPEITEM_FW_CAERLEON",
    "Bridgewatch Cape": "T8_CAPEITEM_FW_BRIDGEWATCH",
    "Fort Sterling Cape": "T8_CAPEITEM_FW_FORTSTERLING",
    "Lymhurst Cape": "T8_CAPEITEM_FW_LYMHURST",
    "Demon Cape": "T8_CAPEITEM_DEMON",
    "Heretic Cape": "T8_CAPEITEM_HERETIC",
    "Keeper Cape": "T8_CAPEITEM_KEEPER",
    "Morgana Cape": "T8_CAPEITEM_MORGANA",
    "Specter Cape": "T8_CAPEITEM_SPECTER",
    "Adventurer Cape": "T8_CAPE",
};

const classIcons = {
    warrior: "⚔️",
    hunter: "🏹",
    mage: "🔮",
    healer: "✨",
};

const classNames = {
    warrior: "Warrior",
    hunter: "Hunter",
    mage: "Mage",
    healer: "Healer",
};

// Comprehensive Build Data - 2026 Meta
const builds = [
    // ==========================================
    // SOLO PVP / OPEN WORLD
    // ==========================================
    {
        name: "Battleaxe Brawler",
        class: "warrior",
        type: "Solo PvP / PvE",
        main: "Battleaxe",
        off: "Muisak",
        head: "Hunter Hood",
        armor: "Mercenary Jacket",
        shoe: "Soldier Boots",
        cape: "Undead Cape",
        pros: "High sustain healing, excellent for 1v1s, budget friendly",
        cons: "Kiteable by ranged, struggles against hard purge",
    },
    {
        name: "Bear Paws Berserker",
        class: "warrior",
        type: "Solo PvP / Ganking",
        main: "Bear Paws",
        off: null,
        head: "Fiend Cowl",
        armor: "Hellion Jacket",
        shoe: "Hunter Shoes",
        cape: "Caerleon Cape",
        pros: "Insane mobility, high burst damage, great chase potential",
        cons: "Expensive artifact weapon, no defensive abilities",
    },
    {
        name: "1h Cursed Rot",
        class: "mage",
        type: "Solo PvP / Corrupted",
        main: "Cursed Staff",
        off: "Mistcaller",
        head: "Hunter Hood",
        armor: "Cleric Robe",
        shoe: "Soldier Boots",
        cape: "Martlock Cape",
        pros: "Insane 1v1 damage, beats higher IP opponents easily",
        cons: "Zero mobility, extremely vulnerable to purge",
    },
    {
        name: "Damnation One-Shot",
        class: "mage",
        type: "Solo PvP / Group PvP",
        main: "Damnation Staff",
        off: null,
        head: "Specter Hood",
        armor: "Cultist Robe",
        shoe: "Mage Sandals",
        cape: "Thetford Cape",
        pros: "Massive AoE one-shot potential, great for small scale",
        cons: "Long cooldowns, requires setup, interrupted easily",
    },
    {
        name: "1h Spear Kiting",
        class: "hunter",
        type: "Solo PvE / Solo PvP",
        main: "1h Spear",
        off: "Torch",
        head: "Mercenary Hood",
        armor: "Assassin Jacket",
        shoe: "Soldier Boots",
        cape: "Thetford Cape",
        pros: "High mobility, versatile, fast dungeon clear",
        cons: "Squishy if caught, skillshot reliant",
    },
    {
        name: "Daybreaker Mists",
        class: "hunter",
        type: "Solo PvP / Mists",
        main: "Daybreaker",
        off: null,
        head: "Assassin Hood",
        armor: "Mercenary Jacket",
        shoe: "Mistwalker Shoes",
        cape: "Undead Cape",
        pros: "High mobility, good burst, strong in Mists",
        cons: "Slow E animation, needs good positioning",
    },
    {
        name: "Bloodletter Gank",
        class: "warrior",
        type: "Ganking / Open World",
        main: "Bloodletter",
        off: "Mistcaller",
        head: "Specter Hood",
        armor: "Assassin Jacket",
        shoe: "Hunter Shoes",
        cape: "Undead Cape",
        pros: "Best execute in game, high mobility, perfect for ganking",
        cons: "Requires timing, not great for extended fights",
    },
    {
        name: "Claws PvP",
        class: "warrior",
        type: "Solo PvP / Ganking",
        main: "Claws",
        off: null,
        head: "Fiend Cowl",
        armor: "Stalker Jacket",
        shoe: "Assassin Shoes",
        cape: "Caerleon Cape",
        pros: "Point-and-click stun, high single target damage",
        cons: "Weak to purge, struggles in larger fights",
    },
    {
        name: "Deathgivers Burst",
        class: "warrior",
        type: "Solo PvP / Corrupted",
        main: "Deathgivers",
        off: null,
        head: "Mage Cowl",
        armor: "Stalker Jacket",
        shoe: "Assassin Shoes",
        cape: "Lymhurst Cape",
        pros: "Incredible burst damage, fast clear speed",
        cons: "Very squishy, needs full combo to kill",
    },
    {
        name: "Dual Swords Duelist",
        class: "warrior",
        type: "Solo PvP / Corrupted",
        main: "Dual Swords",
        off: null,
        head: "Mage Cowl",
        armor: "Mage Robe",
        shoe: "Cultist Sandals",
        cape: "Thetford Cape",
        pros: "Strong bleeds, good mobility, budget friendly",
        cons: "Needs stacks, countered by purge",
    },
    {
        name: "Carving Sword Brawl",
        class: "warrior",
        type: "Group PvP / Solo PvP",
        main: "Carving Sword",
        off: null,
        head: "Fiend Cowl",
        armor: "Hellion Jacket",
        shoe: "Royal Sandals",
        cape: "Avalonian Cape",
        pros: "Pierces defense, high mobility, great utility",
        cons: "Expensive artifact, requires practice",
    },
    {
        name: "Clarent Blade PvE",
        class: "warrior",
        type: "PvE / Solo PvE",
        main: "Clarent Blade",
        off: "Mistcaller",
        head: "Hunter Hood",
        armor: "Mercenary Jacket",
        shoe: "Soldier Boots",
        cape: "Thetford Cape",
        pros: "Great AoE clear, good sustain, affordable",
        cons: "Melee range, can be kited",
    },
    {
        name: "Morning Star Tank",
        class: "warrior",
        type: "Group PvP / ZvZ",
        main: "Morning Star",
        off: "Sarcophagus",
        head: "Guardian Helmet",
        armor: "Knight Armor",
        shoe: "Knight Boots",
        cape: "Fort Sterling Cape",
        pros: "Best engage tool, heavy CC, very tanky",
        cons: "Low damage, team dependent",
    },
    {
        name: "Heavy Mace Bruiser",
        class: "warrior",
        type: "Group PvP / ZvZ",
        main: "Heavy Mace",
        off: null,
        head: "Helmet of Valor",
        armor: "Judicator Armor",
        shoe: "Boots of Valor",
        cape: "Fort Sterling Cape",
        pros: "Heavy CC, silence, purge, tanky",
        cons: "Low damage output, needs team follow-up",
    },
    {
        name: "Incubus Mace Tank",
        class: "warrior",
        type: "PvE / Group PvP",
        main: "Incubus Mace",
        off: "Sarcophagus",
        head: "Guardian Helmet",
        armor: "Guardian Armor",
        shoe: "Guardian Boots",
        cape: "Fort Sterling Cape",
        pros: "Excellent group tank, clumping ability, defensive",
        cons: "Low damage, purely support role",
    },
    {
        name: "Forge Hammers",
        class: "warrior",
        type: "Group PvP / ZvZ",
        main: "Forge Hammers",
        off: null,
        head: "Guardian Helmet",
        armor: "Knight Armor",
        shoe: "Knight Boots",
        cape: "Fort Sterling Cape",
        pros: "Heavy CC chain, good damage, tanky",
        cons: "Slow, can be kited",
    },
    {
        name: "Grovekeeper ZvZ",
        class: "warrior",
        type: "ZvZ / Group PvP",
        main: "Grovekeeper",
        off: null,
        head: "Soldier Helmet",
        armor: "Guardian Armor",
        shoe: "Guardian Boots",
        cape: "Fort Sterling Cape",
        pros: "Massive AoE stun, best for large scale",
        cons: "Very slow E, hard to land, expensive",
    },
    {
        name: "Heron Spear",
        class: "hunter",
        type: "Solo PvP / Group PvP",
        main: "Heron Spear",
        off: null,
        head: "Fiend Cowl",
        armor: "Mercenary Jacket",
        shoe: "Soldier Boots",
        cape: "Martlock Cape",
        pros: "Ranged root, good engage, versatile",
        cons: "Skillshot dependent, can miss E",
    },
    {
        name: "Spirithunter",
        class: "hunter",
        type: "Group PvP / ZvZ",
        main: "Spirithunter",
        off: null,
        head: "Fiend Cowl",
        armor: "Stalker Jacket",
        shoe: "Soldier Boots",
        cape: "Thetford Cape",
        pros: "High AoE damage, Execute, great for ZvZ",
        cons: "Positioning dependent, interrupted easily",
    },
    {
        name: "Trinity Spear",
        class: "hunter",
        type: "Solo PvP / Corrupted",
        main: "Trinity Spear",
        off: null,
        head: "Assassin Hood",
        armor: "Mercenary Jacket",
        shoe: "Assassin Shoes",
        cape: "Undead Cape",
        pros: "High burst, mobility, invisibility",
        cons: "Squishy, needs full combo",
    },
    {
        name: "Warbow Kiting",
        class: "hunter",
        type: "Solo PvP / Open World",
        main: "Warbow",
        off: null,
        head: "Hunter Hood",
        armor: "Assassin Jacket",
        shoe: "Hunter Shoes",
        cape: "Undead Cape",
        pros: "Best kiting bow, poison damage, mobile",
        cons: "Lower damage than other options",
    },
    {
        name: "Badon Bow",
        class: "hunter",
        type: "Group PvP / ZvZ",
        main: "Badon Bow",
        off: null,
        head: "Fiend Cowl",
        armor: "Stalker Jacket",
        shoe: "Hunter Shoes",
        cape: "Thetford Cape",
        pros: "Auto-attack based, high sustained DPS",
        cons: "Expensive, needs positioning",
    },
    {
        name: "Wailing Bow",
        class: "hunter",
        type: "Group PvP / ZvZ",
        main: "Wailing Bow",
        off: null,
        head: "Fiend Cowl",
        armor: "Assassin Jacket",
        shoe: "Hunter Shoes",
        cape: "Bridgewatch Cape",
        pros: "Massive AoE damage, long range",
        cons: "Channeling E, interrupted easily",
    },
    {
        name: "Whispering Bow",
        class: "hunter",
        type: "Solo PvP / Corrupted",
        main: "Whispering Bow",
        off: null,
        head: "Mercenary Hood",
        armor: "Assassin Jacket",
        shoe: "Assassin Shoes",
        cape: "Undead Cape",
        pros: "Invisibility, burst damage, good for 1v1",
        cons: "Cooldown dependent, can be purged",
    },
    {
        name: "Light Crossbow DPS",
        class: "hunter",
        type: "PvE / Group PvP",
        main: "Light Crossbow",
        off: "Cryptcandle",
        head: "Mage Cowl",
        armor: "Cleric Robe",
        shoe: "Scholar Sandals",
        cape: "Caerleon Cape",
        pros: "Highest ranged burst, fast clears",
        cons: "Glass cannon, no escape",
    },
    {
        name: "Weeping Repeater",
        class: "hunter",
        type: "Solo PvP / Corrupted",
        main: "Weeping Repeater",
        off: null,
        head: "Assassin Hood",
        armor: "Mercenary Jacket",
        shoe: "Assassin Shoes",
        cape: "Undead Cape",
        pros: "Life steal, sustain damage, good 1v1",
        cons: "Lower burst, channeling E",
    },
    {
        name: "Siegebow ZvZ",
        class: "hunter",
        type: "ZvZ / Group PvP",
        main: "Siegebow",
        off: null,
        head: "Fiend Cowl",
        armor: "Cleric Robe",
        shoe: "Scholar Sandals",
        cape: "Thetford Cape",
        pros: "Massive AoE damage, zone control",
        cons: "Stationary E, needs protection",
    },
    {
        name: "Boltcasters",
        class: "hunter",
        type: "Solo PvP / Group PvP",
        main: "Boltcasters",
        off: null,
        head: "Hunter Hood",
        armor: "Stalker Jacket",
        shoe: "Hunter Shoes",
        cape: "Lymhurst Cape",
        pros: "High mobile DPS, good sustained damage",
        cons: "Channeling, interrupted easily",
    },
    {
        name: "Demonic Staff",
        class: "mage",
        type: "Group PvP / ZvZ",
        main: "Demonic Staff",
        off: null,
        head: "Fiend Cowl",
        armor: "Cleric Robe",
        shoe: "Mage Sandals",
        cape: "Thetford Cape",
        pros: "Vile curse spread, healing debuff, AoE pressure",
        cons: "Low burst, takes time to apply stacks",
    },
    {
        name: "Cursed Skull",
        class: "mage",
        type: "Group PvP / ZvZ",
        main: "Cursed Skull",
        off: null,
        head: "Fiend Cowl",
        armor: "Cleric Robe",
        shoe: "Scholar Sandals",
        cape: "Thetford Cape",
        pros: "Massive AoE vile curse, area denial",
        cons: "Stationary, needs setup time",
    },
    {
        name: "Brimstone Staff",
        class: "mage",
        type: "Group PvP / ZvZ",
        main: "Brimstone Staff",
        off: null,
        head: "Fiend Cowl",
        armor: "Cleric Robe",
        shoe: "Scholar Sandals",
        cape: "Thetford Cape",
        pros: "Highest burst AoE damage, one-shot potential",
        cons: "Very long cast time, easy to interrupt",
    },
    {
        name: "Dawnsong Kite",
        class: "mage",
        type: "Group PvP / ZvZ",
        main: "Dawnsong",
        off: null,
        head: "Assassin Hood",
        armor: "Feyscale Robe",
        shoe: "Mistwalker Shoes",
        cape: "Undead Cape",
        pros: "High mobility, sustained AoE, hard to catch",
        cons: "Lower burst, needs kiting skills",
    },
    {
        name: "Wildfire Staff",
        class: "mage",
        type: "Solo PvP / Group PvP",
        main: "Blazing Staff",
        off: null,
        head: "Mage Cowl",
        armor: "Cleric Robe",
        shoe: "Mage Sandals",
        cape: "Thetford Cape",
        pros: "High burst, fireball spam, good range",
        cons: "Skillshots, mana hungry",
    },
    {
        name: "Great Frost",
        class: "mage",
        type: "Group PvP / ZvZ",
        main: "Great Frost Staff",
        off: null,
        head: "Fiend Cowl",
        armor: "Cleric Robe",
        shoe: "Scholar Sandals",
        cape: "Thetford Cape",
        pros: "Best AoE root, zone control, utility",
        cons: "Lower damage, team dependent",
    },
    {
        name: "Permafrost Prism",
        class: "mage",
        type: "Group PvP / ZvZ",
        main: "Permafrost Prism",
        off: null,
        head: "Fiend Cowl",
        armor: "Cleric Robe",
        shoe: "Scholar Sandals",
        cape: "Thetford Cape",
        pros: "Massive burst AoE, high damage",
        cons: "Channeling, needs setup, interrupted easily",
    },
    {
        name: "Chillhowl",
        class: "mage",
        type: "Solo PvP / Group PvP",
        main: "Chillhowl",
        off: null,
        head: "Fiend Cowl",
        armor: "Cleric Robe",
        shoe: "Mage Sandals",
        cape: "Thetford Cape",
        pros: "Point-click root, good burst, utility",
        cons: "Shorter range, needs aim",
    },
    {
        name: "Great Arcane Support",
        class: "mage",
        type: "Group PvP / ZvZ",
        main: "Great Arcane Staff",
        off: null,
        head: "Fiend Cowl",
        armor: "Cleric Robe",
        shoe: "Scholar Sandals",
        cape: "Fort Sterling Cape",
        pros: "Best support weapon, empower allies, cleanse",
        cons: "Low damage, purely support",
    },
    {
        name: "Enigmatic Staff",
        class: "mage",
        type: "Group PvP / ZvZ",
        main: "Enigmatic Staff",
        off: null,
        head: "Fiend Cowl",
        armor: "Cleric Robe",
        shoe: "Scholar Sandals",
        cape: "Fort Sterling Cape",
        pros: "Black hole engage, utility, team fights",
        cons: "Long cooldown, needs team follow-up",
    },
    {
        name: "Witchwork PvP",
        class: "mage",
        type: "Solo PvP / Group PvP",
        main: "Witchwork Staff",
        off: "Mistcaller",
        head: "Assassin Hood",
        armor: "Assassin Jacket",
        shoe: "Assassin Shoes",
        cape: "Undead Cape",
        pros: "High mobility, magic damage, elusive",
        cons: "Lower damage, skill ceiling",
    },
    {
        name: "Malevolent Locus",
        class: "mage",
        type: "Group PvP / ZvZ",
        main: "Malevolent Locus",
        off: null,
        head: "Fiend Cowl",
        armor: "Cleric Robe",
        shoe: "Scholar Sandals",
        cape: "Fort Sterling Cape",
        pros: "Debuff enemies, support DPS, utility",
        cons: "Low direct damage, needs team",
    },
    {
        name: "Evensong Support",
        class: "mage",
        type: "Group PvP / ZvZ",
        main: "Evensong",
        off: null,
        head: "Fiend Cowl",
        armor: "Cleric Robe",
        shoe: "Scholar Sandals",
        cape: "Fort Sterling Cape",
        pros: "Best utility arcane, buffs and debuffs",
        cons: "Zero damage, pure support",
    },
    {
        name: "Great Holy Healer",
        class: "healer",
        type: "Group PvP / ZvZ",
        main: "Great Holy Staff",
        off: null,
        head: "Mercenary Hood",
        armor: "Druid Robe",
        shoe: "Druid Sandals",
        cape: "Fort Sterling Cape",
        pros: "Best AoE healing, essential for groups",
        cons: "Focus target, needs protection",
    },
    {
        name: "Fallen Staff",
        class: "healer",
        type: "Group PvP / ZvZ",
        main: "Fallen Staff",
        off: null,
        head: "Mercenary Hood",
        armor: "Druid Robe",
        shoe: "Druid Sandals",
        cape: "Fort Sterling Cape",
        pros: "Strong AoE heal over time, good range",
        cons: "Expensive artifact, positioning dependent",
    },
    {
        name: "Divine Staff",
        class: "healer",
        type: "Group PvP / ZvZ",
        main: "Divine Staff",
        off: null,
        head: "Mercenary Hood",
        armor: "Druid Robe",
        shoe: "Druid Sandals",
        cape: "Fort Sterling Cape",
        pros: "Best single target healing, save allies",
        cons: "Channeling, interrupted easily",
    },
    {
        name: "Lifetouch Healer",
        class: "healer",
        type: "Solo PvP / Small Scale",
        main: "Lifetouch Staff",
        off: "Mistcaller",
        head: "Mercenary Hood",
        armor: "Mercenary Jacket",
        shoe: "Druid Sandals",
        cape: "Fort Sterling Cape",
        pros: "Mobile healing, good for small scale",
        cons: "Lower healing output than staves",
    },
    {
        name: "Redemption Staff",
        class: "healer",
        type: "Group PvP / ZvZ",
        main: "Redemption Staff",
        off: null,
        head: "Mercenary Hood",
        armor: "Druid Robe",
        shoe: "Druid Sandals",
        cape: "Fort Sterling Cape",
        pros: "AOE burst heal, knockback enemies",
        cons: "Needs positioning, cooldown dependent",
    },
    {
        name: "Great Nature",
        class: "healer",
        type: "Solo PvE / Solo PvP",
        main: "Great Nature Staff",
        off: null,
        head: "Mercenary Hood",
        armor: "Mercenary Jacket",
        shoe: "Scholar Sandals",
        cape: "Thetford Cape",
        pros: "Infinite sustain, unkillable in 1v1",
        cons: "Purge counters hard, very low damage",
    },
    {
        name: "Wild Staff",
        class: "healer",
        type: "Group PvP / ZvZ",
        main: "Wild Staff",
        off: null,
        head: "Mercenary Hood",
        armor: "Druid Robe",
        shoe: "Druid Sandals",
        cape: "Fort Sterling Cape",
        pros: "Best HoT healing, sustained group healing",
        cons: "No burst healing, expensive",
    },
    {
        name: "Blight Staff",
        class: "healer",
        type: "Group PvP / ZvZ",
        main: "Blight Staff",
        off: null,
        head: "Mercenary Hood",
        armor: "Druid Robe",
        shoe: "Druid Sandals",
        cape: "Fort Sterling Cape",
        pros: "Ranged healing, good sustain, mobile",
        cons: "Channeling, lower output",
    },
    {
        name: "Rampant Staff",
        class: "healer",
        type: "Group PvP / ZvZ",
        main: "Rampant Staff",
        off: null,
        head: "Mercenary Hood",
        armor: "Druid Robe",
        shoe: "Druid Sandals",
        cape: "Fort Sterling Cape",
        pros: "Best healing output in game, mushroom healing",
        cons: "Very expensive, stationary E",
    },
    {
        name: "Ironroot Support",
        class: "healer",
        type: "Group PvP / ZvZ",
        main: "Ironroot Staff",
        off: null,
        head: "Mercenary Hood",
        armor: "Druid Robe",
        shoe: "Druid Sandals",
        cape: "Fort Sterling Cape",
        pros: "Connection healing, damage reduction",
        cons: "Needs line of sight, positioning dependent",
    },
    {
        name: "Bloodmoon Shifter",
        class: "mage",
        type: "PvE / Group PvP",
        main: "Bloodmoon Staff",
        off: null,
        head: "Specter Hood",
        armor: "Hellion Jacket",
        shoe: "Guardian Boots",
        cape: "Undead Cape",
        pros: "Massive AoE damage, lifesteal, tanky",
        cons: "Very expensive, high skill floor",
    },
    {
        name: "Trinity of Death",
        class: "mage",
        type: "Solo PvP / Corrupted",
        main: "Trinity of Death",
        off: null,
        head: "Specter Hood",
        armor: "Mercenary Jacket",
        shoe: "Assassin Shoes",
        cape: "Undead Cape",
        pros: "Triple form burst, high mobility, elusive",
        cons: "Complex mechanics, cooldown dependent",
    },
    {
        name: "Ravenstrike",
        class: "mage",
        type: "Group PvP / ZvZ",
        main: "Ravenstrike",
        off: null,
        head: "Fiend Cowl",
        armor: "Stalker Jacket",
        shoe: "Hunter Shoes",
        cape: "Thetford Cape",
        pros: "High AoE execute damage, sustain",
        cons: "Melee range, needs positioning",
    },
    {
        name: "Battle Bracers",
        class: "warrior",
        type: "Solo PvP / Corrupted",
        main: "Battle Bracers",
        off: null,
        head: "Assassin Hood",
        armor: "Mercenary Jacket",
        shoe: "Assassin Shoes",
        cape: "Caerleon Cape",
        pros: "High burst combo, mobility, good sustain",
        cons: "Combo dependent, punished if missed",
    },
    {
        name: "Spiked Gauntlets One-Shot",
        class: "warrior",
        type: "Solo PvP / Corrupted",
        main: "Spiked Gauntlets",
        off: null,
        head: "Mage Cowl",
        armor: "Cultist Robe",
        shoe: "Assassin Shoes",
        cape: "Lymhurst Cape",
        pros: "Insane one-shot burst, execute potential",
        cons: "All-in build, no escape if failed",
    },
    {
        name: "Fists of Avalon",
        class: "warrior",
        type: "Group PvP / ZvZ",
        main: "Fists of Avalon",
        off: null,
        head: "Fiend Cowl",
        armor: "Stalker Jacket",
        shoe: "Hunter Shoes",
        cape: "Thetford Cape",
        pros: "AoE damage, utility, engage tool",
        cons: "Expensive, needs follow-up",
    },
    {
        name: "Ursine Maulers",
        class: "warrior",
        type: "Solo PvP / Group PvP",
        main: "Ursine Maulers",
        off: null,
        head: "Guardian Helmet",
        armor: "Mercenary Jacket",
        shoe: "Soldier Boots",
        cape: "Martlock Cape",
        pros: "Tanky bruiser, sustain, good CC",
        cons: "Lower damage, slower than other gloves",
    },
    {
        name: "Hellfire Hands",
        class: "warrior",
        type: "Solo PvP / Corrupted",
        main: "Hellfire Hands",
        off: null,
        head: "Assassin Hood",
        armor: "Stalker Jacket",
        shoe: "Assassin Shoes",
        cape: "Undead Cape",
        pros: "Burn damage, mobile, good sustained DPS",
        cons: "Lower burst, damage over time",
    },
    {
        name: "Quarterstaff Fighter",
        class: "warrior",
        type: "Solo PvP / Corrupted",
        main: "Quarterstaff",
        off: null,
        head: "Mercenary Hood",
        armor: "Mercenary Jacket",
        shoe: "Soldier Boots",
        cape: "Undead Cape",
        pros: "High mobility, CC, good for beginners",
        cons: "Lower damage, needs kiting skills",
    },
    {
        name: "Double Bladed Gank",
        class: "warrior",
        type: "Ganking / Open World",
        main: "Double Bladed Staff",
        off: null,
        head: "Specter Hood",
        armor: "Assassin Jacket",
        shoe: "Hunter Shoes",
        cape: "Undead Cape",
        pros: "Best mobility in game, great for ganking",
        cons: "Low damage, purely ganking weapon",
    },
    {
        name: "Black Monk Stave",
        class: "warrior",
        type: "Group PvP / ZvZ",
        main: "Black Monk Stave",
        off: null,
        head: "Fiend Cowl",
        armor: "Cleric Robe",
        shoe: "Scholar Sandals",
        cape: "Fort Sterling Cape",
        pros: "Best ranged engage, AoE root",
        cons: "Skillshot, can miss, needs follow-up",
    },
    {
        name: "Soulscythe",
        class: "warrior",
        type: "Group PvP / ZvZ",
        main: "Soulscythe",
        off: null,
        head: "Fiend Cowl",
        armor: "Cleric Robe",
        shoe: "Scholar Sandals",
        cape: "Fort Sterling Cape",
        pros: "Strong CC, good damage, versatile",
        cons: "Melee range, needs positioning",
    },
    {
        name: "Grailseeker",
        class: "warrior",
        type: "Ganking / Open World",
        main: "Grailseeker",
        off: null,
        head: "Specter Hood",
        armor: "Assassin Jacket",
        shoe: "Soldier Boots",
        cape: "Undead Cape",
        pros: "Best ganking tool, massive AoE root",
        cons: "Long cooldown, needs team",
    },
    {
        name: "Realmbreaker",
        class: "warrior",
        type: "Solo PvP / Group PvP",
        main: "Realmbreaker",
        off: null,
        head: "Fiend Cowl",
        armor: "Hellion Jacket",
        shoe: "Soldier Boots",
        cape: "Martlock Cape",
        pros: "High damage, armor shred, sustain",
        cons: "Expensive, needs stacks for full damage",
    },
    {
        name: "Carrioncaller",
        class: "warrior",
        type: "Group PvP / ZvZ",
        main: "Carrioncaller",
        off: null,
        head: "Fiend Cowl",
        armor: "Stalker Jacket",
        shoe: "Hunter Shoes",
        cape: "Thetford Cape",
        pros: "Healing reduction, sustain damage, tanky",
        cons: "Lower burst, sustained DPS weapon",
    },
    {
        name: "Halberd",
        class: "warrior",
        type: "Group PvP / ZvZ",
        main: "Halberd",
        off: null,
        head: "Fiend Cowl",
        armor: "Stalker Jacket",
        shoe: "Hunter Shoes",
        cape: "Thetford Cape",
        pros: "Good AoE damage, mobile, affordable",
        cons: "Lower single target, melee range",
    },
    {
        name: "Camlann Mace",
        class: "warrior",
        type: "Group PvP / ZvZ",
        main: "Camlann Mace",
        off: null,
        head: "Guardian Helmet",
        armor: "Guardian Armor",
        shoe: "Guardian Boots",
        cape: "Fort Sterling Cape",
        pros: "Massive AoE spike damage, tanky",
        cons: "Needs setup, interrupted easily",
    },
    {
        name: "Grovekeeper Tank",
        class: "warrior",
        type: "ZvZ / Group PvP",
        main: "Grovekeeper",
        off: null,
        head: "Guardian Helmet",
        armor: "Guardian Armor",
        shoe: "Guardian Boots",
        cape: "Fort Sterling Cape",
        pros: "Best ZvZ engage, massive stun, very tanky",
        cons: "Very slow, hard to land, expensive",
    },
    {
        name: "Tombhammer",
        class: "warrior",
        type: "Solo PvP / Ganking",
        main: "Tombhammer",
        off: null,
        head: "Specter Hood",
        armor: "Assassin Jacket",
        shoe: "Soldier Boots",
        cape: "Undead Cape",
        pros: "Good CC chain, mobility, ganking tool",
        cons: "Lower damage, combo dependent",
    },
    {
        name: "Pike",
        class: "hunter",
        type: "Solo PvP / Group PvP",
        main: "Pike",
        off: null,
        head: "Hunter Hood",
        armor: "Stalker Jacket",
        shoe: "Soldier Boots",
        cape: "Thetford Cape",
        pros: "High range, good damage, root",
        cons: "Stationary E, interrupted easily",
    },
    {
        name: "Glaive",
        class: "hunter",
        type: "Solo PvP / Corrupted",
        main: "Glaive",
        off: null,
        head: "Assassin Hood",
        armor: "Mercenary Jacket",
        shoe: "Assassin Shoes",
        cape: "Caerleon Cape",
        pros: "High burst, execute, mobile",
        cons: "Squishy, needs full combo",
    },
    {
        name: "Longbow",
        class: "hunter",
        type: "Group PvP / ZvZ",
        main: "Longbow",
        off: null,
        head: "Fiend Cowl",
        armor: "Stalker Jacket",
        shoe: "Hunter Shoes",
        cape: "Thetford Cape",
        pros: "Good AoE burst, range, sustained DPS",
        cons: "Channeling E, interrupted easily",
    },
    {
        name: "Crossbow PvE",
        class: "hunter",
        type: "PvE / Fame Farm",
        main: "Crossbow",
        off: "Mistcaller",
        head: "Mage Cowl",
        armor: "Cleric Robe",
        shoe: "Scholar Sandals",
        cape: "Thetford Cape",
        pros: "Good AoE clear, ranged, affordable",
        cons: "Stationary abilities, mana hungry",
    },
    {
        name: "Heavy Crossbow",
        class: "hunter",
        type: "Group PvP / ZvZ",
        main: "Heavy Crossbow",
        off: null,
        head: "Fiend Cowl",
        armor: "Cleric Robe",
        shoe: "Scholar Sandals",
        cape: "Thetford Cape",
        pros: "Long range burst, execute, good DPS",
        cons: "Stationary, needs positioning",
    },
    {
        name: "Energy Shaper",
        class: "hunter",
        type: "Group PvP / ZvZ",
        main: "Energy Shaper",
        off: null,
        head: "Fiend Cowl",
        armor: "Cleric Robe",
        shoe: "Scholar Sandals",
        cape: "Thetford Cape",
        pros: "Unique mechanic, high damage, utility",
        cons: "Complex mechanics, expensive",
    },
    {
        name: "Great Fire Staff",
        class: "mage",
        type: "Group PvP / ZvZ",
        main: "Great Fire Staff",
        off: null,
        head: "Fiend Cowl",
        armor: "Cleric Robe",
        shoe: "Scholar Sandals",
        cape: "Thetford Cape",
        pros: "High burst, good range, firewall utility",
        cons: "Skillshots, positioning dependent",
    },
    {
        name: "Infernal Staff",
        class: "mage",
        type: "Group PvP / ZvZ",
        main: "Infernal Staff",
        off: null,
        head: "Fiend Cowl",
        armor: "Cleric Robe",
        shoe: "Scholar Sandals",
        cape: "Thetford Cape",
        pros: "Meteor damage, AoE burst, good range",
        cons: "Delay on damage, easy to avoid",
    },
    {
        name: "Glacial Staff",
        class: "mage",
        type: "Group PvP / ZvZ",
        main: "Glacial Staff",
        off: null,
        head: "Fiend Cowl",
        armor: "Cleric Robe",
        shoe: "Scholar Sandals",
        cape: "Thetford Cape",
        pros: "Strong AoE root, zone control",
        cons: "Lower damage, utility focused",
    },
    {
        name: "Hoarfrost Staff",
        class: "mage",
        type: "Solo PvP / Group PvP",
        main: "Hoarfrost Staff",
        off: "Mistcaller",
        head: "Assassin Hood",
        armor: "Stalker Jacket",
        shoe: "Assassin Shoes",
        cape: "Undead Cape",
        pros: "Mobile frost damage, good burst",
        cons: "Lower sustained DPS, mana hungry",
    },
    {
        name: "Icicle Staff",
        class: "mage",
        type: "Solo PvP / Corrupted",
        main: "Icicle Staff",
        off: null,
        head: "Mage Cowl",
        armor: "Cleric Robe",
        shoe: "Mage Sandals",
        cape: "Thetford Cape",
        pros: "High burst damage, ranged execute",
        cons: "Stationary E, interrupted easily",
    },
    {
        name: "Lifecurse Staff",
        class: "mage",
        type: "Solo PvP / Small Scale",
        main: "Lifecurse Staff",
        off: "Mistcaller",
        head: "Fiend Cowl",
        armor: "Cleric Robe",
        shoe: "Mage Sandals",
        cape: "Thetford Cape",
        pros: "Healing reduction, good sustain damage",
        cons: "Lower burst, needs stacks",
    },
    {
        name: "Occult Staff",
        class: "mage",
        type: "Group PvP / ZvZ",
        main: "Occult Staff",
        off: null,
        head: "Fiend Cowl",
        armor: "Cleric Robe",
        shoe: "Scholar Sandals",
        cape: "Fort Sterling Cape",
        pros: "Strong utility, damage buffs, unique mechanic",
        cons: "Low damage, support focused",
    },
    {
        name: "Arcane Staff",
        class: "mage",
        type: "Group PvP / ZvZ",
        main: "Arcane Staff",
        off: "Tome of Spells",
        head: "Fiend Cowl",
        armor: "Cleric Robe",
        shoe: "Scholar Sandals",
        cape: "Fort Sterling Cape",
        pros: "Mobile support, shield allies, utility",
        cons: "Lower output than Great Arcane",
    },
    {
        name: "Holy Staff",
        class: "healer",
        type: "PvE / Small Scale",
        main: "Holy Staff",
        off: "Mistcaller",
        head: "Mercenary Hood",
        armor: "Mercenary Jacket",
        shoe: "Scholar Sandals",
        cape: "Fort Sterling Cape",
        pros: "Mobile healing, good for small groups",
        cons: "Lower healing than staff variants",
    },
    {
        name: "Nature Staff",
        class: "healer",
        type: "PvE / Solo PvE",
        main: "Nature Staff",
        off: "Torch",
        head: "Mercenary Hood",
        armor: "Mercenary Jacket",
        shoe: "Scholar Sandals",
        cape: "Thetford Cape",
        pros: "Good sustain, affordable, easy to play",
        cons: "Lower healing output, channeling",
    },
    {
        name: "Druidic Staff",
        class: "healer",
        type: "Group PvP / ZvZ",
        main: "Druidic Staff",
        off: "Mistcaller",
        head: "Mercenary Hood",
        armor: "Druid Robe",
        shoe: "Druid Sandals",
        cape: "Fort Sterling Cape",
        pros: "Good single target healing, mobile",
        cons: "Lower AoE healing, expensive",
    },
    {
        name: "Bedrock Mace",
        class: "warrior",
        type: "Group PvP / ZvZ",
        main: "Bedrock Mace",
        off: "Sarcophagus",
        head: "Guardian Helmet",
        armor: "Guardian Armor",
        shoe: "Guardian Boots",
        cape: "Fort Sterling Cape",
        pros: "Tanky, good engage, CC",
        cons: "Lower damage, team dependent",
    },
    {
        name: "Mace",
        class: "warrior",
        type: "PvE / Tank",
        main: "Mace",
        off: "Sarcophagus",
        head: "Guardian Helmet",
        armor: "Guardian Armor",
        shoe: "Guardian Boots",
        cape: "Fort Sterling Cape",
        pros: "Good starter tank, affordable, CC",
        cons: "Basic abilities, outclassed by artifacts",
    },
    {
        name: "Hammer",
        class: "warrior",
        type: "PvE / Tank",
        main: "Hammer",
        off: null,
        head: "Guardian Helmet",
        armor: "Guardian Armor",
        shoe: "Guardian Boots",
        cape: "Fort Sterling Cape",
        pros: "Good CC, tanky, beginner friendly",
        cons: "No mobility, basic kit",
    },
    {
        name: "Polehammer",
        class: "warrior",
        type: "Group PvP / ZvZ",
        main: "Polehammer",
        off: null,
        head: "Fiend Cowl",
        armor: "Stalker Jacket",
        shoe: "Soldier Boots",
        cape: "Martlock Cape",
        pros: "Good damage, CC, versatile",
        cons: "Melee range, needs team",
    },
    {
        name: "Iron-Clad Staff",
        class: "warrior",
        type: "Group PvP / ZvZ",
        main: "Iron-Clad Staff",
        off: null,
        head: "Guardian Helmet",
        armor: "Guardian Armor",
        shoe: "Guardian Boots",
        cape: "Fort Sterling Cape",
        pros: "Very tanky, good CC, defensive",
        cons: "Low damage, purely tank",
    },
    {
        name: "Staff of Balance",
        class: "warrior",
        type: "Solo PvP / Small Scale",
        main: "Staff of Balance",
        off: null,
        head: "Mercenary Hood",
        armor: "Mercenary Jacket",
        shoe: "Soldier Boots",
        cape: "Martlock Cape",
        pros: "Good damage, sustain, versatile",
        cons: "Needs stacks, medium range",
    },
    {
        name: "Kingmaker",
        class: "warrior",
        type: "Group PvP / ZvZ",
        main: "Kingmaker",
        off: null,
        head: "Fiend Cowl",
        armor: "Hellion Jacket",
        shoe: "Soldier Boots",
        cape: "Martlock Cape",
        pros: "High damage, armor ignore, execute",
        cons: "Very expensive, needs setup",
    },
    {
        name: "Galatine Pair",
        class: "warrior",
        type: "Group PvP / ZvZ",
        main: "Galatine Pair",
        off: null,
        head: "Fiend Cowl",
        armor: "Cleric Robe",
        shoe: "Scholar Sandals",
        cape: "Avalonian Cape",
        pros: "Massive AoE burst, one-shot potential",
        cons: "Channeling, interrupted easily, expensive",
    },
    {
        name: "Claymore",
        class: "warrior",
        type: "Solo PvP / Corrupted",
        main: "Claymore",
        off: null,
        head: "Assassin Hood",
        armor: "Mercenary Jacket",
        shoe: "Assassin Shoes",
        cape: "Undead Cape",
        pros: "Good burst, mobility, budget friendly",
        cons: "Single target, can be kited",
    },
    {
        name: "Broadsword",
        class: "warrior",
        type: "Solo PvP / PvE",
        main: "Broadsword",
        off: "Shield",
        head: "Soldier Helmet",
        armor: "Soldier Armor",
        shoe: "Soldier Boots",
        cape: "Martlock Cape",
        pros: "Tanky DPS, good sustain, forgiving",
        cons: "Lower damage than other swords",
    },
    {
        name: "Dagger Pair",
        class: "warrior",
        type: "Solo PvP / Corrupted",
        main: "Dagger Pair",
        off: null,
        head: "Mage Cowl",
        armor: "Stalker Jacket",
        shoe: "Assassin Shoes",
        cape: "Lymhurst Cape",
        pros: "High burst, invisibility, execute",
        cons: "Squishy, all-in build",
    },
    {
        name: "Black Hands",
        class: "warrior",
        type: "Solo PvP / Corrupted",
        main: "Black Hands",
        off: null,
        head: "Assassin Hood",
        armor: "Stalker Jacket",
        shoe: "Assassin Shoes",
        cape: "Caerleon Cape",
        pros: "Silence combo, high burst, unique",
        cons: "Melee range, needs full combo",
    },
    {
        name: "Bridled Fury",
        class: "warrior",
        type: "Solo PvP / Group PvP",
        main: "Bridled Fury",
        off: null,
        head: "Fiend Cowl",
        armor: "Hellion Jacket",
        shoe: "Soldier Boots",
        cape: "Martlock Cape",
        pros: "High damage, mobility, sustain",
        cons: "Expensive, needs practice",
    },
];

function getImageUrl(itemName) {
    if (!itemName) return "";
    const id = items[itemName] || itemName;
    return `https://render.albiononline.com/v1/item/${id}.png`;
}

function getBadges(type) {
    const badges = [];
    if (type.includes("PvE"))
        badges.push({ text: "PvE", class: "badge-pve" });
    if (type.includes("Solo PvP"))
        badges.push({ text: "Solo", class: "badge-solo" });
    if (type.includes("Group PvP"))
        badges.push({ text: "Group", class: "badge-group" });
    if (type.includes("Ganking"))
        badges.push({ text: "Ganking", class: "badge-ganking" });
    if (type.includes("Mists"))
        badges.push({ text: "Mists", class: "badge-mists" });
    if (type.includes("Corrupted"))
        badges.push({ text: "CD", class: "badge-cd" });
    if (type.includes("Hellgate"))
        badges.push({ text: "HG", class: "badge-hg" });
    if (type.includes("ZvZ"))
        badges.push({ text: "ZvZ", class: "badge-zvz" });
    return badges;
}

function createSlot(item, label) {
    if (!item) {
        return `
        <div class="slot">
            <div class="slot-visual empty">
                <span style="color: var(--text-muted); font-size: 1.5rem;">−</span>
            </div>
            <span class="slot-label">${label}</span>
            <span class="slot-name">2H Weapon</span>
        </div>
    `;
    }
    return `
    <div class="slot">
        <div class="slot-visual">
            <img src="${getImageUrl(item)}" alt="${item}" loading="lazy"
                onerror="this.onerror=null; this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2264%22 height=%2264%22><text y=%2232%22 font-size=%2240%22>❓</text></svg>';">
        </div>
        <span class="slot-label">${label}</span>
        <span class="slot-name" title="${item}">${item}</span>
    </div>
`;
}

app.get('/api/builds', (req, res) => {
    const { type } = req.query;

    let filteredBuilds = builds;
    const typeStr = String(type || 'all').toLowerCase().trim();

    if (typeStr && typeStr !== 'all') {
        filteredBuilds = builds.filter(b =>
            b.type.toLowerCase().includes(typeStr)
        );
    }

    res.json(filteredBuilds);
});

app.get('/api/builds/count', (req, res) => {
    const { type } = req.query;

    let filteredBuilds = builds;
    const typeStr = String(type || 'all').toLowerCase().trim();

    if (typeStr && typeStr !== 'all') {
        filteredBuilds = builds.filter(b =>
            b.type.toLowerCase().includes(typeStr)
        );
    }

    res.json({ count: filteredBuilds.length });
});

app.get('/api/test-filter', (req, res) => {
    const { type } = req.query;
    const typeStr = String(type || 'all').toLowerCase().trim();

    console.log('Type received:', type);
    console.log('Type string processed:', typeStr);
    console.log('Sample build types:', builds.slice(0, 3).map(b => b.type));

    let filteredBuilds = builds;
    if (typeStr && typeStr !== 'all') {
        filteredBuilds = builds.filter(b =>
            b.type.toLowerCase().includes(typeStr)
        );
    }

    res.json({
        typeReceived: type,
        typeStr: typeStr,
        count: filteredBuilds.length,
        sampleTypes: builds.slice(0, 3).map(b => b.type)
    });
});

app.get('/api/items', (req, res) => {
    res.json(items);
});

app.get('/filtered-builds', (req, res) => {
    const { type } = req.query;

    let filteredBuilds = builds;
    const typeStr = String(type || 'all').toLowerCase().trim();

    console.log('Filter request - type received:', type);
    console.log('Filter request - typeStr processed:', typeStr);
    console.log('Filter request - total builds:', builds.length);

    if (typeStr && typeStr !== 'all') {
        filteredBuilds = builds.filter(b =>
            b.type.toLowerCase().includes(typeStr)
        );
        console.log('Filter request - filtered builds:', filteredBuilds.length);
    } else {
        console.log('Filter request - showing all builds');
    }

    if (filteredBuilds.length === 0) {
        res.send(`
            <div class="empty-state">
                <div class="empty-state-icon">📭</div>
                <h3 class="empty-state-title">No builds found</h3>
                <p>Try selecting a different filter option</p>
            </div>
        `);
        return;
    }

    const html = filteredBuilds.map((build, index) => {
        const badges = getBadges(build.type);

        return `
            <div class="build-card ${build.class}" data-index="${index}">
                <div class="card-header">
                    <div class="card-header-top">
                        <h3 class="build-title">${build.name}</h3>
                        <div class="build-badges">
                            ${badges.map((b) => `<span class="badge ${b.class}">${b.text}</span>`).join("")}
                        </div>
                    </div>
                    <div class="class-indicator">
                        <span class="class-icon">${classIcons[build.class]}</span>
                        <span class="class-name">${classNames[build.class]}</span>
                    </div>
                </div>

                <div class="equipment-section">
                    <div class="equipment-grid">
                        ${createSlot(build.head, "Head")}
                        ${createSlot(build.armor, "Armor")}
                        ${createSlot(build.shoe, "Boots")}
                        ${createSlot(build.main, "Main Hand")}
                        ${createSlot(build.off, "Off Hand")}
                        ${createSlot(build.cape, "Cape")}
                    </div>
                </div>

                <div class="price-tag">
                    <span class="price-label">Est. Cost:</span>
                    <span class="price-value loading loading-text" id="cost-${index}">Fetching...</span>
                </div>

                <div class="pros-cons">
                    <div class="pros-cons-title">Build Analysis</div>
                    <div class="pros-cons-grid">
                        <div class="pc-item">
                            <span class="pc-icon pro">+</span>
                            <span class="pc-text">${build.pros}</span>
                        </div>
                        <div class="pc-item">
                            <span class="pc-icon con">−</span>
                            <span class="pc-text">${build.cons}</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    res.send(html);
});

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.use('*', (req, res) => {
    res.status(404).sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Albion Meta Builds server running on port ${PORT}`);
});