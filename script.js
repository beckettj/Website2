/* ============================================================
   RECORD BREAKER — script.js  v2
   APIs Used:
     1. Wikipedia REST API  (data API — athlete bios + record context)
     2. YouTube Data API v3 (data API — world record race videos)
     3. Web Performance API / pointer events (browser API — reaction time)
   ============================================================ */

"use strict";

/* ── YouTube API Key ───────────────────────────────────────── */
const YT_API_KEY = "AIzaSyA_Cloet_bfDwgUoAoGvOAZdgZm9p7h2dE";

/* ============================================================
   EVENT MANIFEST — names, Wikipedia titles, YouTube queries,
   and all static viz data. Record facts from World Athletics.
   ============================================================ */
const EVENTS = {

  // ── SPRINTS ──────────────────────────────────────────────
  "100m_men": {
    event: "100 Metres", gender: "Men",
    record: "9.58s", recordSeconds: 9.58,
    athlete: "Usain Bolt", nation: "🇯🇲 Jamaica", year: 2009,
    type: "sprint",
    wikiTitle: "Usain_Bolt",
    ytQuery: "Usain Bolt new world record berlin",
    flavor: "Nine seconds and fifty-eight hundredths. Bolt crossed the line, turned to look at the clock, and the whole stadium forgot to breathe.",
    vizData: {
      wrSpeedMph: 23.35,
      timingFact: "In 9.58 seconds: a hummingbird flaps ~700 times, a pro golfer completes a full swing — or Usain Bolt runs the length of a football end zone three times over.",
      comparisons: [
        { label: "WR Bolt", speedMph: 23.35, color: "wr" },
        { label: "Competitive sprinter", speedMph: 18.5, color: "ref" },
        { label: "Average person running", speedMph: 8.5, color: "ref" },
      ]
    }
  },
  "100m_women": {
    event: "100 Metres", gender: "Women",
    record: "10.49s", recordSeconds: 10.49,
    athlete: "Florence Griffith-Joyner", nation: "🇺🇸 USA", year: 1988,
    type: "sprint",
    wikiTitle: "Florence_Griffith_Joyner",
    ytQuery: "Florence Griffith Joyner 10.49 world record 1988 Seoul Olympics",
    flavor: "Flo-Jo ran this in Seoul — and the record has stood for over 35 years. No woman has come within 0.12 seconds of it.",
    vizData: {
      wrSpeedMph: 21.32,
      timingFact: "In 10.49 seconds: you can sneeze twice, your heart beats about 15 times — and Flo-Jo covered 100 meters faster than any woman before or since.",
      comparisons: [
        { label: "WR Flo-Jo", speedMph: 21.32, color: "wr" },
        { label: "Competitive sprinter", speedMph: 17.0, color: "ref" },
        { label: "Average person running", speedMph: 7.5, color: "ref" },
      ]
    }
  },
  "200m_men": {
    event: "200 Metres", gender: "Men",
    record: "19.19s", recordSeconds: 19.19,
    athlete: "Usain Bolt", nation: "🇯🇲 Jamaica", year: 2009,
    type: "sprint",
    wikiTitle: "Usain_Bolt",
    ytQuery: "Usain Bolt 19.19 200m world record Berlin 2009 official",
    flavor: "Also Bolt, same night as his 100m WR. He ran 200m in under 20 seconds — two football fields in less time than it takes to read this sentence aloud.",
    vizData: {
      wrSpeedMph: 23.33,
      timingFact: "In ~19 seconds: a microwave can barely warm a cup of coffee, a sloth moves about 6 inches, and Usain Bolt runs 200 meters — the length of two football fields.",
      comparisons: [
        { label: "WR Bolt", speedMph: 23.33, color: "wr" },
        { label: "Competitive sprinter", speedMph: 17.5, color: "ref" },
        { label: "Average person running", speedMph: 8.5, color: "ref" },
      ]
    }
  },
  "200m_women": {
    event: "200 Metres", gender: "Women",
    record: "21.34s", recordSeconds: 21.34,
    athlete: "Florence Griffith-Joyner", nation: "🇺🇸 USA", year: 1988,
    type: "sprint",
    wikiTitle: "Florence_Griffith_Joyner",
    ytQuery: "Flo Jo 1988 medals",
    flavor: "Another Flo-Jo record from 1988 that has outlasted decades of challengers. At her top speed she was moving at over 23 mph.",
    vizData: {
      wrSpeedMph: 20.97,
      timingFact: "In 21 seconds: long enough to read a tweet, receive a Snapchat, or realize you will never run like Florence Griffith-Joyner — who just covered 200 meters.",
      comparisons: [
        { label: "WR Flo-Jo", speedMph: 20.97, color: "wr" },
        { label: "Competitive sprinter", speedMph: 16.0, color: "ref" },
        { label: "Average person running", speedMph: 7.5, color: "ref" },
      ]
    }
  },
  "400m_men": {
    event: "400 Metres", gender: "Men",
    record: "43.03s", recordSeconds: 43.03,
    athlete: "Wayde van Niekerk", nation: "🇿🇦 South Africa", year: 2016,
    type: "sprint",
    wikiTitle: "Wayde_van_Niekerk",
    ytQuery: "Wayde van Niekerk 43.03 400m world record Rio 2016 Olympics nbc sports",
    flavor: "Van Niekerk ran from lane 8 — the outermost lane — unable to see any competitor the entire race. Blind, perfect, and record-breaking.",
    vizData: {
      wrSpeedMph: 20.81,
      timingFact: "In 43 seconds: the opening chord of your favorite song, a TV commercial — or one full lap of an Olympic track at a pace that would exhaust most cyclists.",
      comparisons: [
        { label: "WR van Niekerk", speedMph: 20.81, color: "wr" },
        { label: "Competitive 400m runner", speedMph: 16.5, color: "ref" },
        { label: "Average person running", speedMph: 8.0, color: "ref" },
      ]
    }
  },
  "400m_women": {
    event: "400 Metres", gender: "Women",
    record: "47.60s", recordSeconds: 47.60,
    athlete: "Marita Koch", nation: "🇩🇪 East Germany", year: 1985,
    type: "sprint",
    wikiTitle: "Marita_Koch",
    ytQuery: "Marita Koch 47.60 400m world record 1985 Canberra",
    flavor: "The longest-standing world record in track — set in 1985. Some sports scientists still debate whether it's physiologically possible to break.",
    vizData: {
      wrSpeedMph: 18.82,
      timingFact: "In 47 seconds: you can unlock your phone, scroll Instagram, and start a video — while Marita Koch completes an entire Olympic lap faster than almost anyone in history.",
      comparisons: [
        { label: "WR Koch", speedMph: 18.82, color: "wr" },
        { label: "Competitive 400m runner", speedMph: 15.0, color: "ref" },
        { label: "Average person running", speedMph: 7.5, color: "ref" },
      ]
    }
  },

  // ── MIDDLE DISTANCE ────────────────────────────────────
  "800m_men": {
    event: "800 Metres", gender: "Men",
    record: "1:40.91", recordSeconds: 100.91,
    athlete: "David Rudisha", nation: "🇰🇪 Kenya", year: 2012,
    type: "pace",
    wikiTitle: "David_Rudisha",
    ytQuery: "David Rudisha 1:40.91 800m world record London 2012 Olympics nbc",
    flavor: "Rudisha led a field of incredible runners at London 2012 — and every single runner behind him also broke the previous world record. The greatest 800m race ever.",
    vizData: {
      distanceM: 800, paceSeconds: 126.1, avgPaceMph: 17.76,
      equivalent: "That's a 4:30/mile pace — for half a mile, from a dead start.",
      timingFact: "In 1 min 40 sec: you can brew an espresso, watch a YouTube Short, or run 800 meters faster than any human who ever lived."
    }
  },
  "800m_women": {
    event: "800 Metres", gender: "Women",
    record: "1:53.28", recordSeconds: 113.28,
    athlete: "Jarmila Kratochvílová", nation: "🇨🇿 Czechoslovakia", year: 1983,
    type: "pace",
    wikiTitle: "Jarmila_Kratochvílová",
    ytQuery: "Jarmila Kratochvilova 800m world record 1983",
    flavor: "The oldest women's middle-distance world record — over 40 years old. Kratochvílová ran at a pace that would still win most open 1500m races today.",
    vizData: {
      distanceM: 800, paceSeconds: 141.6, avgPaceMph: 15.82,
      equivalent: "A 3:49/mile average for two laps — faster than most trained runners' best 400m.",
      timingFact: "In under 2 minutes: tie both shoes, unlock your car, send a voice note — or Kratochvílová to run twice around a track, setting a record that has lasted 40 years."
    }
  },
  "1500m_men": {
    event: "1500 Metres", gender: "Men",
    record: "3:26.00", recordSeconds: 206.0,
    athlete: "Hicham El Guerrouj", nation: "🇲🇦 Morocco", year: 1998,
    type: "pace",
    wikiTitle: "Hicham_El_Guerrouj",
    ytQuery: "1500 meter mens world record 1998 hicham el guerrouj dees athletic",
    flavor: "El Guerrouj also holds the mile record. He was perhaps the most perfectly constructed middle-distance runner who ever lived — stride, cadence, and tactics textbook perfect.",
    vizData: {
      distanceM: 1500, paceSeconds: 137.3, avgPaceMph: 16.22,
      equivalent: "A 3:41/mile pace held for 3¾ laps — each lap faster than most can manage for a single one.",
      timingFact: "In 3:26: make toast, check Instagram, finish a chapter — while El Guerrouj runs nearly a mile at a pace that would leave most cyclists standing."
    }
  },
  "1500m_women": {
    event: "1500 Metres", gender: "Women",
    record: "3:49.11", recordSeconds: 229.11,
    athlete: "Faith Kipyegon", nation: "🇰🇪 Kenya", year: 2023,
    type: "pace",
    wikiTitle: "Faith_Kipyegon",
    ytQuery: "Faith Kipyegon 1500m world record 3:49 Monaco 2023",
    flavor: "Kipyegon broke the 1500m, mile, and 5000m world records in the same 2023 season. She is doing something generational.",
    vizData: {
      distanceM: 1500, paceSeconds: 152.7, avgPaceMph: 14.59,
      equivalent: "A 4:06/mile average for almost a mile — faster than most recreational runners sprint a single 400m.",
      timingFact: "In under 4 minutes: a power nap, a cup of ramen, or Faith Kipyegon demolishing a world record and barely looking tired."
    }
  },
  "mile_men": {
    event: "One Mile", gender: "Men",
    record: "3:43.13", recordSeconds: 223.13,
    athlete: "Hicham El Guerrouj", nation: "🇲🇦 Morocco", year: 1999,
    type: "pace",
    wikiTitle: "Hicham_El_Guerrouj",
    ytQuery: "Hicham El Guerrouj mile world record 3:43 1999 Rome",
    flavor: "The 4-minute mile was once considered impossible. El Guerrouj runs a full second faster per lap than that barrier.",
    vizData: {
      distanceM: 1609, paceSeconds: 138.9, avgPaceMph: 16.10,
      equivalent: "Every quarter mile covered in under 56 seconds — consistently, for four laps in a row.",
      timingFact: "3:43 — the runtime of most pop songs. El Guerrouj ran a full mile in the time it takes to listen to 'Bohemian Rhapsody' up to the first guitar solo."
    }
  },
  "mile_women": {
    event: "One Mile", gender: "Women",
    record: "4:07.64", recordSeconds: 247.64,
    athlete: "Faith Kipyegon", nation: "🇰🇪 Kenya", year: 2023,
    type: "pace",
    wikiTitle: "Faith_Kipyegon",
    ytQuery: "Faith Kipyegon mile world record 4:07 2023",
    flavor: "The first woman to break 4:08 for the mile — a milestone as significant for women's running as the 4-minute barrier was for men.",
    vizData: {
      distanceM: 1609, paceSeconds: 154.2, avgPaceMph: 14.53,
      equivalent: "A full mile — 1,609 meters, 16 football fields — in 4 minutes and 7 seconds.",
      timingFact: "4:07 — time to make a drip coffee, respond to one email, or run an entire mile at a pace that would destroy 99.9% of humans."
    }
  },

  // ── LONG DISTANCE ───────────────────────────────────────
  "5000m_men": {
    event: "5000 Metres", gender: "Men",
    record: "12:35.36", recordSeconds: 755.36,
    athlete: "Joshua Cheptegei", nation: "🇺🇬 Uganda", year: 2020,
    type: "pace",
    wikiTitle: "Joshua_Cheptegei",
    ytQuery: "Joshua Cheptegei 5000m world record 12:35 Monaco 2020",
    flavor: "Cheptegei set this in Monaco using a laser pacer projected on the track. He averaged under 2:32/km for 12.5 laps.",
    vizData: {
      distanceM: 5000, paceSeconds: 151.1, avgPaceMph: 14.79,
      equivalent: "12.5 track laps at a pace faster than most runners can maintain for a single 400m sprint.",
      timingFact: "In 12.5 minutes: watch a Netflix intro 4 times, scramble eggs and toast, or cover 3.1 miles at a pace no one else on Earth has matched."
    }
  },
  "5000m_women": {
    event: "5000 Metres", gender: "Women",
    record: "14:00.21", recordSeconds: 840.21,
    athlete: "Faith Kipyegon", nation: "🇰🇪 Kenya", year: 2023,
    type: "pace",
    wikiTitle: "Faith_Kipyegon",
    ytQuery: "Faith Kipyegon 5000m world record nbc",
    flavor: "Kipyegon broke this weeks after her 1500m WR. Running sub-2:50/km for twelve and a half laps of a track.",
    vizData: {
      distanceM: 5000, paceSeconds: 168.1, avgPaceMph: 13.30,
      equivalent: "3.1 miles at a 4:30/mile average — for 14 straight minutes without slowing once.",
      timingFact: "14 minutes: a sitcom without ads, a short nap, or Faith Kipyegon running 5 full kilometers and smashing a world record that was already hers."
    }
  },
  "10000m_men": {
    event: "10,000 Metres", gender: "Men",
    record: "26:11.00", recordSeconds: 1571.0,
    athlete: "Joshua Cheptegei", nation: "🇺🇬 Uganda", year: 2020,
    type: "pace",
    wikiTitle: "Joshua_Cheptegei",
    ytQuery: "Joshua Cheptegei 10000m world record 26:11 Valencia 2020",
    flavor: "25 laps in under 27 minutes. Each kilometer under 2:38 — a pace most people can't hold for a single lap.",
    vizData: {
      distanceM: 10000, paceSeconds: 157.1, avgPaceMph: 14.19,
      equivalent: "6.2 miles at 4:14/mile — a pace that would win nearly any local 5K race, sustained for 10 kilometers.",
      timingFact: "26 minutes: a school lunch period, one TV episode, or 25 relentless laps of an Olympic track at a pace that defeats essentially every human alive."
    }
  },
  "10000m_women": {
    event: "10,000 Metres", gender: "Women",
    record: "28:54.14", recordSeconds: 1734.14,
    athlete: "Beatrice Chebet", nation: "🇰🇪 Kenya", year: 2024,
    type: "pace",
    wikiTitle: "Beatrice_Chebet",
    ytQuery: "Beatrice Chebet 10000m Second gold nbc",
    flavor: "Chebet broke a long-standing record with machine-like consistency. The women's 10,000m is currently in a breathtaking golden era.",
    vizData: {
      distanceM: 10000, paceSeconds: 173.4, avgPaceMph: 12.84,
      equivalent: "6.2 miles at a 4:39/mile average — a pace that would smash most age-group marathon records.",
      timingFact: "28+ minutes: a documentary cold open, a full round of golf hole — or Beatrice Chebet running 10 kilometers at a pace that laps most recreational runners by mile 2."
    }
  },
  "marathon_men": {
    event: "Marathon", gender: "Men",
    record: "2:00:35", recordSeconds: 7235,
    athlete: "Kelvin Kiptum", nation: "🇰🇪 Kenya", year: 2023,
    type: "pace",
    wikiTitle: "Kelvin_Kiptum",
    ytQuery: "Kelvin Kiptum 2:00:35 marathon world record Chicago 2023",
    flavor: "Kiptum came within 35 seconds of the two-hour barrier. Tragically, he passed away in early 2024. This record stands as his immortal legacy.",
    vizData: {
      distanceM: 42195, paceSeconds: 171.0, avgPaceMph: 13.08,
      equivalent: "26.2 miles at a 4:35/mile pace. For over two full hours. Without stopping.",
      timingFact: "2 hours and 35 seconds: enough to watch a full feature film, eat dinner, and start a show — while Kiptum runs from downtown Chicago to the Indiana border."
    }
  },
  "marathon_women": {
    event: "Marathon", gender: "Women",
    record: "2:09:56", recordSeconds: 7796,
    athlete: "Ruth Chepngetich", nation: "🇰🇪 Kenya", year: 2024,
    type: "pace",
    wikiTitle: "Ruth_Chepngetich",
    ytQuery: "Ruth Chepngetich marathon world record ",
    flavor: "Chepngetich obliterated the previous record by over two minutes in Chicago 2024. She averaged 3:05/km — a 4:58/mile pace — for the entire 42.2 kilometers.",
    vizData: {
      distanceM: 42195, paceSeconds: 185.3, avgPaceMph: 12.10,
      equivalent: "A 4:58/mile pace for 26.2 miles — faster than most recreational runners' best single mile, held for over two hours.",
      timingFact: "2 hours 10 minutes: an entire Scorsese film, a long domestic flight — or Ruth Chepngetich running a city's length, never slowing once, smashing a world record."
    }
  },

  // ── HURDLES & STEEPLECHASE ─────────────────────────────
  "110mh_men": {
    event: "110m Hurdles", gender: "Men",
    record: "12.80s", recordSeconds: 12.80,
    athlete: "Aries Merritt", nation: "🇺🇸 USA", year: 2012,
    type: "sprint",
    wikiTitle: "Aries_Merritt",
    ytQuery: "Aries Merritt 12.80 110m hurdles world record 2012 Brussels",
    flavor: "Merritt ran this while secretly suffering kidney disease requiring a transplant months later. One of the most heroic performances in athletics history.",
    vizData: {
      wrSpeedMph: 19.23,
      timingFact: "In 12.8 seconds: barely enough time to read this sentence — yet Merritt cleared 10 hurdles (each 3.5 feet tall) and ran 110 meters. With a kidney that was failing.",
      comparisons: [
        { label: "WR Merritt", speedMph: 19.23, color: "wr" },
        { label: "Competitive hurdler", speedMph: 14.5, color: "ref" },
        { label: "Average sprinter (flat 100m)", speedMph: 16.0, color: "ref" },
      ]
    }
  },
  "100mh_women": {
    event: "100m Hurdles", gender: "Women",
    record: "12.12s", recordSeconds: 12.12,
    athlete: "Tobi Amusan", nation: "🇳🇬 Nigeria", year: 2022,
    type: "sprint",
    wikiTitle: "Tobi_Amusan",
    ytQuery: "Tobi Amusan 12.12 100m hurdles world record World Championships 2022",
    flavor: "Amusan's time was initially questioned — but confirmed. She ran 100m over 10 hurdles faster than Florence Griffith-Joyner ran 100m flat.",
    vizData: {
      wrSpeedMph: 18.45,
      timingFact: "12.12 seconds: one deep breath, one sip of coffee — and Amusan crossed 10 hurdles and 100 meters faster than any woman in history ran 100m flat. With the barriers.",
      comparisons: [
        { label: "WR Amusan", speedMph: 18.45, color: "wr" },
        { label: "Competitive hurdler", speedMph: 14.0, color: "ref" },
        { label: "Average sprinter (flat 100m)", speedMph: 14.5, color: "ref" },
      ]
    }
  },
  "400mh_men": {
    event: "400m Hurdles", gender: "Men",
    record: "45.94s", recordSeconds: 45.94,
    athlete: "Karsten Warholm", nation: "🇳🇴 Norway", year: 2021,
    type: "sprint",
    wikiTitle: "Karsten_Warholm",
    ytQuery: "Karsten Warholm world best gli olyx",
    flavor: "Warholm ripped off his tear-away suit before the race like a superhero. Then he ran 45.94 and screamed at the clock. Most dramatic WR in a decade.",
    vizData: {
      wrSpeedMph: 19.51,
      timingFact: "In 46 seconds: a TV commercial, a song's chorus — or Karsten Warholm running a full lap with 10 barriers, screaming at the sky, in a suit he just ripped off.",
      comparisons: [
        { label: "WR Warholm", speedMph: 19.51, color: "wr" },
        { label: "Competitive hurdler", speedMph: 15.5, color: "ref" },
        { label: "Average 400m runner", speedMph: 13.0, color: "ref" },
      ]
    }
  },
  "400mh_women": {
    event: "400m Hurdles", gender: "Women",
    record: "50.68s", recordSeconds: 50.68,
    athlete: "Sydney McLaughlin-Levrone", nation: "🇺🇸 USA", year: 2022,
    type: "sprint",
    wikiTitle: "Sydney_McLaughlin-Levrone",
    ytQuery: "Sydney McLaughlin-Levrone 50.68 400m hurdles world record World Championships 2022",
    flavor: "McLaughlin-Levrone has broken this record six times. She runs 400m with 10 hurdles at a pace that would beat most women's flat 400m races.",
    vizData: {
      wrSpeedMph: 17.67,
      timingFact: "In 50 seconds: half a minute, two flights of stairs, one slow elevator ride — or Sydney McLaughlin-Levrone running a full lap with 10 barriers, faster than most can run without them.",
      comparisons: [
        { label: "WR McLaughlin", speedMph: 17.67, color: "wr" },
        { label: "Competitive hurdler", speedMph: 14.0, color: "ref" },
        { label: "Average 400m runner", speedMph: 11.5, color: "ref" },
      ]
    }
  },
  "3000msc_men": {
    event: "3000m Steeplechase", gender: "Men",
    record: "7:52.11", recordSeconds: 472.11,
    athlete: "Lamecha Girma", nation: "🇪🇹 Ethiopia", year: 2023,
    type: "pace",
    wikiTitle: "Lamecha_Girma",
    ytQuery: "Lamecha Girma 7:52 3000m steeplechase world record 2023 Paris",
    flavor: "The steeplechase has 28 hurdles and 7 water jumps. Girma clears all 35 obstacles at a pace most runners can't hold on a flat track.",
    vizData: {
      distanceM: 3000, paceSeconds: 157.4, avgPaceMph: 14.17,
      equivalent: "Nearly 2 miles at 4:14/mile, while jumping walls and landing in water pits along the way.",
      timingFact: "7 minutes 52 seconds: microwave popcorn time — while Girma runs 3 kilometers, clears 35 obstacles, and soaks his shoes in a water trap. Multiple times."
    }
  },
  "3000msc_women": {
    event: "3000m Steeplechase", gender: "Women",
    record: "8:44.32", recordSeconds: 524.32,
    athlete: "Beatrice Chepkoech", nation: "🇰🇪 Kenya", year: 2018,
    type: "pace",
    wikiTitle: "Beatrice_Chepkoech",
    ytQuery: "Beatrice Chepkoech 8:44 steeplechase",
    flavor: "Chepkoech missed a water jump early — costing herself precious time — and still shattered the world record by six seconds. Supernatural.",
    vizData: {
      distanceM: 3000, paceSeconds: 174.8, avgPaceMph: 12.76,
      equivalent: "3 kilometers with 35 obstacles in under 9 minutes — even after making a navigational error.",
      timingFact: "8 minutes 44 seconds: a long shower, one song and a half — or Chepkoech running 3km, clearing 35 barriers soaking wet, having skipped a water jump, still setting the WR."
    }
  },

  // ── JUMPS ───────────────────────────────────────────────
  "high_jump_men": {
    event: "High Jump", gender: "Men",
    record: "2.45m (8′ 0.4″)", recordMeters: 2.45,
    athlete: "Javier Sotomayor", nation: "🇨🇺 Cuba", year: 1993,
    type: "height",
    wikiTitle: "Javier_Sotomayor",
    ytQuery: "Javier Sotomayor 2.45m high jump world record 1993 official video",
    flavor: "2.45 meters — higher than a regulation basketball hoop backboard. Sotomayor cleared it with room to spare.",
    vizData: {
      recordM: 2.45,
      refs: [
        { label: "NBA Rim", val: 3.05, icon: "🏀" },
        { label: "WR Sotomayor", val: 2.45, icon: "🥇" },
        { label: "Standard door", val: 2.03, icon: "🚪" },
        { label: "Average man", val: 1.77, icon: "🧍" },
        { label: "Average woman", val: 1.63, icon: "🧍‍♀️" },
      ]
    }
  },
  "high_jump_women": {
    event: "High Jump", gender: "Women",
    record: "2.09m (6′ 10.3″)", recordMeters: 2.09,
    athlete: "Stefka Kostadinova", nation: "🇧🇬 Bulgaria", year: 1987,
    type: "height",
    wikiTitle: "Stefka_Kostadinova",
    ytQuery: "W High Jump - Stefka Kostadinova (Bulgaria) - 2.09m - Rome (Italy) - 1987 - World Record records!",
    flavor: "Nearly 40 years old, this record survived the entire modern era. Kostadinova jumped nearly a foot higher than herself.",
    vizData: {
      recordM: 2.09,
      refs: [
        { label: "NBA Rim", val: 3.05, icon: "🏀" },
        { label: "WR Kostadinova", val: 2.09, icon: "🥇" },
        { label: "Standard door", val: 2.03, icon: "🚪" },
        { label: "Average man", val: 1.77, icon: "🧍" },
        { label: "Average woman", val: 1.63, icon: "🧍‍♀️" },
      ]
    }
  },
  "long_jump_men": {
    event: "Long Jump", gender: "Men",
    record: "8.95m (29′ 4.4″)", recordMeters: 8.95,
    athlete: "Mike Powell", nation: "🇺🇸 USA", year: 1991,
    type: "distance_jump",
    wikiTitle: "Mike_Powell_(athlete)",
    ytQuery: "mike powell long jump",
    flavor: "Powell finally broke Bob Beamon's legendary 1968 record — which had stood for 23 years. He launched himself nearly 9 meters through the air.",
    vizData: {
      recordM: 8.95,
      comparisons: [
        { label: "WR Powell (8.95m)", val: 8.95, emoji: "🥇" },
        { label: "City bus width (8.2m)", val: 8.2, emoji: "🚌" },
        { label: "Giraffe height (5.5m)", val: 5.5, emoji: "🦒" },
        { label: "Beamon 1968 (8.90m)", val: 8.90, emoji: "⭐" },
        { label: "Sedan car length (4.7m)", val: 4.7, emoji: "🚗" },
      ]
    }
  },
  "long_jump_women": {
    event: "Long Jump", gender: "Women",
    record: "7.52m (24′ 8.1″)", recordMeters: 7.52,
    athlete: "Galina Chistyakova", nation: "🇷🇺 Soviet Union", year: 1988,
    type: "distance_jump",
    wikiTitle: "Galina_Chistyakova",
    ytQuery: "Galina Chistyakova 7.52m long jump world record 1988",
    flavor: "Chistyakova launched herself 7.52 meters — the length of a full-size SUV — in a single bound.",
    vizData: {
      recordM: 7.52,
      comparisons: [
        { label: "WR Chistyakova (7.52m)", val: 7.52, emoji: "🥇" },
        { label: "Large SUV (5.2m)", val: 5.2, emoji: "🚙" },
        { label: "Male lion (3m)", val: 3.0, emoji: "🦁" },
        { label: "King-size bed (2.13m)", val: 2.13, emoji: "🛏️" },
      ]
    }
  },
  "triple_jump_men": {
    event: "Triple Jump", gender: "Men",
    record: "18.29m (60′ 0.1″)", recordMeters: 18.29,
    athlete: "Jonathan Edwards", nation: "🇬🇧 Great Britain", year: 1995,
    type: "distance_jump",
    wikiTitle: "Jonathan_Edwards_(triple_jumper)",
    ytQuery: "Jonathan Edwards 18.29m triple jump",
    flavor: "18.29 meters — exactly 60 feet. Edwards also set the WR in the qualifying round the same day, in one of athletics' most extraordinary performances.",
    vizData: {
      recordM: 18.29,
      comparisons: [
        { label: "WR Edwards (18.29m)", val: 18.29, emoji: "🥇" },
        { label: "Bowling lane (18.29m)", val: 18.29, emoji: "🎳" },
        { label: "T-Rex length (12m)", val: 12.0, emoji: "🦖" },
        { label: "School bus (12m)", val: 12.0, emoji: "🚌" },
        { label: "Telephone pole (12m)", val: 12.0, emoji: "🪵" },
      ]
    }
  },
  "triple_jump_women": {
    event: "Triple Jump", gender: "Women",
    record: "15.74m (51′ 7.8″)", recordMeters: 15.74,
    athlete: "Inessa Kravets", nation: "🇺🇦 Ukraine", year: 1995,
    type: "distance_jump",
    wikiTitle: "Inessa_Kravets",
    ytQuery: "inessa kravets triple jump",
    flavor: "Same year as the men's WR. 1995 was extraordinary for triple jump. Kravets covered nearly 52 feet in three bounds.",
    vizData: {
      recordM: 15.74,
      comparisons: [
        { label: "WR Kravets (15.74m)", val: 15.74, emoji: "🥇" },
        { label: "School bus (12m)", val: 12.0, emoji: "🚌" },
        { label: "Pickup truck (5.8m)", val: 5.8, emoji: "🚙" },
        { label: "Crocodile (4.5m)", val: 4.5, emoji: "🐊" },
      ]
    }
  },
  "pole_vault_men": {
    event: "Pole Vault", gender: "Men",
    record: "6.24m (20′ 5.7″)", recordMeters: 6.24,
    athlete: "Armand Duplantis", nation: "🇸🇪 Sweden", year: 2024,
    type: "height",
    wikiTitle: "Armand_Duplantis",
    ytQuery: "Armand Duplantis pole vault world record",
    flavor: "\"Mondo\" Duplantis has broken the world record 9 times. He vaulted over 6.21+ meters — higher than the roof of a typical single-story house.",
    vizData: {
      recordM: 6.24,
      refs: [
        { label: "WR Duplantis", val: 6.24, icon: "🥇" },
        { label: "2-story house", val: 6.0, icon: "🏠" },
        { label: "Giraffe height", val: 5.8, icon: "🦒" },
        { label: "NBA Rim", val: 3.05, icon: "🏀" },
        { label: "Average man", val: 1.77, icon: "🧍" },
      ]
    }
  },
  "pole_vault_women": {
    event: "Pole Vault", gender: "Women",
    record: "5.26m (17′ 3.1″)", recordMeters: 5.26,
    athlete: "Yelena Isinbayeva", nation: "🇷🇺 Russia", year: 2009,
    type: "height",
    wikiTitle: "Yelena_Isinbayeva",
    ytQuery: "Yelena Isinbayeva pole vault wr",
    flavor: "Isinbayeva broke the world record 28 times during her career. She essentially invented the modern women's pole vault from scratch.",
    vizData: {
      recordM: 5.26,
      refs: [
        { label: "WR Isinbayeva", val: 5.26, icon: "🥇" },
        { label: "Single-story roof", val: 4.5, icon: "🏠" },
        { label: "Giraffe height", val: 5.8, icon: "🦒" },
        { label: "NBA Rim", val: 3.05, icon: "🏀" },
        { label: "Average woman", val: 1.63, icon: "🧍‍♀️" },
      ]
    }
  },

  // ── THROWS ─────────────────────────────────────────────
  "shot_put_men": {
    event: "Shot Put", gender: "Men",
    record: "23.37m (76′ 8.2″)", recordMeters: 23.37,
    athlete: "Ryan Crouser", nation: "🇺🇸 USA", year: 2023,
    type: "distance_throw",
    wikiTitle: "Ryan_Crouser",
    ytQuery: "Ryan Crouser shot put wr nbc",
    flavor: "Crouser threw a 16-pound metal ball 76 feet 8 inches — nearly the width of a basketball court — with a single hand.",
    vizData: {
      recordM: 23.37,
      implementKg: 7.26, implementLbs: 16.0, implementDesc: "16 lb solid iron ball",
      weightComparisons: [
        { label: "Shot put (7.26 kg / 16 lb)", val: 7.26, emoji: "⚫" },
        { label: "Bowling ball avg (7.0 kg)", val: 7.0, emoji: "🎳" },
        { label: "House cat (4.5 kg)", val: 4.5, emoji: "🐈" },
        { label: "Newborn baby (3.5 kg)", val: 3.5, emoji: "👶" },
        { label: "Laptop (1.5 kg)", val: 1.5, emoji: "💻" },
      ],
      comparisons: [
        { label: "WR Crouser (23.37m)", val: 23.37, emoji: "🥇" },
        { label: "Bowling lane (18.3m)", val: 18.29, emoji: "🎳" },
        { label: "Basketball court width (15.2m)", val: 15.24, emoji: "🏀" },
        { label: "School bus (12m)", val: 12.0, emoji: "🚌" },
      ]
    }
  },
  "shot_put_women": {
    event: "Shot Put", gender: "Women",
    record: "22.63m (74′ 3.1″)", recordMeters: 22.63,
    athlete: "Natalya Lisovskaya", nation: "🇷🇺 Soviet Union", year: 1987,
    type: "distance_throw",
    wikiTitle: "Natalya_Lisovskaya",
    ytQuery: "Natalya Lisovskaya shot put",
    flavor: "Lisovskaya threw a 4kg ball 74 feet in 1987 — a record that has lasted nearly 40 years.",
    vizData: {
      recordM: 22.63,
      implementKg: 4.0, implementLbs: 8.82, implementDesc: "8.8 lb solid iron ball",
      weightComparisons: [
        { label: "Shot put (4.0 kg / 8.8 lb)", val: 4.0, emoji: "⚫" },
        { label: "House cat (4.5 kg)", val: 4.5, emoji: "🐈" },
        { label: "Newborn baby (3.5 kg)", val: 3.5, emoji: "👶" },
        { label: "Bag of flour (2.3 kg)", val: 2.3, emoji: "🌾" },
        { label: "Laptop (1.5 kg)", val: 1.5, emoji: "💻" },
      ],
      comparisons: [
        { label: "WR Lisovskaya (22.63m)", val: 22.63, emoji: "🥇" },
        { label: "Bowling lane (18.3m)", val: 18.29, emoji: "🎳" },
        { label: "Basketball court width (15.2m)", val: 15.24, emoji: "🏀" },
        { label: "School bus (12m)", val: 12.0, emoji: "🚌" },
      ]
    }
  },
  "discus_men": {
    event: "Discus Throw", gender: "Men",
    record: "74.08m (243′ 0.4″)", recordMeters: 74.08,
    athlete: "Jürgen Schult", nation: "🇩🇪 East Germany", year: 1986,
    type: "distance_throw",
    wikiTitle: "Jürgen_Schult",
    ytQuery: "Jurgen Schult discus",
    flavor: "74 meters with a 2kg disc — almost a football field's length. A record standing for nearly 40 years.",
    vizData: {
      recordM: 74.08,
      implementKg: 2.0, implementLbs: 4.41, implementDesc: "4.4 lb aerodynamic disc",
      weightComparisons: [
        { label: "Discus (2.0 kg / 4.4 lb)", val: 2.0, emoji: "🥏" },
        { label: "Can of paint (3.8 kg)", val: 3.8, emoji: "🪣" },
        { label: "Loaf of bread (0.9 kg)", val: 0.9, emoji: "🍞" },
        { label: "Laptop (1.5 kg)", val: 1.5, emoji: "💻" },
        { label: "Bag of sugar (1 kg)", val: 1.0, emoji: "🍬" },
      ],
      comparisons: [
        { label: "WR Schult (74.08m)", val: 74.08, emoji: "🥇" },
        { label: "Football field (91.4m)", val: 91.44, emoji: "🏈" },
        { label: "Olympic pool (50m)", val: 50.0, emoji: "🏊" },
        { label: "Blue whale (30m)", val: 30.0, emoji: "🐋" },
      ]
    }
  },
  "discus_women": {
    event: "Discus Throw", gender: "Women",
    record: "76.80m (251′ 11.9″)", recordMeters: 76.80,
    athlete: "Gabriele Reinsch", nation: "🇩🇪 East Germany", year: 1988,
    type: "distance_throw",
    wikiTitle: "Gabriele_Reinsch",
    ytQuery: "Gabriele Reinsch discus",
    flavor: "The women's discus WR is longer than the men's — one of track's great quirks. A 1kg disc thrown nearly 252 feet in 1988.",
    vizData: {
      recordM: 76.80,
      implementKg: 1.0, implementLbs: 2.2, implementDesc: "2.2 lb aerodynamic disc",
      weightComparisons: [
        { label: "Women's discus (1.0 kg / 2.2 lb)", val: 1.0, emoji: "🥏" },
        { label: "Bag of sugar (1 kg)", val: 1.0, emoji: "🍬" },
        { label: "Loaf of bread (0.9 kg)", val: 0.9, emoji: "🍞" },
        { label: "Water bottle (0.5 kg)", val: 0.5, emoji: "💧" },
        { label: "Smartphone (0.2 kg)", val: 0.2, emoji: "📱" },
      ],
      comparisons: [
        { label: "WR Reinsch (76.80m)", val: 76.80, emoji: "🥇" },
        { label: "Football field (91.4m)", val: 91.44, emoji: "🏈" },
        { label: "Olympic pool (50m)", val: 50.0, emoji: "🏊" },
        { label: "Blue whale (30m)", val: 30.0, emoji: "🐋" },
      ]
    }
  },
  "hammer_men": {
    event: "Hammer Throw", gender: "Men",
    record: "86.74m (284′ 7″)", recordMeters: 86.74,
    athlete: "Yuriy Sedykh", nation: "🇷🇺 Soviet Union", year: 1986,
    type: "distance_throw",
    wikiTitle: "Yuriy_Sedykh",
    ytQuery: "Yuriy Sedykh hammer",
    flavor: "86 meters with a 16-pound ball on a wire. Sedykh spun himself into a blur and launched it nearly a full football field. Record standing for 40 years.",
    vizData: {
      recordM: 86.74,
      implementKg: 7.26, implementLbs: 16.0, implementDesc: "16 lb iron ball on steel wire",
      weightComparisons: [
        { label: "Hammer (7.26 kg / 16 lb)", val: 7.26, emoji: "🔨" },
        { label: "Bowling ball avg (7.0 kg)", val: 7.0, emoji: "🎳" },
        { label: "Car tire (10 kg)", val: 10.0, emoji: "🚗" },
        { label: "House cat (4.5 kg)", val: 4.5, emoji: "🐈" },
        { label: "Newborn baby (3.5 kg)", val: 3.5, emoji: "👶" },
      ],
      comparisons: [
        { label: "WR Sedykh (86.74m)", val: 86.74, emoji: "🥇" },
        { label: "Football field (91.4m)", val: 91.44, emoji: "🏈" },
        { label: "Olympic pool (50m)", val: 50.0, emoji: "🏊" },
        { label: "Statue of Liberty (46m)", val: 46.0, emoji: "🗽" },
      ]
    }
  },
  "hammer_women": {
    event: "Hammer Throw", gender: "Women",
    record: "82.98m (272′ 3″)", recordMeters: 82.98,
    athlete: "Anita Włodarczyk", nation: "🇵🇱 Poland", year: 2016,
    type: "distance_throw",
    wikiTitle: "Anita_Włodarczyk",
    ytQuery: "Anita Wlodarczyk hammer",
    flavor: "Włodarczyk is the greatest hammer thrower of all time — 8 world records, 3 Olympic golds. The 2016 Warsaw throw was otherworldly.",
    vizData: {
      recordM: 82.98,
      implementKg: 4.0, implementLbs: 8.82, implementDesc: "8.8 lb iron ball on steel wire",
      weightComparisons: [
        { label: "Women's hammer (4.0 kg / 8.8 lb)", val: 4.0, emoji: "🔨" },
        { label: "House cat (4.5 kg)", val: 4.5, emoji: "🐈" },
        { label: "Newborn baby (3.5 kg)", val: 3.5, emoji: "👶" },
        { label: "Bag of flour (2.3 kg)", val: 2.3, emoji: "🌾" },
        { label: "Laptop (1.5 kg)", val: 1.5, emoji: "💻" },
      ],
      comparisons: [
        { label: "WR Włodarczyk (82.98m)", val: 82.98, emoji: "🥇" },
        { label: "Football field (91.4m)", val: 91.44, emoji: "🏈" },
        { label: "Olympic pool (50m)", val: 50.0, emoji: "🏊" },
        { label: "Statue of Liberty (46m)", val: 46.0, emoji: "🗽" },
      ]
    }
  },
  "javelin_men": {
    event: "Javelin Throw", gender: "Men",
    record: "98.48m (323′ 1.2″)", recordMeters: 98.48,
    athlete: "Jan Železný", nation: "🇨🇿 Czech Republic", year: 1996,
    type: "distance_throw",
    wikiTitle: "Jan_Železný",
    ytQuery: "Jan Zelezny javelin",
    flavor: "Nearly 100 meters. Železný threw a spear almost the full length of a football field. Rules were changed in 1986 to shorten distances, and he nearly hit 100m anyway.",
    vizData: {
      recordM: 98.48,
      implementKg: 0.8, implementLbs: 1.76, implementDesc: "1.76 lb aerodynamic spear",
      weightComparisons: [
        { label: "Javelin (0.8 kg / 1.76 lb)", val: 0.8, emoji: "🏹" },
        { label: "Loaf of bread (0.9 kg)", val: 0.9, emoji: "🍞" },
        { label: "Water bottle (0.5 kg)", val: 0.5, emoji: "💧" },
        { label: "Bag of sugar (1 kg)", val: 1.0, emoji: "🍬" },
        { label: "Smartphone (0.2 kg)", val: 0.2, emoji: "📱" },
      ],
      comparisons: [
        { label: "WR Železný (98.48m)", val: 98.48, emoji: "🥇" },
        { label: "Football field + zones (109m)", val: 109.0, emoji: "🏈" },
        { label: "Olympic pool (50m)", val: 50.0, emoji: "🏊" },
        { label: "Statue of Liberty (46m)", val: 46.0, emoji: "🗽" },
      ]
    }
  },
  "javelin_women": {
    event: "Javelin Throw", gender: "Women",
    record: "72.28m (237′ 1.8″)", recordMeters: 72.28,
    athlete: "Barbora Špotáková", nation: "🇨🇿 Czech Republic", year: 2008,
    type: "distance_throw",
    wikiTitle: "Barbora_Špotáková",
    ytQuery: "Barbora Spotakova javelin",
    flavor: "72 meters — longer than many people can kick a football. Špotáková launched a 600g spear like it was made of air.",
    vizData: {
      recordM: 72.28,
      implementKg: 0.6, implementLbs: 1.32, implementDesc: "1.32 lb aerodynamic spear",
      weightComparisons: [
        { label: "Women's javelin (0.6 kg / 1.32 lb)", val: 0.6, emoji: "🏹" },
        { label: "Can of soda (0.37 kg)", val: 0.37, emoji: "🥤" },
        { label: "Smartphone (0.2 kg)", val: 0.2, emoji: "📱" },
        { label: "Water bottle (0.5 kg)", val: 0.5, emoji: "💧" },
        { label: "Laptop (1.5 kg)", val: 1.5, emoji: "💻" },
      ],
      comparisons: [
        { label: "WR Špotáková (72.28m)", val: 72.28, emoji: "🥇" },
        { label: "Olympic pool (50m)", val: 50.0, emoji: "🏊" },
        { label: "Football field width (48.8m)", val: 48.8, emoji: "🏈" },
        { label: "Statue of Liberty (46m)", val: 46.0, emoji: "🗽" },
      ]
    }
  },

  // ── REACTION TIME ─────────────────────────────────────
  "reaction_time": {
    event: "100m Start — Fastest Reaction Ever Recorded", gender: "Open",
    record: "0.099s (DQ — false start)", recordSeconds: 0.099,
    athlete: "Devon Allen", nation: "🇺🇸 USA", year: 2022,
    type: "reaction",
    wikiTitle: "Devon_Allen",
    ytQuery: "Devon Allen's controversial .001 false start ends his World title dreams before final | NBC Sports",
    flavor: "Allen reacted in 0.099 seconds — one millisecond under the 0.100s IAAF legal threshold. Disqualified. He may have the fastest human nervous system ever measured, and it cost him a world title.",
    vizData: {
      wrMs: 99,
      legalLimitMs: 100,
      avgHumanMs: 250,
      trainedAthleteMs: 150,
    }
  }
};

