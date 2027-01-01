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
  id: 'l20270103', name: 'Cesta časem · 3. 1. 2027 (28 úseků)', playlistName: 'Cycling20270103',
  music: 'segments', align: 'start',
  // Hudebně tématická hodina: rozjezd 70. léta (disco), 1. kolo 80. léta, 2. kolo 90. léta, 3. kolo 2000–dnes, dojezd nadčasovka.
  // Původní scénář tří kol (jako 6. 12.), kadence klidně rychlá, na konci 90 s vytočení laktátu.
  // Každá skladba startuje o pár vteřin dál (5. položka = start od vteřiny), aby se začínalo rovnou v rytmu.
  // tempa ověřena 1. 1. 2027 (karaoke-version, songbpm/Spotify, tunebat, klang.io, databáze BPM Univ. of Waterloo)
  songs: [
    // rozjezd – 70. léta
    ['Dancing Queen','ABBA',101,1,5],
    ["Stayin' Alive",'Bee Gees',104,1,3],
    // 1. kolo – 80. léta
    ["Livin' on a Prayer",'Bon Jovi',122,2,12],
    ['Wake Me Up Before You Go-Go','Wham!',82,1,3],
    ['Footloose','Kenny Loggins',174,2,2],
    ['Take On Me','a-ha',169,2,2],
    ['Another One Bites the Dust','Queen',110,2,3],
    ['Every Breath You Take','The Police',117,2,2],
    ['The Final Countdown','Europe',118,1,14],
    ["Don't Stop Believin'",'Journey',119,2,5],
    // 2. kolo – 90. léta
    ['Smells Like Teen Spirit','Nirvana',117,2,6],
    ['Wonderwall','Oasis',87,1,3],
    ['Basket Case','Green Day',175,2,15],
    ["Livin' la Vida Loca",'Ricky Martin',178,2,3],
    ['Jump Around','House of Pain',107,2,5],
    ['Zombie','The Cranberries',84,1,2],
    ['What Is Love','Haddaway',124,1,2],
    ['Bitter Sweet Symphony','The Verve',86,1,3],
    // 3. kolo – 2000 až dnes
    ['Radioactive','Imagine Dragons',136,2,8],
    ['Hey, Soul Sister','Train',97,1,2],
    ['Blinding Lights','The Weeknd',171,2,3],
    ['Umbrella','Rihanna',87,1,2],
    ['Stronger','Kanye West',104,2,2],
    ['Wake Me Up','Avicii',124,2,3],
    ["Don't Start Now",'Dua Lipa',124,1,2],
    ['Counting Stars','OneRepublic',122,2,3],
    // závěr
    ['Shut Up and Dance','WALK THE MOON',128,1,4],
    ['Nothing Else Matters','Metallica',0,1]
  ],
  // Builder: dvě náhradní skladby ke každému úseku ze stejné dekády (tempo 0 = neověřeno, ukáže se cílové RPM)
  alts: [
    [['Mamma Mia','ABBA',0,1],['September','Earth, Wind & Fire',0,1]],
    [['I Will Survive','Gloria Gaynor',0,1],['Le Freak','Chic',0,1]],
    [["Sweet Child O' Mine","Guns N' Roses",0,1],['Jump','Van Halen',0,1]],
    [['Girls Just Want to Have Fun','Cyndi Lauper',0,1],["Don't You (Forget About Me)",'Simple Minds',0,1]],
    [['Beat It','Michael Jackson',139,2],['You Give Love a Bad Name','Bon Jovi',0,1]],
    [['Billie Jean','Michael Jackson',117,2],['Sweet Dreams (Are Made of This)','Eurythmics',126,2]],
    [['We Will Rock You','Queen',0,1],['Pour Some Sugar on Me','Def Leppard',0,1]],
    [['Africa','Toto',0,1],['Tainted Love','Soft Cell',0,1]],
    [['Walking on Sunshine','Katrina and the Waves',0,1],['Maniac','Michael Sembello',0,1]],
    [['Careless Whisper','George Michael',0,1],['Time After Time','Cyndi Lauper',0,1]],
    [['Killing in the Name','Rage Against the Machine',0,1],['Song 2','Blur',0,1]],
    [["Don't Speak",'No Doubt',0,1],['Torn','Natalie Imbruglia',0,1]],
    [['Breathe','The Prodigy',0,1],['Everlong','Foo Fighters',0,1]],
    [['Macarena','Los del Río',0,1],['Barbie Girl','Aqua',0,1]],
    [['Insane in the Brain','Cypress Hill',0,1],['Come As You Are','Nirvana',0,1]],
    [['Wannabe','Spice Girls',110,2],['Losing My Religion','R.E.M.',0,1]],
    [['Rhythm Is a Dancer','SNAP!',0,1],['Blue (Da Ba Dee)','Eiffel 65',0,1]],
    [['Under the Bridge','Red Hot Chili Peppers',0,1],['Creep','Radiohead',0,1]],
    [['Uprising','Muse',0,1],['Somebody Told Me','The Killers',0,1]],
    [['Viva la Vida','Coldplay',0,1],['Valerie','Amy Winehouse',0,1]],
    [['Single Ladies (Put a Ring on It)','Beyoncé',0,1],['Pumped Up Kicks','Foster the People',0,1]],
    [['Rehab','Amy Winehouse',0,1],['Rude Boy','Rihanna',0,1]],
    [['Black Skinhead','Kanye West',0,1],['Lonely Boy','The Black Keys',0,1]],
    [['Hey Brother','Avicii',0,1],['Demons','Imagine Dragons',90,1]],
    [['Levels','Avicii',0,1],['Titanium','David Guetta',0,1]],
    [['Stay With Me','Sam Smith',0,1],['Someone Like You','Adele',0,1]],
    [['Physical','Dua Lipa',0,1],['Party Rock Anthem','LMFAO',0,1]],
    [['Imagine','John Lennon',0,1],['Hallelujah','Jeff Buckley',0,1]]
  ],
  // úchop: 1 = střed řídítek, 2 = široce na příčce, 3 = konce řídítek
  segs: [
    ['00:00','02:30','Zahřátí · 70. léta','Lehký odpor, rozhýbej nohy – disco start','100','2–3','e',{g:'1'}],
    ['02:30','05:00','Rozjetí · 70. léta','Přidej odpor, najdi rytmus hudby','104','3–4','e',{g:'1'}],
    // 1. kolo – 80. léta
    ['05:00','08:30','Kopec vsedě 1/3 · 80. léta','Těžký převod, šlapej silně na každou druhou dobu','61','6–7','h',{g:'2'}],
    ['08:30','10:00','Mezivyjetí','Zlehči, rychlejší nohy, dýchej','82','3–4','e',{g:'1'}],
    ['10:00','11:30','Dynamická stojka 1/3','Ze sedla, střední odpor, boky nad špičkou sedla, nohy „běží“','87','7','m',{g:'2'}],
    ['11:30','13:00','Mezivyjetí','Do sedla, povol odpor','84','3–4','e',{g:'1'}],
    ['13:00','15:30','Silová stojka 1/3','Velmi těžký odpor, extrémně pomalu – každý šlap do basy a bubnu','55','8','h',{g:'3'}],
    ['15:30','17:00','Mezivyjetí','Do sedla, uvolni ramena','59','3','e',{g:'1'}],
    ['17:00','19:30','Kadence 1/3','Lehčí odpor, co nejrychlejší nohy, klidný trup','118','7–8','s',{g:'1'}],
    ['19:30','21:00','Mezivyjetí a pití','Pomalu, napij se, dech dolů','60','2–3','e',{g:'1'}],
    // 2. kolo – 90. léta
    ['21:00','24:30','Kopec vsedě 2/3 · 90. léta','O kousek těžší než minule, drž rytmus','59','7','h',{g:'2'}],
    ['24:30','26:00','Mezivyjetí','Zlehči a roztoč nohy','87','3–4','e',{g:'1'}],
    ['26:00','27:30','Dynamická stojka 2/3','Ze sedla, rytmicky, trup stabilní','87','7','m',{g:'2'}],
    ['27:30','29:00','Mezivyjetí','Do sedla, povol odpor','89','3–4','e',{g:'1'}],
    ['29:00','31:30','Silová stojka 2/3','Nejpomalejší stojka – maximální odpor, šlap do těžkého beatu','54','8','h',{g:'3'}],
    ['31:30','33:00','Mezivyjetí','Do sedla, uvolni','84','3–4','e',{g:'1'}],
    ['33:00','35:30','Kadence 2/3','Rychle a plynule, střední odpor – eurodance tempo','124','8','s',{g:'1'}],
    ['35:30','37:00','Mezivyjetí a pití','Pomalé šlapání, napij se','86','2–3','e',{g:'1'}],
    // 3. kolo – 2000 až dnes
    ['37:00','40:30','Kopec vsedě 3/3 · 2000–dnes','Nejtěžší kopec – pomalu a silně','68','8','h',{g:'2'}],
    ['40:30','42:00','Mezivyjetí','Zlehči, nohy volně','97','3–4','e',{g:'1'}],
    ['42:00','43:30','Dynamická stojka 3/3','Ze sedla, nohy rychle do rytmu bubnů','86','8','m',{g:'2'}],
    ['43:30','45:00','Mezivyjetí','Do sedla, nadechni se','87','3–4','e',{g:'1'}],
    ['45:00','47:30','Silová stojka 3/3','Poslední silová stojka – plný odpor, pomalu do bubnu','52','9','h',{g:'3'}],
    ['47:30','49:00','Mezivyjetí','Do sedla, připrav se na finále','62','3','e',{g:'1'}],
    ['49:00','51:30','Kadence 3/3 – finále','Všechno, co zbývá – rychlé nohy, střední odpor','124','9','s',{g:'1'}],
    ['51:30','53:00','Mezivyjetí','Zvolni, dech dolů','61','3','e',{g:'1'}],
    // závěr
    ['53:00','54:30','Vytočení laktátu','Lehký odpor, maximálně rychlé plynulé točení – vyplach nohou','128','4–5','m',{g:'1'}],
    ['54:30','60:00','Dojezd a protažení','Zpomaluj, na konci bezpečně zastav a protáhni se','60','1','c',{g:'1'}]
  ]
},
{
  id: 'l20261227', name: 'Spal cukroví · 27. 12. 2026 (25 úseků)', playlistName: 'Cycling20261227',
  music: 'segments', align: 'start',
  // Povánoční restart: postupné stupňování (série +15 s), vrchol na konci – finálový kopec a jediná silová stojka.
  // Hudba na téma oheň a pálení + písně z českých pohádek (tempo 0 = neověřeno, ukáže se cílové RPM úseku).
  // tempa ověřena 26. 12. 2026 (karaoke-version, songbpm/Spotify, tunebat, databáze BPM Univ. of Waterloo)
  songs: [
    ['Burn','Ellie Goulding',87,1],
    ['Girl on Fire','Alicia Keys',93,1],
    ["We Didn't Start the Fire",'Billy Joel',146,2],
    ['Heat Waves','Glass Animals',81,1],
    ['Great Balls of Fire','Jerry Lee Lewis',160,2],
    ['Fireflies','Owl City',90,1],
    ['Set Fire to the Rain','Adele',108,1],
    ['Kdepak, ty ptáčku, hnízdo máš?','Karel Gott',0,1],
    ['Disco Inferno','The Trammps',129,2],
    ['Hot N Cold','Katy Perry',132,2],
    ['My Songs Know What You Did in the Dark (Light Em Up)','Fall Out Boy',152,2],
    ['Hot Stuff','Donna Summer',120,2],
    ['Ring of Fire','Johnny Cash',104,1],
    ['Tři oříšky','Iveta Bartošová',0,1],
    ['Firework','Katy Perry',124,2],
    ['Fireball','Pitbull',123,2],
    ['Sex on Fire','Kings of Leon',153,2],
    ['Firestarter','The Prodigy',141,2],
    ['Burning Down the House','Talking Heads',103,1],
    ['Znám jednu krásnou princeznu','Václav Neckář',0,1],
    ['Burning Love','Elvis Presley',144,2],
    ['Eye of the Tiger','Survivor',109,2],
    ['Burn It Down','Linkin Park',110,1],
    ['Happy New Year','ABBA',67,1],
    ['Tři oříšky pro Popelku (Motiv I.) - Úvod','Karel Svoboda',0,1]
  ],
  // Builder: dvě náhradní skladby ke každému úseku (část z minulých hodin)
  alts: [
    [['Sunflower','Post Malone',90,1],['Despacito','Luis Fonsi',89,1]],
    [['Shape of You','Ed Sheeran',96,1],['Dance Monkey','Tones And I',98,1]],
    [["Can't Hold Us",'Macklemore & Ryan Lewis',146,2],['Mr. Brightside','The Killers',148,2]],
    [['Thinking Out Loud','Ed Sheeran',79,1],['Ho Hey','The Lumineers',80,1]],
    [['Hey Ya!','Outkast',160,2],['Shake It Off','Taylor Swift',160,2]],
    [['Lose Yourself','Eminem',86,1],['Thunder','Imagine Dragons',168,2]],
    [["Can't Feel My Face",'The Weeknd',108,1],['Hells Bells','AC/DC',107,1]],
    [['Fire and Rain','James Taylor',0,1],['Light My Fire','The Doors',0,1]],
    [['Thunderstruck','AC/DC',134,2],['Pompeii','Bastille',128,2]],
    [['Fire Burning','Sean Kingston',123,2],['Sail','AWOLNATION',119,2]],
    [["Don't Stop Me Now",'Queen',156,2],['Feel It Still','Portugal. The Man',79,1]],
    [['Believer','Imagine Dragons',125,2],['Seven Nation Army','The White Stripes',124,2]],
    [['Riptide','Vance Joy',102,1],['Levitating','Dua Lipa',103,1]],
    [['Light My Fire','José Feliciano',0,1],["I'm on Fire",'Bruce Springsteen',0,1]],
    [['Enter Sandman','Metallica',123,2,54],['Hot Stuff','Kygo',0,1]],
    [['Get Lucky','Daft Punk',116,2],['Uptown Funk','Mark Ronson',115,2]],
    [['Happy','Pharrell Williams',160,2],["'Till I Collapse",'Eminem',171,2]],
    [['Dynamite','BTS',114,2],["CAN'T STOP THE FEELING!",'Justin Timberlake',113,2]],
    [['Rolling in the Deep','Adele',105,1],["Hips Don't Lie",'Shakira',100,1]],
    [['Perfect','Ed Sheeran',63,1],['Fix You','Coldplay',0,1]],
    [['Thunderstruck','AC/DC',134,2],['Mr. Brightside','The Killers',148,2]],
    [['Smoke on the Water','Deep Purple',114,2],['Fire','Kasabian',117,2]],
    [['Crazy In Love','Beyoncé',99,1],['Levitating','Dua Lipa',103,1]],
    [['Wish You Were Here','Pink Floyd',0,1],['Auld Lang Syne','Mairi Campbell',0,1]],
    [['Popelka prchá z plesu - Motiv II.','Karel Svoboda',0,1],['Kouzlo oříšků - Motiv I.+II.','Karel Svoboda',0,1]]
  ],
  // úchop: 1 = střed řídítek, 2 = široce na příčce, 3 = konce řídítek
  segs: [
    ['00:00','03:30','Zahřátí','Lehký odpor, rozhýbej nohy po svátcích; zkontroluj výšku sedla','85–90','2–3','e',{g:'1'}],
    ['03:30','07:00','Rozjetí','Postupně přidávej odpor, najdi rytmus hudby','93','3–4','e',{g:'1'}],
    ['07:00','10:30','Kopec vsedě 1/3','První kopec – střední až těžký převod, šlap do rytmu','73','6','h',{g:'2'}],
    ['10:30','12:00','Mezivyjetí','Zlehči, uvolni ramena, dýchej','81','3','e',{g:'1'}],
    ['12:00','13:45','Dynamická stojka 1/3','Ze sedla, střední odpor, boky nad špičkou sedla','80','7','m',{g:'2'}],
    ['13:45','15:15','Mezivyjetí','Do sedla, povol odpor','90','3','e',{g:'1'}],
    ['15:15','17:30','Kadence 1/3','Rychlé nohy, ale drž odpor, klidný trup','108','7–8','s',{g:'1'}],
    ['17:30','19:30','Mezivyjetí a pití','Pomalu, napij se – pohádková pauza','70–80','2–3','e',{g:'1'}],
    ['19:30','23:15','Kopec vsedě 2/3','O 15 s delší – těžší převod, silný šlap','65','7','h',{g:'2'}],
    ['23:15','24:45','Mezivyjetí','Zlehči a roztoč nohy','66','3','e',{g:'1'}],
    ['24:45','26:45','Dynamická stojka 2/3','Ze sedla, rytmicky, trup stabilní','76','7–8','m',{g:'2'}],
    ['26:45','28:15','Mezivyjetí','Do sedla, nadechni se','60','3','e',{g:'1'}],
    ['28:15','30:45','Kadence 2/3','Rychle a plynule, drž odpor – pal cukroví','104','8','s',{g:'1'}],
    ['30:45','32:45','Mezivyjetí a pití','Pomalé šlapání, napij se','70–80','2–3','e',{g:'1'}],
    ['32:45','36:45','Kopec vsedě 3/3','Nejdelší kopec – každou minutu přidej čtvrt otáčky','62','7–8','h',{g:'2'}],
    ['36:45','38:15','Mezivyjetí','Zlehči, nohy volně','62','3','e',{g:'1'}],
    ['38:15','40:30','Dynamická stojka 3/3','Ze sedla, nohy rychle do rytmu – vydrž','77','8','m',{g:'2'}],
    ['40:30','42:00','Mezivyjetí','Do sedla, připrav se na kadenci','71','3','e',{g:'1'}],
    ['42:00','44:45','Kadence 3/3','Poslední kadence – rychlé nohy, střední odpor','103','8','s',{g:'1'}],
    ['44:45','46:45','Mezivyjetí před finále','Pomalu, napij se, dech dolů – teď přijde vrchol','70–80','2–3','e',{g:'1'}],
    ['46:45','49:45','Finále: kopec vsedě','Vrchol hodiny – vsedě, každých 30 s přidej odpor','72','8','h',{g:'2'}],
    ['49:45','52:45','Finále: silová stojka','Ze sedla, plný odpor, pomalu – každý šlap do bubnu','55','9','h',{g:'3'}],
    ['52:45','54:15','Vytočení laktátu','Lehký odpor, vysoká plynulá kadence – vyplach nohou','100–110','4–5','m',{g:'1'}],
    ['54:15','56:30','Dojezd','Zpomaluj, povol odpor – šťastný nový rok','60–70','2','c',{g:'1'}],
    ['56:30','60:00','Protažení','Bezpečně zastav, slez z kola a protáhni se','—','1','c',{g:'1'}]
  ]
},
{
  id: 'l20261220', name: 'Vánoční jízda · 20. 12. 2026 (28 úseků)', playlistName: 'Cycling20261220',
  music: 'segments', align: 'start',
  // Vánoční hodina: stejná stavba jako 13. 12. (1. série nejdelší +15 s, 3. nejkratší −15 s).
  // Vánoční písně + koledy (Little Drummer Boy, Joy to the World, české koledy a Tichá noc).
  // skladby v pořadí úseků: [název, interpret, tempo BPM, dělitel, (start od vteřiny)]
  // tempo 0 = české písně bez ověřeného BPM → aplikace ukáže jen cílové RPM úseku
  // tempa ověřena 14. 12. 2026 (karaoke-version, hooktheory, BHF, databáze BPM Univ. of Waterloo, multitracks)
  songs: [
    ['Driving Home for Christmas','Chris Rea',90,1],
    ['Santa Tell Me','Ariana Grande',96,1],
    // série 1 (nejdelší)
    ["Thank God It's Christmas",'Queen',72,1],
    ['Wonderful Christmastime','Paul McCartney',95,1],
    ['Underneath the Tree','Kelly Clarkson',160,2],
    ['Feliz Navidad','José Feliciano',148,2],
    ["Do They Know It's Christmas?",'Band Aid',115,2],     // bicí Phil Collins
    ["It's Beginning to Look a Lot Like Christmas",'Michael Bublé',93,1],
    ['Last Christmas','Wham!',107,1],
    ['Vánoce, Vánoce přicházejí','Josef Zíma',0,1],
    // série 2
    ['Step Into Christmas','Elton John',141,2],
    ['All I Want for Christmas Is You','Mariah Carey',150,2],
    ['Mistletoe','Justin Bieber',162,2],
    ["Rockin' Around the Christmas Tree",'Brenda Lee',142,2],
    ['Jingle Bell Rock','Bobby Helms',120,2],
    ['Holly Jolly Christmas','Michael Bublé',151,2],
    ['Little Drummer Boy','for KING & COUNTRY',104,1],      // koleda s bubny
    ['Jsou svátky','Karel Gott',0,1],
    // série 3 (nejkratší)
    ['Merry Xmas Everybody','Slade',129,2],
    ['Sleigh Ride','The Ronettes',92,1],
    ['Run Rudolph Run','Chuck Berry',152,2],
    ['I Wish It Could Be Christmas Everyday','Wizzard',140,2],
    ['Joy to the World','Mariah Carey',120,2],              // koleda, gospel s bicími
    ['Wizards in Winter','Trans-Siberian Orchestra',148,2],
    ['Mele Kalikimaka','The Puppini Sisters',103,1],
    ["Santa Claus Is Comin' to Town",'Bruce Springsteen',134,2],
    // závěr
    ['Merry Christmas Everyone',"Shakin' Stevens",102,1],   // rolničky hned od začátku
    ['Tichá noc','Karel Gott',0,1]
  ],
  // Builder: ke každému úseku dvě náhradní skladby (stejný tvar jako songs; tempo 0 = neověřeno, ukáže se cílové RPM)
  // tempa alternativ jsou z databází BPM (karaoke-version, Univ. of Waterloo, Spotify data) – před hodinou si je poslechni
  alts: [
    [['Please Come Home for Christmas','Eagles',183,2],['Christmas Dream','Perry Como',184,2]],
    [['Hark! The Herald Angels Sing','Boney M.',96,1],['Blue Christmas','Elvis Presley',96,1]],
    [['Do You Hear What I Hear?','Whitney Houston',145,2],['Christmas Time','Backstreet Boys',144,2]],
    [['Caroling, Caroling','Nat King Cole',185,2],['Christmas in Hollis','Run-DMC',95,1]],
    [['A Christmas to Remember','Amy Grant',162,2],['Christmas Day','Dido',162,2]],
    [['Wonderful Dream (Holidays Are Coming)','Melanie Thornton',150,2],['O Christmas Tree','Tony Bennett',74,1]],
    [['Merry Christmas','Ed Sheeran',114,2],['Carol of the Bells','Natalie Cole',124,2]],
    [['The First Noel','Boney M.',90,1],['This Christmas','Christina Aguilera',183,2]],
    [['Last Christmas','The Puppini Sisters',108,1],['Last Christmas','Ariana Grande',206,2]],
    [['Sliby se maj plnit o Vánocích','Janek Ledecký',0,1],['Na Vánoce k našim','Helena Vondráčková',0,1]],
    [['Christmas Tree Farm','Taylor Swift',134,2],['All I Want for Christmas Is You','Michael Bublé',142,2]],
    [['Silver Bells','Bing Crosby',70,1],['A Holly Jolly Christmas','Burl Ives',140,2]],
    [['Oh Santa!','Mariah Carey',157,2],['Christmas Without You','NSYNC',148,2]],
    [['Fairytale of New York','The Pogues',119,2],['Back Door Santa','Bon Jovi',135,2]],
    [['Jingle Bells','Michael Bublé',123,2],['Frosty the Snowman','The Jackson 5',120,2]],
    [['Here Comes Santa Claus','The Puppini Sisters',152,2],['Run Rudolph Run','Bryan Adams',155,2]],
    [["It's the Most Wonderful Time of the Year",'Andy Williams',201,2],['The Happiest Christmas Tree','Nat King Cole',206,2]],
    [['O Vánocích','Lucie Bílá',0,1],['Vánoční čas','Nightwork',0,1]],
    [['Christmas (Baby Please Come Home)','Darlene Love',126,2],['Christmas (Baby Please Come Home)','U2',139,2]],
    [['Joy to the World','Boney M.',91,1],['Christmas Is All Around','Billy Mack',85,1]],
    [['Holiday Celebrate','Toni Braxton',143,2],['Run, Rudolph, Run','Big Bad Voodoo Daddy',155,2]],
    [['Cold December Night','Michael Bublé',84,1],['Feliz Navidad','Boney M.',121,2]],
    [["Christmas Time (Don't Let the Bells End)",'The Darkness',124,2],['Christmas (Baby Please Come Home)','Mariah Carey',127,2]],
    [['Christmas Eve / Sarajevo 12/24','Trans-Siberian Orchestra',0,1],["A Mad Russian's Christmas",'Trans-Siberian Orchestra',0,1]],
    [['All I Want for Christmas Is You','The Puppini Sisters',103,1],['Mele Kalikimaka','Bing Crosby',202,2]],
    [['Santa Baby','The Puppini Sisters',127,2],['Holly Jolly Christmas','Brett Eldredge',72,1]],
    [['Last Christmas','Wham!',107,1],['Christmas Time Down South','The Charlie Daniels Band',99,1]],
    [['Půlnoční','Václav Neckář',0,1],['Have Yourself a Merry Little Christmas','Michael Bublé',0,1]]
  ],
  // úchop: 1 = střed řídítek, 2 = široce na příčce, 3 = konce řídítek
  segs: [
    ['00:00','03:00','Zahřátí','Lehký odpor, rozhýbej nohy a ramena; zkontroluj výšku sedla','90','2–3','e',{g:'1'}],
    ['03:00','06:00','Rozjetí','Přidej odpor, najdi rytmus hudby','96','3–4','e',{g:'1'}],
    // série 1: +15 s
    ['06:00','09:45','Kopec vsedě 1/3 (nejdelší)','Těžký převod, silný šlap do rytmu','72','7','h',{g:'2'}],
    ['09:45','11:15','Mezivyjetí','Zlehči, rychlejší nohy, dýchej','95','3–4','e',{g:'1'}],
    ['11:15','13:00','Dynamická stojka 1/3','Ze sedla, střední odpor, boky nad špičkou sedla, nohy „běží“','80','7–8','m',{g:'2'}],
    ['13:00','14:30','Mezivyjetí','Do sedla, povol odpor','74','3–4','e',{g:'1'}],
    ['14:30','17:15','Silová stojka 1/3','Velmi těžký odpor, pomalu – každý šlap do bubnu','58','8','h',{g:'3'}],
    ['17:15','18:45','Mezivyjetí','Do sedla, uvolni ramena','93','3–4','e',{g:'1'}],
    ['18:45','21:30','Kadence 1/3','Rychlé nohy, ale drž odpor, klidný trup','107','8','s',{g:'1'}],
    ['21:30','23:00','Mezivyjetí a pití','Pomalu, napij se, dech dolů','70–80','2–3','e',{g:'1'}],
    // série 2: základ
    ['23:00','26:30','Kopec vsedě 2/3','Drž rytmus, silný šlap','71','7','h',{g:'2'}],
    ['26:30','28:00','Mezivyjetí','Zlehči a roztoč nohy','75','3–4','e',{g:'1'}],
    ['28:00','29:30','Dynamická stojka 2/3','Ze sedla, rytmicky, trup stabilní','81','7','m',{g:'2'}],
    ['29:30','31:00','Mezivyjetí','Do sedla, povol odpor','71','3–4','e',{g:'1'}],
    ['31:00','33:30','Silová stojka 2/3','Nejpomalejší stojka – maximální odpor, šlap do těžkého beatu','60','8','h',{g:'3'}],
    ['33:30','35:00','Mezivyjetí','Do sedla, uvolni','76','3–4','e',{g:'1'}],
    ['35:00','37:30','Kadence 2/3','Rychle a plynule, drž odpor – jeď s bubeníkem','104','8','s',{g:'1'}],
    ['37:30','39:00','Mezivyjetí a pití','Pomalé šlapání, napij se','70–80','2–3','e',{g:'1'}],
    // série 3: −15 s
    ['39:00','42:15','Kopec vsedě 3/3 (nejkratší)','Poslední kopec – vydrž do konce','65','7','h',{g:'2'}],
    ['42:15','43:45','Mezivyjetí','Zlehči, nohy volně','92','3–4','e',{g:'1'}],
    ['43:45','45:00','Dynamická stojka 3/3','Ze sedla, nohy rychle do rytmu','76','7–8','m',{g:'2'}],
    ['45:00','46:30','Mezivyjetí','Do sedla, nadechni se','70','3–4','e',{g:'1'}],
    ['46:30','48:45','Silová stojka 3/3','Poslední silová stojka – plný odpor, pomalu do bubnu','60','8','h',{g:'3'}],
    ['48:45','50:15','Mezivyjetí','Do sedla, připrav se na kadenci','74','3–4','e',{g:'1'}],
    ['50:15','52:30','Kadence 3/3','Poslední kadence – rychlé nohy, střední odpor','103','8','s',{g:'1'}],
    ['52:30','54:00','Mezivyjetí','Zvolni, dech dolů','67','2–3','e',{g:'1'}],
    // závěr
    ['54:00','55:30','Vytočení laktátu','Lehký až střední odpor, vysoká plynulá kadence – vyplach nohou','100–105','4–5','m',{g:'1'}],
    ['55:30','60:00','Dojezd a protažení','Zpomaluj, na konci bezpečně zastav a protáhni se','60','1','c',{g:'1'}]
  ]
},
{
  id: 'l20261213', name: 'Od nejtěžšího · 13. 12. 2026 (28 úseků)', playlistName: 'Cycling20261213',
  music: 'segments', align: 'start',
  // Série se zkracují: 1. série má pracovní úseky o 15 s delší, 2. základní, 3. o 15 s kratší.
  // Kadence drženy do 110 RPM (doporučení Spinning®: rovina 80–110 RPM).
  // skladby v pořadí úseků: [název, interpret, tempo BPM, dělitel, (start od vteřiny)]
  // tempa ověřena 5.–7. 12. 2026 (Wikipedia, karaoke-version, songbpm, klang.io a další databáze BPM)
  songs: [
    ['Happy','Pharrell Williams',160,2],
    ['Shape of You','Ed Sheeran',96,1],
    // série 1 (nejdelší)
    ['Thunderstruck','AC/DC',134,2],
    ['Dance Monkey','Tones And I',98,1],
    ["'Till I Collapse",'Eminem',171,2],
    ['Despacito','Luis Fonsi',89,1],
    ['Enter Sandman','Metallica',123,2,54],   // od 0:54 – hned hlavní riff s bicími
    ['Shake It Off','Taylor Swift',160,2],
    ["Can't Feel My Face",'The Weeknd',108,1],
    ['Thinking Out Loud','Ed Sheeran',79,1],
    // série 2
    ['Seven Nation Army','The White Stripes',124,2],
    ['Sunflower','Post Malone',90,1],
    ['Thunder','Imagine Dragons',168,2],
    ['Feel It Still','Portugal. The Man',79,1],
    ['Sail','AWOLNATION',119,2],
    ['Riptide','Vance Joy',102,1],
    ['Rolling in the Deep','Adele',105,1],
    ['Let Her Go','Passenger',75,1],
    // série 3 (nejkratší)
    ['Pompeii','Bastille',128,2],
    ['Mr. Brightside','The Killers',148,2],
    ['Hey Ya!','OutKast',160,2],
    ["Don't Stop Me Now",'Queen',156,2],
    ['Believer','Imagine Dragons',125,2],
    ['Ho Hey','The Lumineers',80,1],
    ["Hips Don't Lie",'Shakira',100,1],
    ['Perfect','Ed Sheeran',63,1],
    // závěr
    ['Levitating','Dua Lipa',103,1],
    ['Wish You Were Here','Pink Floyd',60,1]
  ],
  // úchop: 1 = střed řídítek, 2 = široce na příčce, 3 = konce řídítek
  segs: [
    ['00:00','03:00','Zahřátí','Lehký odpor, rozhýbej nohy a ramena; zkontroluj výšku sedla','80','2–3','e',{g:'1'}],
    ['03:00','06:00','Rozjetí','Přidej odpor, najdi rytmus hudby','96','3–4','e',{g:'1'}],
    // série 1: +15 s
    ['06:00','09:45','Kopec vsedě 1/3 (nejdelší)','Těžký převod, šlapej silně na každou druhou dobu','67','7','h',{g:'2'}],
    ['09:45','11:15','Mezivyjetí','Zlehči, rychlejší nohy, dýchej','98','3–4','e',{g:'1'}],
    ['11:15','13:00','Dynamická stojka 1/3','Ze sedla, střední odpor, boky nad špičkou sedla, nohy „běží“','86','7–8','m',{g:'2'}],
    ['13:00','14:30','Mezivyjetí','Do sedla, povol odpor','89','3–4','e',{g:'1'}],
    ['14:30','17:15','Silová stojka 1/3','Velmi těžký odpor, pomalu – každý šlap do bubnu','62','8','h',{g:'3'}],
    ['17:15','18:45','Mezivyjetí','Do sedla, uvolni ramena','80','3–4','e',{g:'1'}],
    ['18:45','21:30','Kadence 1/3','Rychlé nohy, ale drž odpor, klidný trup','108','8','s',{g:'1'}],
    ['21:30','23:00','Mezivyjetí a pití','Pomalu, napij se, dech dolů','79','2–3','e',{g:'1'}],
    // série 2: základ
    ['23:00','26:30','Kopec vsedě 2/3','Drž rytmus, silný šlap','62','7','h',{g:'2'}],
    ['26:30','28:00','Mezivyjetí','Zlehči a roztoč nohy','90','3–4','e',{g:'1'}],
    ['28:00','29:30','Dynamická stojka 2/3','Ze sedla, rytmicky, trup stabilní','84','7','m',{g:'2'}],
    ['29:30','31:00','Mezivyjetí','Do sedla, povol odpor','79','3–4','e',{g:'1'}],
    ['31:00','33:30','Silová stojka 2/3','Nejpomalejší stojka – maximální odpor, šlap do těžkého beatu','60','8','h',{g:'3'}],
    ['33:30','35:00','Mezivyjetí','Do sedla, uvolni','102','3–4','e',{g:'1'}],
    ['35:00','37:30','Kadence 2/3','Rychle a plynule, drž odpor','105','8','s',{g:'1'}],
    ['37:30','39:00','Mezivyjetí a pití','Pomalé šlapání, napij se','75','2–3','e',{g:'1'}],
    // série 3: −15 s
    ['39:00','42:15','Kopec vsedě 3/3 (nejkratší)','Poslední kopec – vydrž do konce','64','7','h',{g:'2'}],
    ['42:15','43:45','Mezivyjetí','Zlehči, nohy volně','74','3–4','e',{g:'1'}],
    ['43:45','45:00','Dynamická stojka 3/3','Ze sedla, nohy rychle do rytmu','80','7–8','m',{g:'2'}],
    ['45:00','46:30','Mezivyjetí','Do sedla, nadechni se','78','3–4','e',{g:'1'}],
    ['46:30','48:45','Silová stojka 3/3','Poslední silová stojka – plný odpor, pomalu do bubnu','62','8','h',{g:'3'}],
    ['48:45','50:15','Mezivyjetí','Do sedla, připrav se na kadenci','80','3–4','e',{g:'1'}],
    ['50:15','52:30','Kadence 3/3','Poslední kadence – rychlé nohy, střední odpor','100','8','s',{g:'1'}],
    ['52:30','54:00','Mezivyjetí','Zvolni, dech dolů','63–70','2–3','e',{g:'1'}],
    // závěr
    ['54:00','55:30','Vytočení laktátu','Lehký až střední odpor, vysoká plynulá kadence – vyplach nohou','100–105','4–5','m',{g:'1'}],
    ['55:30','60:00','Dojezd a protažení','Zpomaluj, na konci bezpečně zastav a protáhni se','60','1','c',{g:'1'}]
  ]
},
{
  id: 'l20261206', name: 'Silové stojky · 6. 12. 2026 (28 úseků)', playlistName: 'Cycling20261206',
  music: 'segments', align: 'start',
  // skladby v pořadí úseků: [název, interpret, tempo BPM, dělitel, (start od vteřiny)]
  // dělitel 1 = šlape se do každé doby (RPM = BPM), 2 = na každou druhou dobu (RPM = BPM/2)
  // tempa ověřena 5. 12. 2026 (Wikipedia, karaoke-version, songbpm, klang.io a další databáze BPM)
  // aplikace z nich umí vytvořit playlist (Nastavení hudby → Vytvořit playlist)
  songs: [
    ['Happy','Pharrell Williams',160,2],
    ['Levitating','Dua Lipa',103,1],
    // série 1
    ['Seven Nation Army','The White Stripes',124,2],
    ['Dance Monkey','Tones And I',98,1],
    ['Thunder','Imagine Dragons',168,2],
    ['Despacito','Luis Fonsi',89,1],
    ['Believer','Imagine Dragons',125,2],
    ['Shake It Off','Taylor Swift',160,2],
    ['Uptown Funk','Mark Ronson',115,1],
    ['Thinking Out Loud','Ed Sheeran',79,1],
    // série 2
    ['Pompeii','Bastille',128,2],
    ['Shape of You','Ed Sheeran',96,1],
    ['Hey Ya!','OutKast',160,2],
    ['Sunflower','Post Malone',90,1],
    ['Sail','AWOLNATION',119,2],
    ['Feel It Still','Portugal. The Man',79,1],
    ['Get Lucky','Daft Punk',116,1],
    ['Let Her Go','Passenger',75,1],
    // série 3
    ['Thunderstruck','AC/DC',134,2],
    ['Riptide','Vance Joy',102,1],
    ["'Till I Collapse",'Eminem',171,2],
    ["Don't Stop Me Now",'Queen',156,2],
    ['Enter Sandman','Metallica',123,2,54],   // od 0:54 – hned hlavní riff s bicími
    ['Mr. Brightside','The Killers',148,2],
    ["CAN'T STOP THE FEELING!",'Justin Timberlake',113,1],
    ['Ho Hey','The Lumineers',80,1],
    // závěr
    ['Perfect','Ed Sheeran',63,1],
    ['Wish You Were Here','Pink Floyd',60,1]
  ],
  // úchop: 1 = střed řídítek, 2 = široce na příčce, 3 = konce řídítek
  segs: [
    ['00:00','02:30','Zahřátí','Lehký odpor, rozhýbej nohy a ramena','80','2–3','e',{g:'1'}],
    ['02:30','05:00','Rozjetí','Přidej odpor, najdi rytmus hudby','100','3–4','e',{g:'1'}],
    ['05:00','08:30','Kopec vsedě 1/3','Těžký převod, šlapej silně na každou druhou dobu','62','6–7','h',{g:'2'}],
    ['08:30','10:00','Mezivyjetí','Zlehči, rychlejší nohy, dýchej','95–98','3–4','e',{g:'1'}],
    ['10:00','11:30','Dynamická stojka 1/3','Ze sedla, střední odpor, boky nad špičkou sedla, nohy „běží“','84','7','m',{g:'2'}],
    ['11:30','13:00','Mezivyjetí','Do sedla, povol odpor','89','3–4','e',{g:'1'}],
    ['13:00','15:30','Silová stojka 1/3','Velmi těžký odpor, extrémně pomalu – každý šlap do bubnu','62','8','h',{g:'3'}],
    ['15:30','17:00','Mezivyjetí','Do sedla, uvolni ramena','80','3–4','e',{g:'1'}],
    ['17:00','19:30','Kadence 1/3','Lehčí odpor, rychlé nohy, klidný trup bez poskakování','115','7–8','s',{g:'1'}],
    ['19:30','21:00','Mezivyjetí a pití','Pomalu, napij se, dech dolů','79','2–3','e',{g:'1'}],
    ['21:00','24:30','Kopec vsedě 2/3','O kousek těžší než minule, drž rytmus','64','7','h',{g:'2'}],
    ['24:30','26:00','Mezivyjetí','Zlehči a roztoč nohy','96','3–4','e',{g:'1'}],
    ['26:00','27:30','Dynamická stojka 2/3','Ze sedla, rytmicky, trup stabilní','80','7','m',{g:'2'}],
    ['27:30','29:00','Mezivyjetí','Do sedla, povol odpor','90','3–4','e',{g:'1'}],
    ['29:00','31:30','Silová stojka 2/3','Nejpomalejší stojka – maximální odpor, šlap do těžkého beatu','60','8','h',{g:'3'}],
    ['31:30','33:00','Mezivyjetí','Do sedla, uvolni','79','3–4','e',{g:'1'}],
    ['33:00','35:30','Kadence 2/3','Rychle a plynule, střední odpor','116','8','s',{g:'1'}],
    ['35:30','37:00','Mezivyjetí a pití','Pomalé šlapání, napij se','75','2–3','e',{g:'1'}],
    ['37:00','40:30','Kopec vsedě 3/3','Nejtěžší kopec – pomalu a silně','67','8','h',{g:'2'}],
    ['40:30','42:00','Mezivyjetí','Zlehči, nohy volně','100','3–4','e',{g:'1'}],
    ['42:00','43:30','Dynamická stojka 3/3','Ze sedla, nohy rychle do rytmu bubnů','86','8','m',{g:'2'}],
    ['43:30','45:00','Mezivyjetí','Do sedla, nadechni se','78','3–4','e',{g:'1'}],
    ['45:00','47:30','Silová stojka 3/3','Poslední silová stojka – plný odpor, pomalu do bubnu','62','9','h',{g:'3'}],
    ['47:30','49:00','Mezivyjetí','Do sedla, připrav se na finále','74','3–4','e',{g:'1'}],
    ['49:00','51:30','Kadence 3/3 – finále','Všechno, co zbývá – rychlé nohy, střední odpor','113','9','s',{g:'1'}],
    ['51:30','53:00','Mezivyjetí','Zvolni, dech dolů','80','3','e',{g:'1'}],
    ['53:00','55:00','Uklidnění','Lehoučký odpor, pomalu','63','2','c',{g:'1'}],
    ['55:00','60:00','Dojezd a protažení','Zpomaluj, na konci bezpečně zastav a protáhni se','60','1','c',{g:'1'}]
  ]
},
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
