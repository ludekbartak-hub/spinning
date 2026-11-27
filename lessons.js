// Lekce: úseky [od, do, název, pokyn, RPM, RPE, intenzita(e|m|h|s|c), extra]
// music: 'segments'   = každý úsek začíná novou skladbou (1. skladba playlistu = 1. úsek, …)
//        'continuous' = playlist hraje za sebou od začátku hodiny
//        pole [od, do, číslo skladby] = vlastní plán
// align: 'start' = skladba hraje od začátku a na konci úseku se utne
//        'end'   = skladba se pustí tak, aby dohrála přesně s koncem úseku
// Režim i zarovnání jde v aplikaci přepnout (Nastavení hudby); tady jsou jen výchozí hodnoty.
// Každý týden stačí vytvořit nový playlist se skladbami v pořadí úseků a vybrat ho v aplikaci.
window.LESSONS = [
{
  id: 'beat', name: 'Ride The Beat · 60 min (30 úseků)', playlistName: '',
  music: 'segments', align: 'start',
  segs: [
    ['00:00','02:30','Zahřátí','Lehká rovina, uvolni ramena','75–85','2–3','e'],
    ['02:30','05:00','Rozjeď tempo','Postupně přidávej odpor','80–95','3–4','e'],
    ['05:00','08:00','Kopec vsedě 1/3','Pevný odpor, kontrolovaný tlak do pedálů','60–72','6–7','h'],
    ['08:00','09:30','Mezivyjetí','Zlehči převod a zklidni dech','80–90','3–4','e'],
    ['09:30','12:30','Stojka 1/3','Stabilní trup, dost odporu; vsedě je OK','65–80','6–7','h'],
    ['12:30','14:00','Mezivyjetí','Povol odpor, všichni do sedla','80–90','3–4','e'],
    ['14:00','17:00','Vysoká kadence 1/3','30 s rychle / 30 s pohodově × 3','95–110 / 80–90','7–8 / 4','s',{iv:1}],
    ['17:00','20:00','Zotavení','Lehká rovina, doplnit dech a napít se','75–85','3–4','e'],
    ['20:00','23:00','Kopec vsedě 2/3','Pevný odpor, kontrolovaný tlak do pedálů','60–72','6–7','h'],
    ['23:00','24:30','Mezivyjetí','Zlehči převod a zklidni dech','80–90','3–4','e'],
    ['24:30','27:30','Stojka 2/3','Stabilní trup, dost odporu; vsedě je OK','65–80','6–7','h'],
    ['27:30','29:00','Mezivyjetí','Povol odpor, všichni do sedla','80–90','3–4','e'],
    ['29:00','32:00','Vysoká kadence 2/3','30 s rychle / 30 s pohodově × 3','95–110 / 80–90','7–8 / 4','s',{iv:1}],
    ['32:00','35:00','Zotavení','Lehká rovina, doplnit dech a napít se','75–85','3–4','e'],
    ['35:00','38:00','Kopec vsedě 3/3','Pevný odpor, kontrolovaný tlak do pedálů','60–68','7–8','h'],
    ['38:00','39:30','Mezivyjetí','Zlehči převod a zklidni dech','80–90','3–4','e'],
    ['39:30','42:30','Stojka 3/3','Stabilní trup, dost odporu; vsedě je OK','65–80','7–8','h'],
    ['42:30','44:00','Mezivyjetí','Povol odpor, všichni do sedla','80–90','3–4','e'],
    ['44:00','47:00','Vysoká kadence 3/3','30 s rychle / 30 s pohodově × 3','95–110 / 80–90','7–8 / 4','s',{iv:1}],
    ['47:00','50:00','Zotavení','Lehká rovina, doplnit dech a napít se','75–85','3–4','e'],
    ['50:00','51:00','Finále · příprava','Najdi pevný odpor, zahaj poslední blok','80–90','5','m'],
    ['51:00','51:30','Sprint 1/3','Rychle, ale technicky čistě','95–110','8–9','s'],
    ['51:30','52:30','Odpočinek','Zlehči, vydechni','75–85','3–4','e'],
    ['52:30','53:00','Sprint 2/3','Drž trup stabilní, bez poskakování','95–110','8–9','s'],
    ['53:00','54:00','Odpočinek','Zvolni, připrav poslední nástup','75–85','3–4','e'],
    ['54:00','54:30','Sprint 3/3','Posledních 30 sekund!','95–110','8–9','s'],
    ['54:30','55:00','Dojeď finále','Postupně zvolňuj','75–85','4–5','m'],
    ['55:00','57:00','Uklidnění 1/3','Zlehči odpor, zpomal dech','80–85','3','c'],
    ['57:00','58:30','Uklidnění 2/3','Pohodlné tempo, narovnej záda','70–80','2–3','c'],
    ['58:30','60:00','Dojezd a konec','Lehce šlapej, bezpečně zastav','60–70','1–2','c']
  ]
},
{
  id: 'strings', name: 'Ride With Strings · 22. 11.', playlistName: 'Cycling20261122',
  music: 'segments', align: 'end',
  segs: [
    ['00:00','02:28','Zahřátí','Zlehka, postupně nastav rytmus','70','—','e'],
    ['02:28','05:58','Zahřátí','Zlehka, postupně nastav rytmus','90–102','—','e'],
    ['05:58','08:42','Kolo 1 · Kopec vsedě','Dance / EDM','60','—','h'],
    ['08:42','12:18','Kolo 1 · Odpočinek','Dance / EDM','85–88','—','e'],
    ['12:18','15:00','Kolo 1 · Stojka','Dance / EDM','65','—','h'],
    ['15:00','17:57','Kolo 1 · Tempo','Dance / EDM','98','—','m'],
    ['17:57','20:55','Kolo 1 · Vyjetí','Dance / EDM','85–90','—','e'],
    ['20:55','26:15','Kolo 2 · Do kopce','Symfonický orchestr','60','—','h'],
    ['26:15','28:59','Kolo 2 · Orchestr','Symfonický orchestr','69–75','—','m'],
    ['28:59','33:13','Kolo 2 · Ve stoje','Symfonický orchestr','75–80','—','h'],
    ['33:13','35:52','Kolo 2 · Orchestr','Symfonický orchestr','65–75','—','m'],
    ['35:52','38:51','Kolo 2 · Rychlá rovina','BPM filmové hudby kolísá – drž pohodlný rytmus','100–103','—','s'],
    ['38:51','40:13','Kolo 2 · Rychlá rovina','BPM filmové hudby kolísá – drž pohodlný rytmus','103','—','s'],
    ['40:13','44:21','Kolo 3 · Kopec','Dance / EDM','62–63','—','h'],
    ['44:21','48:12','Kolo 3 · Vyjetí','Dance / EDM','85–87','—','e'],
    ['48:12','51:19','Kolo 3 · Stojka','Dance / EDM','66–67','—','h'],
    ['51:19','54:39','Kolo 3 · Rychlé finále','Dance / EDM','98','—','s'],
    ['54:39','60:00','Dojetí','Už jen zvolňujeme, bez další zátěže','80 → 60','—','c']
  ]
}
];