/* ============================================================
   API #1: WIKIPEDIA REST API
   https://en.wikipedia.org/api/rest_v1/page/summary/{title}
   ============================================================ */
async function fetchWikiSummary(wikiTitle) {
  const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(wikiTitle)}`;
  const resp = await fetch(url, { headers: { Accept: "application/json" } });
  if (!resp.ok) throw new Error(`Wikipedia ${resp.status}`);
  const d = await resp.json();
  return {
    extract: d.extract || "",
    thumbnail: d.thumbnail?.source || null,
    description: d.description || "",
    pageUrl: d.content_urls?.desktop?.page || `https://en.wikipedia.org/wiki/${wikiTitle}`,
  };
}

/* ============================================================
   API #2: YOUTUBE DATA API v3
   https://www.googleapis.com/youtube/v3/search
   ============================================================ */
async function fetchYouTubeVideo(query) {
  const cleanQuery = query + ' -"shorts" -"edit" -"tiktok"';
  const params = new URLSearchParams({
    part: "snippet", q: cleanQuery, type: "video", maxResults: 1, key: YT_API_KEY, videoEmbedded: true, videoSyndicated: true
  });
  const resp = await fetch(`https://www.googleapis.com/youtube/v3/search?${params}`);
  if (!resp.ok) throw new Error(`YouTube ${resp.status}`);
  const d = await resp.json();
  if (!d.items?.length) throw new Error("No video found");
  return {
    videoId: d.items[0].id.videoId,
    title: d.items[0].snippet.title,
    channel: d.items[0].snippet.channelTitle,
  };
}

/* ============================================================
   COMBINED FETCH — Wikipedia + YouTube in parallel
   ============================================================ */
async function fetchEventData(key) {
  const base = EVENTS[key];
  if (!base) throw new Error(`Unknown event: ${key}`);
  let ytPromise;
  if (base.ytVideoId) {
    ytPromise = Promise.resolve({
      videoId: base.ytVideoId,
      title: `${base.athlete} - ${base.event} World Record`,
      channel: "Curated Archive"
    });
  } else {
    ytPromise = fetchYouTubeVideo(base.ytQuery);
  }
  const [wiki, yt] = await Promise.allSettled([
    fetchWikiSummary(base.wikiTitle),
    ytPromise
  ]);
  return {
    ...base,
    wiki: wiki.status === "fulfilled" ? wiki.value : null,
    wikiError: wiki.status === "rejected" ? wiki.reason?.message : null,
    yt: yt.status === "fulfilled" ? yt.value : null,
    ytError: yt.status === "rejected" ? yt.reason?.message : null,
  };
}

/* ============================================================
   UTILITIES
   ============================================================ */
function show(el) { el.hidden = false; }
function hide(el) { el.hidden = true; }
function formatDist(m) { return m >= 1000 ? `${(m/1000).toFixed(2)} km` : `${m.toFixed(2)} m`; }

/* ============================================================
   RENDER: RECORD CARD + WIKIPEDIA BIO
   ============================================================ */
function renderRecordCard(data) {
  document.getElementById("record-gender").textContent = data.gender;
  document.getElementById("record-event-name").textContent = data.event;
  document.getElementById("record-value").textContent = data.record || `${data.recordMeters}m`;
  document.getElementById("record-athlete").textContent = data.athlete;
  document.getElementById("record-nation").textContent = data.nation;
  document.getElementById("record-year").textContent = data.year;
  document.getElementById("record-flavor").textContent = data.flavor;

  const wikiBox  = document.getElementById("wiki-bio-box");
  const wikiText = document.getElementById("wiki-bio-text");
  const wikiLink = document.getElementById("wiki-bio-link");
  const wikiImg  = document.getElementById("wiki-bio-img");

  if (data.wiki) {
    const sentences = data.wiki.extract.split(". ").slice(0, 3).join(". ") + ".";
    wikiText.textContent = sentences;
    wikiLink.href = data.wiki.pageUrl;
    if (data.wiki.thumbnail) {
      wikiImg.src = data.wiki.thumbnail;
      wikiImg.alt = `Photo of ${data.athlete}`;
      wikiImg.hidden = false;
    } else { wikiImg.hidden = true; }
    show(wikiBox);
  } else { hide(wikiBox); }
}

/* ============================================================
   RENDER: YOUTUBE EMBED
   ============================================================ */
function renderYouTube(data) {
  const ytSection   = document.getElementById("yt-section");
  const ytContainer = document.getElementById("yt-container");
  const ytErrEl     = document.getElementById("yt-error");
  ytContainer.innerHTML = "";
  hide(ytErrEl);

  if (data.yt) {
    const wrapper = document.createElement("div");
    wrapper.className = "yt-wrapper";
    const iframe = document.createElement("iframe");
    const originFrame = encodeURIComponent(window.location.origin)
    iframe.src = `https://www.youtube.com/embed/${data.yt.videoId}?rel=0&modestbranding=1&origin=${originFrame}`;
    iframe.title = data.yt.title;
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
    iframe.allowFullscreen = true;
    iframe.setAttribute("loading", "lazy");
    const meta = document.createElement("p");
    meta.className = "yt-meta";
    meta.innerHTML = `<span class="yt-label">📺 WATCH THE RECORD</span> <em>${data.yt.title}</em> <span class="yt-channel">— ${data.yt.channel}</span>`;
    wrapper.appendChild(iframe);
    wrapper.appendChild(meta);
    ytContainer.appendChild(wrapper);
  } else {
    ytErrEl.textContent = `⚠️ Video unavailable: ${data.ytError || "YouTube API error"}. Try searching "${data.ytQuery}" on YouTube.`;
    show(ytErrEl);
  }
  show(ytSection);
}

/* ============================================================
   RENDER: VISUALIZATIONS  (dispatch by type)
   ============================================================ */
function renderViz(data) {
  const container = document.getElementById("viz-container");
  const titleEl   = document.getElementById("viz-title");
  container.innerHTML = "";
  const titles = { sprint:"Speed & Time In Perspective", pace:"Pace In Perspective", height:"Height Comparison", distance_jump:"Distance Comparison", distance_throw:"Distance & Implement Weight", reaction:"Can You Match Devon Allen's Reaction?" };
  titleEl.textContent = titles[data.type] || "In Perspective";
  switch (data.type) {
    case "sprint":         renderSprintViz(container, data);   break;
    case "pace":           renderPaceViz(container, data);     break;
    case "height":         renderHeightViz(container, data);   break;
    case "distance_jump":  renderDistViz(container, data);     break;
    case "distance_throw": renderThrowViz(container, data);    break;
    case "reaction":       renderReactionViz(container, data); break;
  }
}

/* ── Sprint ─────────────────────────────────────────────── */
function renderSprintViz(container, data) {
  const { comparisons, timingFact, wrSpeedMph } = data.vizData;
  const wrap = document.createElement("div");
  wrap.className = "track-viz";

  // Timing fact
  const fc = document.createElement("div");
  fc.className = "timing-fact-card";
  fc.innerHTML = `<span class="timing-fact-time">⏱ ${data.recordSeconds}s</span><span class="timing-fact-text">${timingFact}</span>`;
  wrap.appendChild(fc);

  // Bars
  const maxMph = 70; // cheetah is ceiling
  const lbl = document.createElement("div");
  lbl.className = "track-row-label";
  lbl.style.marginTop = "1.2rem";
  lbl.textContent = "Top speed comparison (mph)";
  wrap.appendChild(lbl);

  [...comparisons, { label: "🐆 Cheetah (for scale)", speedMph: 70, color: "ref" }].forEach((c, i) => {
    const rw = document.createElement("div");
    rw.style.marginBottom = "0.5rem";
    const rl = document.createElement("div");
    rl.className = "track-row-label";
    rl.textContent = `${c.label} — ${c.speedMph.toFixed(1)} mph`;
    const bw = document.createElement("div");
    bw.className = "track-bar-wrap";
    const b = document.createElement("div");
    b.className = `track-bar ${c.color}`;
    b.style.width = "0%";
    b.textContent = `${c.speedMph.toFixed(1)} mph`;
    if (c.color === "ref" && i >= comparisons.length) {
      b.style.cssText += "background:var(--surface2);color:var(--text-muted);border:1px solid #555;";
    }
    bw.appendChild(b);
    rw.appendChild(rl);
    rw.appendChild(bw);
    wrap.appendChild(rw);
    requestAnimationFrame(() => setTimeout(() => { b.style.width = `${(c.speedMph / maxMph) * 100}%`; }, 100 + i * 70));
  });

  container.appendChild(wrap);
}

/* ── Pace ──────────────────────────────────────────────── */
function renderPaceViz(container, data) {
  const { distanceM, paceSeconds, avgPaceMph, equivalent, timingFact } = data.vizData;
  const wrap = document.createElement("div");
  wrap.className = "pace-viz";

  const fc = document.createElement("div");
  fc.className = "timing-fact-card";
  fc.innerHTML = `<span class="timing-fact-time">⏱</span><span class="timing-fact-text">${timingFact}</span>`;
  wrap.appendChild(fc);

  const cards = document.createElement("div");
  cards.className = "pace-cards";
  const pacePerMileSec = (data.recordSeconds / distanceM) * 1609.34;
  const pmMin = Math.floor(pacePerMileSec / 60);
  const pmSec = Math.round(pacePerMileSec % 60).toString().padStart(2, "0");

  [
    { label: "Avg speed", val: `${avgPaceMph.toFixed(2)} mph`, sub: "miles per hour" },
    { label: "Avg pace", val: `${pmMin}:${pmSec}/mi`, sub: "per mile" },
    { label: "Distance", val: formatDist(distanceM), sub: `${(distanceM/400).toFixed(1)} track laps` },
    { label: "Avg per lap", val: `${(data.recordSeconds / (distanceM/400)).toFixed(1)}s`, sub: "per 400m lap" },
  ].forEach(cd => {
    const card = document.createElement("div");
    card.className = "pace-card";
    card.innerHTML = `<span class="pace-card-label">${cd.label}</span><span class="pace-card-val">${cd.val}</span><span class="pace-card-sub">${cd.sub}</span>`;
    cards.appendChild(card);
  });
  wrap.appendChild(cards);

  if (equivalent) {
    const blurb = document.createElement("p");
    blurb.style.cssText = "color:var(--text-muted);font-size:0.9rem;font-family:var(--font-serif);font-style:italic;line-height:1.7;border-left:2px solid var(--accent);padding-left:1rem;margin-top:1rem;";
    blurb.textContent = equivalent;
    wrap.appendChild(blurb);
  }

  const speeds = [
    { label: `WR pace (${avgPaceMph.toFixed(1)} mph)`, speed: avgPaceMph, color: "wr" },
    { label: "Competitive club runner (9.0 mph)", speed: 9.0, color: "ref" },
    { label: "Average jogger (5.5 mph)", speed: 5.5, color: "ref" },
    { label: "Brisk walk (3.5 mph)", speed: 3.5, color: "ref" },
  ];
  const cl = document.createElement("div");
  cl.className = "track-row-label";
  cl.style.marginTop = "1.2rem";
  cl.textContent = "Pace comparison (mph)";
  wrap.appendChild(cl);

  const maxSp = avgPaceMph * 1.15;
  speeds.forEach((s, i) => {
    const rw = document.createElement("div");
    rw.style.marginBottom = "0.5rem";
    const rl = document.createElement("div");
    rl.className = "track-row-label";
    rl.textContent = s.label;
    const bw = document.createElement("div");
    bw.className = "track-bar-wrap";
    const b = document.createElement("div");
    b.className = `track-bar ${s.color}`;
    b.style.width = "0%";
    b.textContent = `${s.speed.toFixed(1)} mph`;
    bw.appendChild(b);
    rw.appendChild(rl);
    rw.appendChild(bw);
    wrap.appendChild(rw);
    requestAnimationFrame(() => setTimeout(() => { b.style.width = `${(s.speed / maxSp) * 100}%`; }, 100 + i * 70));
  });

  container.appendChild(wrap);
}

/* ── Height ────────────────────────────────────────────── */
function renderHeightViz(container, data) {
  const { recordM, refs } = data.vizData;
  const wrap = document.createElement("div");
  wrap.className = "height-viz";
  const maxH = Math.max(...refs.map(r => r.val)) * 1.1;
  const BH = 280;

  refs.forEach(ref => {
    const isWR = ref.label.includes("WR");
    const col = document.createElement("div");
    col.className = "height-column";
    const outer = document.createElement("div");
    outer.className = "height-bar-outer";
    outer.style.height = `${BH}px`;
    const fill = document.createElement("div");
    fill.className = `height-bar-fill${isWR ? "" : " ref"}`;
    fill.style.cssText = "height:0px;transition:height 1.2s cubic-bezier(0.16,1,0.3,1);";
    outer.appendChild(fill);
    const val = document.createElement("div");
    val.className = "height-val";
    val.style.color = isWR ? "var(--accent)" : "var(--text-muted)";
    val.textContent = `${ref.val.toFixed(2)}m`;
    const desc = document.createElement("div");
    desc.className = "height-desc";
    desc.textContent = `${ref.icon} ${ref.label}`;
    col.appendChild(outer); col.appendChild(val); col.appendChild(desc);
    wrap.appendChild(col);
    requestAnimationFrame(() => setTimeout(() => { fill.style.height = `${(ref.val/maxH)*BH}px`; }, 100));
  });

  container.appendChild(wrap);
  const note = document.createElement("p");
  note.style.cssText = "margin-top:1.5rem;color:var(--text-muted);font-size:0.75rem;font-family:var(--font-serif);font-style:italic;";
  note.textContent = `Gold bar = world record (${recordM}m). Heights shown to scale relative to each other.`;
  container.appendChild(note);
}

/* ── Jump distance ─────────────────────────────────────── */
function renderDistViz(container, data) {
  buildDistSVG(container, data.vizData.comparisons);
  addImperialCards(container, data.vizData.recordM);
}

/* ── Throw: distance + weight ──────────────────────────── */
function renderThrowViz(container, data) {
  const { recordM, comparisons, implementKg, implementLbs, implementDesc, weightComparisons } = data.vizData;
  buildDistSVG(container, comparisons);
  addImperialCards(container, recordM);

  const ws = document.createElement("div");
  ws.style.marginTop = "2rem";
  const wt = document.createElement("div");
  wt.className = "track-row-label";
  wt.style.marginBottom = "0.8rem";
  wt.innerHTML = `⚖️ THE IMPLEMENT — <strong style="color:var(--accent)">${implementDesc}</strong>`;
  ws.appendChild(wt);

  const wc = document.createElement("div");
  wc.className = "dist-comparisons";
  weightComparisons.forEach(w => {
    const card = document.createElement("div");
    card.className = "dist-card";
    const isMain = w.label.toLowerCase().startsWith(implementKg.toString());
    card.innerHTML = `
      <span class="dist-icon">${w.emoji}</span>
      <span class="dist-value" style="color:${isMain?'var(--accent)':'var(--text-muted)'}">${w.val} kg</span>
      <span class="dist-label">${(w.val*2.20462).toFixed(2)} lbs</span>
      <span class="dist-label" style="margin-top:0.2rem;font-size:0.6rem;">${w.label}</span>
    `;
    wc.appendChild(card);
  });
  ws.appendChild(wc);
  container.appendChild(ws);
}

function buildDistSVG(container, comparisons) {
  const maxVal = Math.max(...comparisons.map(c => c.val)) * 1.15;
  const W = 600, H = 20 + comparisons.length * 52;
  let svg = `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;" role="img" aria-label="Distance chart">`;
  comparisons.forEach((c, i) => {
    const y = 6 + i * 52;
    const bw = Math.max((c.val/maxVal)*(W-130), 4);
    const isWR = i === 0;
    const fill = isWR ? "#f0c040" : "#2a2a3a";
    const tf   = isWR ? "#0a0a0f" : "#8888aa";
    const sk   = isWR ? "none" : "#3a3a4a";
    svg += `<g>
      <rect x="0" y="${y}" width="${bw}" height="38" rx="2" fill="${fill}" stroke="${sk}" stroke-width="1">
        <animate attributeName="width" from="4" to="${bw}" dur="1.1s" begin="${0.05+i*0.09}s" fill="freeze" calcMode="spline" keySplines="0.16 1 0.3 1"/>
      </rect>
      <text x="8" y="${y+24}" font-family="DM Mono,monospace" font-size="11" fill="${tf}" dominant-baseline="middle">${c.emoji} ${c.label}</text>
    </g>`;
  });
  svg += `</svg>`;
  const d = document.createElement("div");
  d.innerHTML = svg;
  container.appendChild(d);
}

function addImperialCards(container, recordM) {
  const tot = Math.round(recordM * 39.3701);
  const ft = Math.floor(tot/12), inch = tot%12;
  const row = document.createElement("div");
  row.className = "dist-comparisons";
  row.style.marginTop = "1rem";
  [
    { label: "Meters", val: `${recordM.toFixed(2)}m` },
    { label: "Feet & Inches", val: `${ft}′ ${inch}″` },
    { label: "Centimeters", val: `${(recordM*100).toFixed(0)} cm` },
  ].forEach(item => {
    const card = document.createElement("div");
    card.className = "dist-card";
    card.innerHTML = `<span class="dist-value">${item.val}</span><span class="dist-label">${item.label}</span>`;
    row.appendChild(card);
  });
  container.appendChild(row);
}

/* ── Reaction time game ─────────────────────────────────── */
let RS = { phase:"idle", startTime:null, attempts:[], maxAttempts:5, timer:null };

function renderReactionViz(container, data) {
  const { wrMs, legalLimitMs, avgHumanMs, trainedAthleteMs } = data.vizData;
  const wrap = document.createElement("div");
  wrap.className = "reaction-viz";

  const info = document.createElement("div");
  info.className = "reaction-info";
  [
    { label: "Devon Allen's time", val: `${wrMs}ms` },
    { label: "IAAF legal minimum", val: `≥ ${legalLimitMs}ms` },
    { label: "Elite sprinter avg", val: `~${trainedAthleteMs}ms` },
    { label: "Average human", val: `~${avgHumanMs}ms` },
  ].forEach(item => {
    const box = document.createElement("div");
    box.className = "reaction-stat-box";
    box.innerHTML = `<span class="reaction-stat-label">${item.label}</span><span class="reaction-stat-val">${item.val}</span>`;
    info.appendChild(box);
  });
  wrap.appendChild(info);

  const instr = document.createElement("p");
  instr.style.cssText = "font-family:var(--font-serif);font-style:italic;color:var(--text-muted);font-size:0.9rem;line-height:1.6;text-align:center;margin-bottom:1rem;";
  instr.textContent = `When the box turns GREEN — click or tap instantly. 5 attempts. Allen reacted in ${wrMs}ms and got DQ'd for it.`;
  wrap.appendChild(instr);

  const game = document.createElement("div");
  game.className = "reaction-game";
  const pad = document.createElement("div");
  pad.className = "reaction-pad"; pad.id = "reaction-pad";
  pad.setAttribute("role","button"); pad.setAttribute("tabindex","0");
  pad.textContent = "CLICK TO START";

  const resultEl = document.createElement("div");
  resultEl.className = "reaction-result-display"; resultEl.id = "reaction-result-display";

  const attRow = document.createElement("div");
  attRow.className = "reaction-attempts"; attRow.id = "reaction-attempts";
  for (let i = 0; i < 5; i++) {
    const dot = document.createElement("div");
    dot.className = "attempt-dot"; dot.id = `attempt-dot-${i}`; dot.textContent = i+1;
    attRow.appendChild(dot);
  }

  const resetBtn = document.createElement("button");
  resetBtn.className = "reaction-reset-btn"; resetBtn.textContent = "RESET GAME";
  resetBtn.addEventListener("click", () => resetReaction(pad, resultEl, data.vizData));

  game.appendChild(pad); game.appendChild(resultEl); game.appendChild(attRow); game.appendChild(resetBtn);
  wrap.appendChild(game);
  container.appendChild(wrap);

  RS = { phase:"idle", startTime:null, attempts:[], maxAttempts:5, timer:null };
  pad.addEventListener("click",   () => handleClick(pad, resultEl, data.vizData));
  pad.addEventListener("keydown", e => { if (e.key===" "||e.key==="Enter") handleClick(pad, resultEl, data.vizData); });
}

function handleClick(pad, resultEl, vd) {
  if (RS.phase === "idle") {
    RS.phase = "wait";
    pad.className = "reaction-pad waiting";
    pad.textContent = "WAIT FOR GREEN…";
    RS.timer = setTimeout(() => {
      RS.phase = "ready"; RS.startTime = performance.now();
      pad.className = "reaction-pad go"; pad.textContent = "GO!!!";
    }, 1500 + Math.random() * 3000);
  } else if (RS.phase === "wait") {
    clearTimeout(RS.timer);
    RS.phase = "idle";
    pad.className = "reaction-pad early";
    pad.textContent = "⚡ FALSE START — click to retry";
    const dot = document.getElementById(`attempt-dot-${RS.attempts.length}`);
    if (dot) { dot.classList.add("early-dot"); dot.textContent = "!"; }
    RS.attempts.push(null);
    if (RS.attempts.length >= RS.maxAttempts) showFinalResults(pad, resultEl, vd);
  } else if (RS.phase === "ready") {
    const ms = Math.round(performance.now() - RS.startTime);
    RS.phase = "idle"; RS.attempts.push(ms);
    const dot = document.getElementById(`attempt-dot-${RS.attempts.length-1}`);
    if (dot) { dot.classList.add("done"); dot.textContent = ms; }
    pad.className = "reaction-pad result";
    pad.textContent = RS.attempts.length < RS.maxAttempts ? "Click to go again" : "All done!";
    let cmp = "";
    if (ms < vd.legalLimitMs)              cmp = "FALSE START, that's how Devon Allen got DQ'd from the 2022 Worlds! You probably guessed anyway...";
    else if (ms <= vd.legalLimitMs + 10)   cmp = "Wow we need you on our track team. I'll talk to Coach Ray.";
    else if (ms <= vd.trainedAthleteMs)    cmp = "Are you a sprinter? Nice job.";
    else if (ms <= vd.avgHumanMs)          cmp = "Pretty solid. Not bad, kiddo.";
    else                                   cmp = "Always room for improvement. Lock in.";
    resultEl.innerHTML = `<span class="big-time">${ms}ms</span><span class="result-label">YOUR REACTION TIME</span><p class="result-compare">${cmp}</p>`;
    if (RS.attempts.length >= RS.maxAttempts) setTimeout(() => showFinalResults(pad, resultEl, vd), 1500);
  }
}

function showFinalResults(pad, resultEl, vd) {
  const valid = RS.attempts.filter(a => a !== null);
  if (!valid.length) { resultEl.innerHTML = `<p class="result-compare">No valid attempts. Reset and try again!</p>`; return; }
  const best = Math.min(...valid);
  const avg  = Math.round(valid.reduce((a,b) => a+b,0)/valid.length);
  let medal = best < vd.legalLimitMs ? "🚨" : best <= vd.trainedAthleteMs ? "🌟" : best <= vd.avgHumanMs ? "👏" : "🏅";
  pad.className = "reaction-pad result"; pad.style.cursor = "default"; pad.textContent = "SESSION COMPLETE";
  resultEl.innerHTML = `<span class="big-time">${medal} ${best}ms</span><span class="result-label">BEST — avg: ${avg}ms</span><p class="result-compare">Allen: ${vd.wrMs}ms (DQ) · Legal min: ${vd.legalLimitMs}ms · Sprinter avg: ${vd.trainedAthleteMs}ms · You: ${best}ms</p>`;
}

function resetReaction(pad, resultEl) {
  clearTimeout(RS.timer);
  RS = { phase:"idle", startTime:null, attempts:[], maxAttempts:5, timer:null };
  pad.className = "reaction-pad"; pad.textContent = "CLICK TO START"; pad.style.cursor = "pointer";
  resultEl.innerHTML = "";
  for (let i = 0; i < 5; i++) {
    const dot = document.getElementById(`attempt-dot-${i}`);
    if (dot) { dot.className = "attempt-dot"; dot.textContent = i+1; }
  }
}

/* ============================================================
   MAIN CONTROLLER
   ============================================================ */
const eventSelect   = document.getElementById("event-select");
const recordSection = document.getElementById("record-section");
const vizSection    = document.getElementById("viz-section");
const ytSection     = document.getElementById("yt-section");
const loadingEl     = document.getElementById("loading");
const errorEl       = document.getElementById("error-msg");
const errorText     = document.getElementById("error-text");

// Hide old geo section
const geoSection = document.getElementById("geo-section");
if (geoSection) hide(geoSection);

eventSelect.addEventListener("change", async () => {
  const key = eventSelect.value;
  if (!key) return;
  hide(recordSection); hide(vizSection); hide(ytSection); hide(errorEl);
  show(loadingEl);

  try {
    const data = await fetchEventData(key);
    hide(loadingEl);
    renderRecordCard(data); show(recordSection);
    renderViz(data);        show(vizSection);
    renderYouTube(data);    // shows ytSection internally
    recordSection.scrollIntoView({ behavior: "smooth", block: "start" });
  } catch (err) {
    hide(loadingEl); show(errorEl);
    errorText.textContent = `Error: ${err.message}`;
    console.error(err);
  }
});
