// Zutaten: Name | Gruppe | Saison (Monate, leer = ganzes Jahr) | Allergene | Farbe für den Teller | Einheit (leer = Gramm)
// Saison Gemüse: gemuese.ch/saisonkalender. Saison Früchte: swissmilk.ch. Stand Dezember 2026.
const ING = {};
`rueebli|Rüebli|g|||#f07f1b
lauch|Lauch|g|||#8fbf4d
sellerie|Knollensellerie|g||L|#efe3b4
kabis|Weisskabis|g|||#cfe3a4
rotkabis|Rotkabis|g|||#7d2f68
wirz|Wirz|g|||#6fa544
zwiebel|Zwiebeln|g|||#ead9b0
randen|Randen|g|||#8e1f4a
kartoffel|Kartoffeln|g|||#efcf73
champignon|Champignons|g|||#c9ab86
nuessli|Nüsslisalat|g|||#3f8a3b
chicoree|Chicorée|g|||#eef0b8
chinakohl|Chinakohl|g|5-3||#d5e6a2
krautstiel|Krautstiel|g|3-11||#4d9a48
spinat|Spinat, frisch|g|3-11||#2f7a35
broccoli|Broccoli|g|5-11||#3f8f45
blumenkohl|Blumenkohl|g|5-11||#f4eed6
bohnen|Grüne Bohnen|g|6-10||#5a9e3a
kefen|Kefen|g|6-7||#76b848
fenchel|Fenchel|g|5-11||#dcebbd
gurke|Gurken|g|4-9||#7fb65a
tomate|Tomaten|g|4-11||#d9342b
zucchetti|Zucchetti|g|5-10||#7aa93f
aubergine|Auberginen|g|4-10||#5c3566
peperoni|Peperoni|g|6-10||#e2452d
kohlrabi|Kohlrabi|g|4-11||#cfe5b0
kuerbis|Kürbis|g|7-2||#f09a1a
mais|Zuckermais, frisch|g|7-10||#f6cf3a
pastinake|Pastinaken|g|7-3||#f1e2b0
rosenkohl|Rosenkohl|g|9-1||#6d9b3a
suesskart|Süsskartoffeln|g|9-2||#e57b3a
spargel|Grüne Spargeln|g|4-6||#7fae4a
baerlauch|Bärlauch|g|3-4||#3c8c3c
radiesli|Radiesli|g|3-12||#dd3b5e
kopfsalat|Kopfsalat|g|3-12||#92c255
eisberg|Eisbergsalat|g|5-10||#c2e08f
lattich|Lattich|g|4-10||#79b04a
zuckerhut|Zuckerhut|g|6-2||#c9df94
federkohl|Federkohl|g|10-3||#3f6f45
schwarzwurzel|Schwarzwurzeln|g|10-2||#ece2c8
stangensellerie|Stangensellerie|g|5-12|L|#b9d98a
apfel|Äpfel|g|||#d8402f
birne|Birnen|g|8-4||#c9cc5a
erdbeer|Erdbeeren|g|5-9||#dc2f3c
himbeer|Himbeeren|g|6-9||#d6336c
heidelbeer|Heidelbeeren|g|6-8||#46508f
brombeer|Brombeeren|g|6-9||#4a2a55
aprikose|Aprikosen|g|6-8||#f39a3d
zwetschge|Zwetschgen|g|7-9||#5b3a78
rhabarber|Rhabarber|g|4-6||#d95c7a
kirsche|Kirschen|g|6-7||#8f1530
traube|Trauben|g|9-10||#6c4a8c
pfirsich|Pfirsiche|g|8-8||#f5a35c
melone|Melonen|g|7-8||#f2a65a
mandarine|Mandarinen (Import)|g|11-2||#f58a1f
rindhack|Rindshackfleisch|f|||#8a4a33
rind|Rindsragout|f|||#7a3b2b
poulet|Pouletgeschnetzeltes|f|||#dcae74
pouletbrust|Pouletbrüstchen|f|||#dcae74
pouletschenkel|Pouletschenkel|f|||#c98a4b
schwein|Schweinsvoressen|f|||#c98973
fischfilet|Fischfilets, ohne Gräten|f||F|#f3e6d6
lachs|Rauchlachs|f||F|#f08a62
forelle|Rauchforelle, ohne Gräten|f||F|#eeb08a
milch|Milch (ml)|m||M|#fbf8ee
rahm|Rahm (ml)|m||M|#fbf3df
butter|Butter|m||M|#f6dc7d
frischkaese|Frischkäse nature|m||M|#fbf9f4
ricotta|Ricotta|m||M|#fbf7ec
kaese|Reibkäse|m||M|#f3cb57
mozzarella|Mozzarella|m||M|#fbf7ec
quark|Quark|m||M|#fbf9f2
joghurt|Joghurt nature|m||M|#fbf9f4
cremefraiche|Crème fraîche|m||M|#fbf6ea
ei|Eier|m||E|#f7c93c|Stk
hoernli|Hörnli|v||G|#f2d27a
spaghetti|Spaghetti|v||G|#f2d27a
penne|Vollkorn-Penne|v||G|#d9ae66
muscheln|Grosse Muschelnudeln|v||G|#f2d27a
nudeln|Nudeln|v||GE|#f2d27a
lasagne|Lasagneblätter|v||GE|#f0cd77
reis|Reis|v|||#fbf6e6
risotto|Risottoreis|v|||#fbf3da
milchreis|Milchreis|v|||#fbf6e6
polenta|Maisgriess|v|||#f5c83f
bulgur|Bulgur|v||G|#d9b36a
reisnudeln|Reisnudeln|v|||#fbf6e6
honig|Honig|v|||#e0a21c
couscous|Couscous|v||G|#ecca7c
griess|Hartweizengriess|v||G|#f3d98d
mehl|Mehl|v||G|#f1e2bd
vollmehl|Ruch- oder Vollkornmehl|v||G|#c99a5e
paniermehl|Paniermehl|v||G|#d9a552
brot|Vollkornbrot|v||G|#a87242
tortilla|Weizen-Tortillas|v||G|#eed6a3
pizzateig|Pizzateig|v||G|#e4bd7c
linserot|Rote Linsen|v|||#e8853f
linsegruen|Grüne Linsen|v|||#7d7a3e
kicher|Kichererbsen, gekocht|v|||#e2b96b
kidney|Rote Bohnen, gekocht|v|||#8b2a2a
borlotti|Borlottibohnen, gekocht|v|||#a9694f
maisdose|Maiskörner, Dose|v|||#f6cf3a
pelati|Pelati|v|||#d63a24
tompuree|Tomatenpüree|v|||#b8281c
apfelmus|Apfelmus, ungezuckert|v|||#ecd17c
bouillon|Gemüsebouillon (ml)|v||L|#e9c877
kokos|Kokosmilch (ml)|v|||#fbf8f0
sojasauce|Sojasauce (ml)|v||SG|#4a2a1c
tofu|Tofu|v||S|#f4e8cd
sesam|Sesam|v||A|#eadfb8
oel|Rapsöl (ml)|v|||#f0c93c
zucker|Zucker|v|||#fbf8f0
tkspinat|Spinat, tiefgekühlt|t|||#2f7a35
tkerbsen|Erbsen, tiefgekühlt|t|||#6fb33d
tkbeeren|Beeren, tiefgekühlt|t|||#a72a50
kuchenteig|Kuchenteig|v||G|#d9b06c
pastetli|Blätterteig-Pastetli|v||GM|#d8a44f
gnocchi|Kartoffel-Gnocchi|v||GE|#e8cf8e
tortellini|Tortellini, vegetarisch gefüllt|v||GEM|#e6c36f
hirse|Hirse|v|||#e9c95f
cornflakes|Cornflakes, ungezuckert|v||G|#dd9a2f
orange|Orangen (Import)|g|12-4||#f39a1e`.split('\n').forEach(z=>{const [k,n,g,s,a,c,u]=z.split('|');ING[k]={n,g,s,a:a||'',c,u:u||''}});

const GRUPPEN={g:'Gemüse und Früchte',f:'Fleisch und Fisch',m:'Milchprodukte und Eier',v:'Vorrat',t:'Tiefkühler'};
const ALLERGENE={G:'Gluten',M:'Milch',E:'Ei',F:'Fisch',L:'Sellerie',S:'Soja',A:'Sesam',N:'Nüsse',P:'Erdnüsse',X:'Senf'};
const STAERKE={pasta:'Teigwaren',reis:'Reis',kartoffel:'Kartoffeln',mais:'Polenta',teig:'Teig',brot:'Brot',getreide:'Couscous, Bulgur oder Griess'};

// «Saisongemüse» wird je nach Monat durch diese drei Sorten ersetzt
const MIX=[,'rueebli lauch kuerbis','rueebli lauch sellerie','rueebli lauch krautstiel','rueebli kohlrabi krautstiel','rueebli kohlrabi broccoli','rueebli kefen broccoli','zucchetti rueebli broccoli','zucchetti peperoni mais','zucchetti blumenkohl rueebli','kuerbis lauch broccoli','kuerbis lauch blumenkohl','rueebli lauch kuerbis'];

const SM='https://www.swissmilk.ch/de/rezepte-kochideen/rezepte/';
// Gericht: id | Name | Art (r Rind, p Poultry, s Schwein, f Fisch, v vegetarisch) | Stärke | Merkmale (h Hülsenfrüchte, b paniert, z süss, u Suppe) | Zutaten pro Kind 7-9 J. | Vegi-Variante (Name; Ersatz-Zutat Menge) | Tipp für die Schulküche | Link
const GERICHTE=`mgdorsch|Dorsch mit Kartoffeln und Kräuterquark|f|kartoffel||kartoffel 220,fischfilet 75,quark 60,mehl 4,oel 5|Kartoffeln mit Quark und Linsentätschli;linserot 35|Kresse oder Schnittlauch in den Quark geben.|https://migusto.migros.ch/de/rezepte/dorsch-mit-kartoffeln-und-kresse/62713
mgerbsen|Erbsenstampf mit Knusperfisch|f|kartoffel|b|kartoffel 110,tkerbsen 110,fischfilet 75,paniermehl 14,ei 0.2,butter 6|Knusperli aus Kichererbsen;kicher 90|Kartoffeln unter den Erbsenstampf mischen, den Fisch im Ofen backen.|https://migusto.migros.ch/de/rezepte/erbsenstampf-mit-knusperfisch/19455424
mgkraeuter|Fischfilet an Kräuter-Frischkäsesauce mit Reis|f|reis||reis 45,fischfilet 75,SAISON 110,frischkaese 25,rahm 25|Tofu an Kräutersauce;tofu 75|Statt Reis passen auch Kartoffeln.|https://migusto.migros.ch/de/rezepte/fischfilets-mit-frischkaese-kraeuter-sauce/19497919
mgforelle|Forellenfilet auf Gemüse-Couscous|f|getreide||couscous 45,peperoni 45,broccoli 45,tkerbsen 25,bouillon 60,fischfilet 75,oel 6|Gemüse-Couscous mit Kichererbsen;kicher 90|Gemüse und Fisch zusammen auf dem Blech garen.|https://migusto.migros.ch/de/rezepte/forellenfilet-auf-gemuesecouscous/22902
mgkrautstiel|Reispfanne mit Krautstiel und Fisch|f|reis||reis 50,krautstiel 90,fischfilet 70,ei 0.3,bouillon 90,oel 5|Reispfanne mit Tofu;tofu 75|Stiele vor den Blättern garen.|https://migusto.migros.ch/de/rezepte/reispfanne-mit-krautstiel-und-fisch/22569
mglachs|Spaghetti mit Lachs, Spinat und Frischkäse|f|pasta||spaghetti 50,tkspinat 50,lachs 35,frischkaese 35,rahm 15|Spaghetti mit Spinat und Erbsen;tkerbsen 60|Frischkäse nature verwenden.|https://migusto.migros.ch/de/rezepte/spaghetti-mit-spinat-lachs-und-frischkaese/70126
mgofenfisch|Ofenkartoffeln mit Fisch und Sommergemüse|f|kartoffel||kartoffel 200,peperoni 50,zucchetti 60,fischfilet 75,oel 7|Kichererbsen vom Blech;kicher 90|Alles auf einem Blech, der Fisch kommt erst am Schluss dazu.|https://migusto.migros.ch/de/rezepte/ofenkartoffel-mit-fisch-und-gemuese/66606
bbofenfisch|Ofenfisch auf Kartoffeln|f|kartoffel||kartoffel 220,zwiebel 25,fischfilet 75,oel 7|Kartoffeln vom Blech mit Bohnen;borlotti 90|Im Original kommt eine Kruste aus Reispops und Petersilie darauf.|https://www.bettybossi.ch/de/rezepte/rezept/ofenfisch-auf-kartoffeln-10005837/
mgbroccoli|Penne mit Broccoli und Poulet|p|pasta||penne 50,broccoli 90,poulet 70,zwiebel 12,milch 40,rahm 25|Penne mit Broccoli und Linsen;linserot 30|Pinienkerne weglassen.|https://migusto.migros.ch/de/rezepte/penne-mit-broccoli-und-poulet/22110
mgzitrone|Poulet-Kartoffel-Pfanne mit Spinat und Zitrone|p|kartoffel||kartoffel 200,poulet 75,tkspinat 50,rahm 35,zwiebel 10,oel 5|Kartoffelpfanne mit Kichererbsen;kicher 90|Kartoffeln am Vortag vorkochen spart Zeit.|https://migusto.migros.ch/de/rezepte/poulet-kartoffel-spinat-pfanne-mit-zitrone/23495
mghonig|Pouletschenkel mit Honig, Kartoffeln und Äpfeln|p|kartoffel||kartoffel 220,pouletschenkel 130,apfel 60,honig 8,bouillon 40,oel 5|Ofen-Tofu mit Honig;tofu 75|Fleisch für die Kleinen vom Knochen lösen.|https://migusto.migros.ch/de/rezepte/pouletschenkel-mit-honig-kartoffeln-und-aepfeln/22292
mgwurzel|Poulet auf gebackenem Wurzelgemüse|p|kartoffel||kartoffel 150,rueebli 70,pastinake 60,pouletbrust 75,oel 7|Wurzelgemüse mit Kichererbsen;kicher 90|Kartoffeln gleich mitbacken.|https://migusto.migros.ch/de/rezepte/gebackenes-wurzelgemuese-mit-pouletbruestchen/39437
mgpolpette|Fleischbällchen an Tomatensauce mit Polenta|r|mais||polenta 45,rindhack 75,pelati 90,zwiebel 15,ei 0.2,milch 60,oel 4|Linsenbällchen;linserot 35|Die Bällchen im Ofen backen spart Fett und Zeit.|https://migusto.migros.ch/de/rezepte/fleischbaellchen-mit-tomatensauce/61767
mghackgratin|Hackfleischgratin mit Spinat und Kartoffeln|r|kartoffel||kartoffel 160,rindhack 70,tkspinat 80,rueebli 25,zwiebel 12,cremefraiche 20,kaese 10,tompuree 4,bouillon 40|Gratin mit Linsen;linsegruen 35|Kartoffeln dünn hobeln, damit sie gar werden.|https://migusto.migros.ch/de/rezepte/hackfleischgratin-mit-spinat-und-kartoffeln/39862
mgkuerbishack|Hackbällchen mit Kürbis und Couscous|r|getreide||couscous 45,rindhack 75,kuerbis 120,zwiebel 20,bouillon 60,oel 5|Linsenbällchen;linserot 35|Mild würzen.|https://migusto.migros.ch/de/rezepte/kuerbis-mit-hackfleischbaellchen/19499591
mgenchiladas|Enchiladas mit Poulet und Mais|p|brot||tortilla 60,poulet 65,maisdose 50,pelati 50,zwiebel 15,kaese 20,cremefraiche 20|Enchiladas mit roten Bohnen;kidney 90|Lassen sich gut vorbereiten und kurz überbacken.|https://migusto.migros.ch/de/rezepte/enchiladas/89318
bbtopf|Poulet-Gemüse-Topf mit Borlottibohnen und Brot|p|brot|hu|pouletschenkel 120,SAISON 130,borlotti 45,bouillon 200,brot 60|Gemüsetopf mit mehr Bohnen;borlotti 50|Mildes statt scharfes Curry nehmen, Fleisch vom Knochen lösen.|https://www.bettybossi.ch/de/rezepte/rezept/poulet-topf-10002345/
mgzucchetti|Zucchetti-Hackfleisch-Gratin mit Reis|r|reis||reis 45,rindhack 75,zucchetti 100,pelati 45,milch 50,mehl 5,ei 0.25,oel 4|Gratin mit Linsen;linsegruen 35|Reis separat kochen und dazu servieren.|https://migusto.migros.ch/de/rezepte/zucchetti-hackfleisch-gratin/23195
dgekokos|Rote Linsensuppe mit Kokos und Brot|v|brot|hu|linserot 45,rueebli 40,kokos 25,zwiebel 10,bouillon 180,oel 4,brot 70||Aus einer Schulküche. Mit etwas Orangensaft abschmecken.|https://dgevesch-ni.de/wp-content/uploads/2025/09/Rezeptsammlung_Veggi-Mensa-Hits_Niedersachsen_2025.pdf#page=25
dgeblumenbolo|Teigwaren mit Blumenkohl-Bolognese|v|pasta|h|penne 50,blumenkohl 55,pelati 100,linserot 25,rueebli 20,sellerie 10,lauch 10,zwiebel 10,oel 5||Aus einer Schulküche. Die roten Linsen ergänzen das Eiweiss.|https://dgevesch-ni.de/wp-content/uploads/2025/09/Rezeptsammlung_Veggi-Mensa-Hits_Niedersachsen_2025.pdf#page=24
dgebulgur|Bulgur-Pfanne mit Grillgemüse und Kichererbsen|v|getreide|h|bulgur 45,kicher 50,zucchetti 35,aubergine 35,peperoni 60,zwiebel 15,tompuree 8,bouillon 100,oel 8||Aus einer Schulküche, dort von der 1. bis zur 13. Klasse beliebt.|https://dgevesch-ni.de/wp-content/uploads/2025/09/Rezeptsammlung_Veggi-Mensa-Hits_Niedersachsen_2025.pdf#page=21
dgeblumencurry|Blumenkohl-Curry mit Kichererbsen und Reis|v|reis|h|reis 45,blumenkohl 110,rueebli 45,pelati 45,kicher 50,kokos 25,zwiebel 8,oel 4||Aus einer Schulküche. Blumenkohl zuerst im Ofen rösten.|https://dgevesch-ni.de/wp-content/uploads/2025/09/Rezeptsammlung_Veggi-Mensa-Hits_Niedersachsen_2025.pdf#page=8
dgetuerkisch|Türkische Linsensuppe mit Brot|v|brot|hu|linserot 45,kartoffel 30,rueebli 30,lauch 20,sellerie 20,zwiebel 12,bouillon 240,oel 5,brot 70||Aus einer Schulküche. Mit etwas Zitrone servieren.|https://dgevesch-ni.de/wp-content/uploads/2025/09/Rezeptsammlung_Veggi-Mensa-Hits_Niedersachsen_2025.pdf#page=11
dgeerbsen|Erbsensuppe mit Kartoffeln und Brot|v|brot|hu|tkerbsen 90,kartoffel 90,rueebli 30,lauch 25,sellerie 20,zwiebel 12,bouillon 200,oel 4,brot 60||Aus einer Schulküche. Zur Hälfte pürieren.|https://dgevesch-ni.de/wp-content/uploads/2025/09/Rezeptsammlung_Veggi-Mensa-Hits_Niedersachsen_2025.pdf#page=12
dgeparmigiana|Auberginen-Auflauf mit Tomaten und Mozzarella|v|brot||aubergine 120,pelati 90,mozzarella 40,kaese 12,ei 0.2,mehl 8,milch 20,oel 6,brot 60||Aus einer Schulküche. Auberginen im Ofen statt in Öl backen.|https://dgevesch-ni.de/wp-content/uploads/2025/09/Rezeptsammlung_Veggi-Mensa-Hits_Niedersachsen_2025.pdf#page=18
dgeknoedel|Spinat-Käseknödel mit Champignons|v|brot||brot 60,kartoffel 60,tkspinat 50,kaese 35,ei 0.4,milch 50,mehl 8,champignon 50,zwiebel 15,butter 4||Aus einer Schulküche. Ideal, um altes Brot zu verwerten.|https://dgevesch-ni.de/wp-content/uploads/2025/09/Rezeptsammlung_Veggi-Mensa-Hits_Niedersachsen_2025.pdf#page=20
dgereisnudeln|Reisnudel-Pfanne mit Gemüse und Tofu|v|pasta|h|reisnudeln 50,tomate 40,peperoni 60,tofu 60,zwiebel 15,bouillon 60,oel 5||Aus einer Schulküche. Der Tofu ergänzt das Eiweiss.|https://dgevesch-ni.de/wp-content/uploads/2025/09/Rezeptsammlung_Veggi-Mensa-Hits_Niedersachsen_2025.pdf#page=23
dgespinat|Spinatlasagne|v|pasta||lasagne 45,tkspinat 120,milch 120,mehl 8,butter 8,kaese 28,zwiebel 15||Aus einer Schulküche. Die Hälfte der Milch lässt sich durch Bouillon ersetzen.|https://dgevesch-ni.de/wp-content/uploads/2025/09/Rezeptsammlung_Veggi-Mensa-Hits_Niedersachsen_2025.pdf#page=28
dgethai|Mildes Gemüse-Kokos-Curry mit Tofu und Reis|v|reis|h|reis 45,SAISON 140,tofu 55,kokos 45,bouillon 50,oel 4||Aus einer Schulküche. Cashewkerne und scharfe Paste weglassen.|https://dgevesch-ni.de/wp-content/uploads/2025/09/Rezeptsammlung_Veggi-Mensa-Hits_Niedersachsen_2025.pdf#page=9
mgkohlrabi|Kartoffel-Kohlrabi-Gratin|v|kartoffel||kartoffel 200,kohlrabi 90,zwiebel 15,milch 110,mehl 6,butter 6,kaese 25||Im Original vegan, hier mit Milch und Käse gerechnet.|https://migusto.migros.ch/de/rezepte/veganer-kartoffel-kohlrabi-gratin/19469007
mgbami|Gebratene Nudeln mit Tofu, Rüebli und Kabis|v|pasta|h|nudeln 50,tofu 60,rueebli 50,kabis 60,sojasauce 8,oel 5||Mild würzen und Tofu statt Fleischersatz nehmen.|https://migusto.migros.ch/de/rezepte/veganes-bami-goreng/19492424
mgrahmspinat|One-Pot-Teigwaren mit Rahmspinat|v|pasta||penne 50,tkspinat 80,rahm 25,kaese 18,bouillon 90,oel 4||Alles in einem Topf, etwas Bouillon bereithalten.|https://migusto.migros.ch/de/rezepte/one-pot-pasta-mit-rahmspinat/19498105
mgtaetschli|Gemüsetätschli mit Pilzsauce und Kartoffeln|v|kartoffel||kartoffel 150,rueebli 45,sellerie 45,lauch 45,paniermehl 15,ei 0.5,kaese 15,champignon 50,rahm 30||Im Ofen backen, dann fallen sie nicht auseinander.|https://migusto.migros.ch/de/rezepte/gemuesetaetschli-auf-pilzsauce/21821
mgricotta|Ricottatätschli auf Tomatensauce mit Polenta|v|mais||polenta 45,ricotta 75,ei 0.3,kaese 10,mehl 8,pelati 80,oel 5||Die Tätschli lassen sich gut vorbereiten.|https://migusto.migros.ch/de/rezepte/ricottataetschli-auf-tomatensauce/39475
mgchaes|Chäschüechli|v|teig||vollmehl 40,butter 16,kaese 40,milch 30,rahm 10,ei 0.5||Als grosse Wähe auf dem Blech geht es schneller.|https://migusto.migros.ch/de/rezepte/chaeschueechli/20498
mgsafran|Safran-Gemüse-Suppe mit Reis und Kichererbsen|v|reis|hu|reis 40,SAISON 90,champignon 35,kicher 50,bouillon 280,oel 5||Die Kichererbsen machen aus der Suppe eine volle Mahlzeit.|https://migusto.migros.ch/de/rezepte/safran-gemuese-suppe-mit-reis/19480619
fblinsen|Linsen-Kartoffel-Curry mit Spinat|v|kartoffel|h|kartoffel 170,linserot 32,rueebli 35,pelati 70,tkspinat 30,kokos 15,zwiebel 15,oel 4||Mild würzen. Reis passt auch dazu.|https://fooby.ch/de/rezepte/17604/linsen-curry
bbranden|Linsencurry mit Kartoffeln und Randen|v|kartoffel|h|kartoffel 180,randen 70,linsegruen 35,zwiebel 15,cremefraiche 15,oel 5||Mildes Curry verwenden.|https://www.bettybossi.ch/de/rezepte/rezept/linsencurry-10010455/
bbsuess|Süsskartoffel-Linsen-Curry mit Reis|v|reis|h|reis 35,suesskart 90,broccoli 40,pelati 40,linsegruen 32,kokos 35,sojasauce 3,bouillon 60||Chili weglassen. Schmeckt am nächsten Tag noch besser.|https://www.bettybossi.ch/de/rezepte/rezept/linsen-gemuse-curry-10005413/
llburger|Bohnenburger vom Blech im Vollkornbrot|v|brot|h|kidney 95,paniermehl 12,zwiebel 15,ei 0.15,sojasauce 3,kabis 30,rueebli 30,brot 70,oel 5||Chipotle-Chili weglassen und rote statt schwarze Bohnen nehmen. Taler im Ofen backen.|https://www.loveandlemons.com/black-bean-burger-recipe/
llbutternuss|Butternuss-Suppe mit Kichererbsen und Brot|v|brot|hu|kuerbis 190,zwiebel 20,bouillon 140,kicher 50,oel 4,brot 70||Kichererbsen am Schluss dazugeben, sie liefern das Eiweiss.|https://www.loveandlemons.com/butternut-squash-soup/
llpeperoni|Gefüllte Peperoni mit Reis, Bohnen und Mais|v|reis|h|peperoni 120,reis 35,kidney 50,maisdose 40,kaese 28,oel 4||Jalapeños und Cayenne weglassen.|https://www.loveandlemons.com/stuffed-peppers-recipe/
llmac|Überbackene Käse-Makkaroni mit Saisongemüse|v|pasta||hoernli 48,SAISON 100,milch 90,kaese 32,butter 5,mehl 4,paniermehl 6||Senf weglassen und das Gemüse gleich mitbacken.|https://www.loveandlemons.com/mac-and-cheese/
llkuerbismac|Makkaroni mit Kürbis-Käsesauce|v|pasta||hoernli 50,kuerbis 110,milch 40,kaese 28,paniermehl 6,zwiebel 10,oel 4||Kuhmilch statt Mandelmilch nehmen.|https://www.loveandlemons.com/butternut-squash-mac-and-cheese/
llkokos|Kichererbsen-Kokos-Curry mit Spinat|v|reis|h|kicher 100,kokos 55,pelati 60,tkspinat 45,zwiebel 20,reis 40,oel 4||Mildes Curry verwenden.|https://www.loveandlemons.com/chickpea-curry/
lllinsen|Linsensuppe mit Federkohl und Brot|v|brot|hu|linsegruen 35,rueebli 55,sellerie 20,federkohl 30,pelati 50,zwiebel 20,bouillon 220,brot 70||Chiliflocken weglassen, Federkohl fein schneiden.|https://www.loveandlemons.com/lentil-soup/
llchili|Buntes Vegi-Chili mit Reis|v|reis|h|kidney 55,borlotti 45,pelati 70,maisdose 35,peperoni 40,zwiebel 15,reis 40,oel 4||Chipotle und Chili weglassen, mit Paprika würzen.|https://www.loveandlemons.com/vegetarian-chili-recipe/
llprimavera|Pasta Primavera mit Spargeln und Erbsen|v|pasta||penne 50,spargel 45,zucchetti 40,tomate 40,tkerbsen 30,kaese 20,zwiebel 12,oel 5||Chiliflocken weglassen, Zitrone separat reichen.|https://www.loveandlemons.com/pasta-primavera/
llratatouille|Ratatouille mit Kichererbsen und Reis|v|reis|h|aubergine 55,zucchetti 55,tomate 60,peperoni 30,zwiebel 15,kicher 60,reis 45,oel 6||Kichererbsen ergänzen das Rezept mit Eiweiss.|https://www.loveandlemons.com/ratatouille-recipe/
lltomate|Tomatensuppe mit Mozzarella-Brot|v|brot|hu|tomate 120,pelati 60,kicher 45,zwiebel 15,brot 70,mozzarella 28,oel 4||Kichererbsen mitpürieren, sie machen die Suppe sämig.|https://www.loveandlemons.com/creamy-tomato-soup/
llmuscheln|Gefüllte Muschelnudeln mit Spinat und Ricotta|v|pasta||muscheln 50,tkspinat 65,ricotta 60,pelati 90,kaese 10||Für grosse Gruppen Cannelloni nehmen oder schichten.|https://www.loveandlemons.com/stuffed-shells-recipe/
riz|Riz Casimir mit Poulet|p|reis||reis 45,poulet 75,apfel 60,rahm 35,bouillon 50,mehl 4|Curry mit Kichererbsen;kicher 90|Mildes Curry verwenden, Mandeln weglassen.|LM200609_53/riz-casimir/
ghackets|Ghackets mit Hörnli und Apfelmus|r|pasta||hoernli 45,rindhack 75,zwiebel 20,rueebli 30,apfel 130,kaese 15,bouillon 50,tompuree 6|Linsen-Ghackets;linsegruen 35|Bouillon statt Rotwein nehmen.|LM200903_89/ghackets-mit-hoernli-und-apfelmus/
rueeblireis|Pouletgeschnetzeltes mit Rüebli-Reis|p|reis||reis 45,poulet 75,rueebli 90,zwiebel 15,rahm 40,bouillon 120|Tofuwürfel an Rahmsauce;tofu 75|Rezept von Swissmilk eigens für Kinder.|SM2019_KITA_06/poulet-geschnetzeltes-mit-rueebli-reis/
hackmais|Gemüse-Hackbällchen auf Polenta-Tätschli|r|mais||polenta 45,rindhack 65,rueebli 60,milch 100,ei 0.5,kaese 12,zwiebel 10|Bohnenbällchen;kidney 90|Polenta am Vortag kochen und ausstreichen.|SM2019_KITA_10/gemuese-hackbaellchen-auf-mais-taetschli/
wirzpasta|Penne mit Wirz-Hackfleisch-Sauce|r|pasta||penne 50,rindhack 60,wirz 70,zwiebel 15,rahm 40,bouillon 50,kaese 10|Sauce mit Linsen;linsegruen 35|Wirz sehr fein schneiden, dann essen ihn auch Skeptische.|SM2019_KITA_07/pasta-mit-wirz-hackfleischsauce/
bolo|Spaghetti Bolognese|r|pasta||spaghetti 50,rindhack 70,pelati 80,rueebli 30,sellerie 15,zwiebel 20,kaese 12,tompuree 6|Linsen-Bolognese;linsegruen 35|Bouillon statt Rotwein nehmen.|LM200105_44_MEN10526/spaghetti-bolognese/
lasagne|Lasagne al forno|r|pasta||lasagne 45,rindhack 70,pelati 90,rueebli 25,sellerie 15,milch 100,mehl 6,butter 8,kaese 15|Lasagne mit Linsen;linsegruen 35|Lässt sich am Vortag einschichten.|SM2017_DIVE_15/lasagne/
fajitas|Fajitas mit Hackfleisch und Gemüse|r|brot||tortilla 65,rindhack 70,peperoni 60,tomate 60,mais 40,eisberg 30,kaese 15,cremefraiche 20|Füllung mit roten Bohnen;kidney 90|Chili weglassen. Die Kinder füllen selber.|SM2021_DIVE_40/fajitas/
stockhack|Kartoffelstock mit Hackbällchen und Rüebli|r|kartoffel||kartoffel 220,rindhack 75,rueebli 70,milch 70,butter 5,ei 0.2,paniermehl 6,bouillon 40|Linsenbällchen;linserot 35|Bällchen im Ofen garen statt braten.|LM201003_60/kartoffelstock-mit-hackbaellchen/
ofenpoulet|Pouletschenkel mit Kartoffeln und Kürbis vom Blech|p|kartoffel||kartoffel 200,pouletschenkel 130,kuerbis 110,oel 6|Kichererbsen vom Blech;kicher 90|Fleisch für die Kleinen vom Knochen lösen.|https://www.swissmilk.ch/de/rezepte/LM201111_38/pouletschenkel-mit-ofengemuese/
gulasch|Rindsgulasch mit Wurzelgemüse und Kartoffeln|r|kartoffel||kartoffel 200,rind 75,rueebli 70,lauch 30,zwiebel 30,tompuree 8,bouillon 60|Bohnengulasch;borlotti 90|Bouillon statt Wein, Nüsse weglassen. Gut am Vortag.|LM201201_19/gemuese-rindfleisch-gulasch/
chilicon|Mildes Chili con Carne mit Brot|r|brot|h|rindhack 65,kidney 50,maisdose 45,pelati 100,kartoffel 40,zwiebel 20,cremefraiche 15,brot 50|Chili sin Carne;linserot 30|Ohne Chili kochen, Schärfe separat dazustellen.|LM201511_23/chili-con-carne/
hackbraten|Gemüse-Hackbraten mit Bohnen und Reis|s|reis||reis 45,rindhack 45,schwein 30,bohnen 60,maisdose 25,peperoni 25,brot 10,milch 15,bouillon 40|Linsenbraten;linsegruen 35|Bouillon statt Weisswein nehmen.|LM201210_62/gemuese-hackbraten/
zuercher|Pouletgeschnetzeltes Zürcher Art mit Rösti|p|kartoffel||kartoffel 220,poulet 75,champignon 40,apfel 25,rahm 40,zwiebel 10,bouillon 40|Geschnetzeltes aus Tofu;tofu 75|Bouillon statt Weisswein nehmen.|LM200206_07/pouletgeschnetzeltes-nach-zuercher-art/
spargelhoernli|Ghackets mit Hörnli und Spargeln|r|pasta||hoernli 45,rindhack 65,spargel 90,rueebli 35,rahm 25,kaese 15,bouillon 100|Linsen-Ghackets;linsegruen 35|Alles in einem Topf, wenig Abwasch.|SM2019_SPAR_02/ghackets-mit-hoernli-und-spargeln/
kuerbishoernli|Ghackets mit Hörnli und Kürbis|r|pasta||hoernli 45,rindhack 70,kuerbis 110,tompuree 6,rahm 20,kaese 10,bouillon 20|Linsen-Ghackets;linsegruen 35|Den Kürbis grob raffeln, er verschwindet in der Sauce.|LM201311_90_B/ghackets-mit-hoernli-und-kuerbis/
onepotreis|One-Pot-Reis mit Poulet und Lauch|p|reis||reis 45,pouletschenkel 120,rueebli 40,lauch 50,zwiebel 20,rahm 35,bouillon 80|Reis mit Borlottibohnen;borlotti 90|Fleisch vom Knochen lösen und unter den Reis mischen.|SM2021_OUTD_12/one-pot-reis-mit-poulet/
stunggis|Stunggis, Nidwaldner Eintopf|s|kartoffel||kartoffel 130,schwein 75,wirz 60,rueebli 60,lauch 50,zwiebel 20,bouillon 80|Eintopf mit Borlottibohnen;borlotti 90|Geht auch mit Rindfleisch.|LM200303_31_b/stunggis-nidwalder-eintopf/
couscouspoulet|Gemüse-Couscous mit Poulet|p|getreide||couscous 45,pouletschenkel 120,SAISON 130,bouillon 120|Couscous mit Kichererbsen;kicher 90|Curry und Ingwer nur zart dosieren.|LM201312_32/gemuese-couscous-mit-poulet/
fischstaebli|Selbst gemachte Fischstäbli mit Kartoffeln|f|kartoffel|b|kartoffel 200,fischfilet 75,paniermehl 10,ei 0.25,oel 8,quark 40|Gemüsestäbli;sellerie 90|Im Ofen backen. Ohne Sesam und Erdnüsse zubereiten.|LM201512_71_A/fischstaebchen/
lachsnudeln|Tagliatelle mit Lachs|f|pasta||nudeln 50,lachs 40,zwiebel 15,rahm 40,tkerbsen 50,bouillon 25|Tagliatelle mit Erbsen und Käse;kaese 25|Bouillon statt Weisswein. Erbsen dazugeben.|SM2021_W-CH_04/tagliatelle-mit-lachs/
lauchfisch|Teigwaren mit Lauch und Fisch|f|pasta||penne 50,fischfilet 75,lauch 70,rahm 35,bouillon 25|Teigwaren mit Lauch und Borlottibohnen;borlotti 90|Filets vor dem Braten auf Gräten prüfen.|LM201401_32/pasta-mit-lauch-und-fisch/
zitronenfisch|Fisch mit Zitronenreis und Spinat|f|reis||reis 45,fischfilet 75,spinat 130,butter 5|Paniertes Ei auf Spinat;ei 1|Der Fisch gart auf dem Spinat, das bleibt saftig.|LM201211_86/fisch-mit-zitronenreis-und-spinat/
fischspinat|Forelle auf Rahmspinat mit Salzkartoffeln|f|kartoffel||kartoffel 220,fischfilet 75,tkspinat 120,zwiebel 15,rahm 20|Spiegelei auf Rahmspinat;ei 1|Mit tiefgekühltem Spinat das ganze Jahr möglich.|LM200704_66_A/fisch-auf-spinat/
fischtopf|Fisch-Gemüse-Topf|f|kartoffel||kartoffel 150,fischfilet 75,SAISON 130,rahm 30,bouillon 50|Gemüsetopf mit Kichererbsen;kicher 90|Fisch nur drei bis vier Minuten ziehen lassen.|LM200204_35_a/fisch-gemuese-topf/
knusperfisch|Knusperfisch auf Kohlrabi, Rüebli und Krautstiel|f|kartoffel||kartoffel 180,fischfilet 75,kohlrabi 50,rueebli 50,krautstiel 60,mehl 5,butter 5|Gemüse mit Käseschnitte;kaese 30|Dazu passt Kräuterquark.|LM201511_72_A/knusperfisch-auf-gemuese/
forellenquark|Forellenquark mit Gschwellti|f|kartoffel||kartoffel 230,forelle 40,quark 70,apfel 30,zwiebel 8|Kräuterquark mit Ei;ei 1|Kalt vorzubereiten, praktisch bei wenig Personal.|LM201403_69_A/forellenquark-mit-gschwellti/
fischhaube|Forellenfilet mit Tomaten-Zucchetti-Haube|f|kartoffel||kartoffel 200,fischfilet 75,tomate 60,zucchetti 50,kaese 8,paniermehl 6,cremefraiche 20|Gefüllte Zucchetti;mozzarella 40|Kartoffeln in der Schale im Ofen mitbacken.|LM201405_56/forellenfilets-mit-gemuesehaube/
aelpler|Älplermagronen mit Apfelmus|v|pasta||hoernli 40,kartoffel 90,kaese 35,rahm 20,zwiebel 25,apfel 120||Vollkornhörnli untermischen fällt kaum auf.|LM200309_57_A/aelplermagronen/
gemlasagne|Gemüselasagne|v|pasta||lasagne 45,SAISON 160,milch 100,mozzarella 30,kaese 8,mehl 6,butter 8||Gemüse klein würfeln.|KO2021_SBLV_15/gemueselasagne/
gemwaehe|Gemüsewähe mit Zucchetti und Mais|v|teig||vollmehl 45,butter 18,zucchetti 90,maisdose 30,tomate 25,ei 0.6,milch 40,kaese 15||Teig halb mit Ruchmehl machen.|SM2020_DIVE_61/gemuesewaehe/
gemkuchen|Gemüsekuchen mit Quarkguss|v|teig||vollmehl 45,butter 18,SAISON 130,quark 35,ei 0.4,milch 25,kaese 12||Von Swissmilk für Kinder entwickelt.|SM2019_KITA_04/gemuesekuchen/
dal|Mildes Linsen-Dal mit Reis|v|reis|h|linserot 45,reis 40,pelati 60,zwiebel 25,rueebli 40,joghurt 40,bouillon 120||Mildes Curry, Joghurt separat reichen.|SM2023_DIVE_114/linsen-dal/
linsenchili|Linsen-Chili mit Mais und Tortillas|v|brot|h|linserot 40,kidney 45,maisdose 45,pelati 80,peperoni 35,tortilla 50,cremefraiche 20||Ohne Chiliflocken kochen.|KO2023_SBLV_15/linsen-chili/
linsencurry|Linsen-Gemüse-Curry mit Reis|v|reis|h|linsegruen 35,reis 40,SAISON 130,apfel 30,rahm 40,bouillon 80||Mandeln weglassen.|SM2019_KITA_09/linsen-gemuese-curry/
chilisin|Ofen-Chili sin Carne mit Polenta|v|mais|h|kidney 80,polenta 40,rueebli 50,sellerie 40,champignon 40,pelati 80,zwiebel 20,cremefraiche 20||Mild würzen. Peperoni im Winter durch Rüebli ersetzen.|SM2020_GEOF_11/chili-sin-carne-aus-dem-ofen/
kichercurry|Kichererbsen-Curry mit Reis|v|reis|h|kicher 100,reis 40,pelati 80,zwiebel 25,rueebli 40,joghurt 40||Garam Masala genügt als Gewürz.|SM2025_DIVE_46/kichererbsen-curry/
linsenbolo|Spaghetti mit Linsen-Bolognese|v|pasta|h|spaghetti 45,linsegruen 40,pelati 90,rueebli 45,sellerie 30,zwiebel 20,kaese 12||Bouillon statt Rotwein nehmen.|SM2021_DIVE_08/linsen-bolognese/
falafel|Falafel aus dem Ofen im Fladenbrot|v|brot|h|kicher 100,brot 60,joghurt 45,zwiebel 15,kabis 40,rueebli 30,oel 6||Backen statt frittieren. Kichererbsen am Vortag einlegen.|LM201301_38/falafel/
kuerbisrisotto|Kürbisrisotto|v|reis||risotto 50,kuerbis 110,zwiebel 15,milch 50,kaese 15,bouillon 150||Butternuss muss geschält werden, Hokkaido nicht.|KO2021_SBLV_39/kuerbisrisotto/
kuerbisgnocchi|Kürbisgnocchi mit Käse|v|kartoffel||kartoffel 110,kuerbis 90,mehl 50,ei 0.25,butter 8,kaese 15||Für grosse Gruppen am Vortag formen.|SM2021_DIVE_39/kuerbisgnocchi/
kuerbissuppe|Kürbissuppe mit Käsebrot|v|brot|u|kuerbis 160,rueebli 30,kartoffel 40,zwiebel 15,bouillon 130,cremefraiche 20,brot 70,kaese 30||Mild mit Curry würzen.|LM201010_45/kuerbissuppe/
spinatspaetzli|Spinatspätzli mit Käse|v|teig||mehl 60,ei 0.8,tkspinat 50,milch 20,kaese 20,zwiebel 15||Spinat gleich in den Teig pürieren.|SM2023_DIVE_54/spinatspaetzli/
kaesespaetzli|Käsespätzli mit Röstzwiebeln|v|teig||mehl 55,ei 0.6,kaese 40,zwiebel 35,butter 5||Röstzwiebeln separat reichen.|LM201311_73/kaesespaetzli/
roesti|Kartoffel-Rüebli-Rösti mit Spiegelei|v|kartoffel||kartoffel 220,rueebli 50,ei 1,butter 6||In grossen Mengen auf dem Blech backen.|LM200911_74/scheibenroesti-mit-spiegeleiern/
ratatouille|Ratatouille mit Polenta|v|mais||polenta 45,zucchetti 60,aubergine 50,peperoni 50,tomate 60,milch 70,kaese 15,zwiebel 15||Gemüse klein schneiden.|SM2021_DIVE_49/ratatouille/
sommerlasagne|Sommer-Lasagne|v|pasta||lasagne 45,aubergine 50,peperoni 60,tomate 60,zucchetti 50,milch 90,mehl 6,butter 6,kaese 12||Lässt sich am Vortag einschichten.|LM201009_78/sommergemuese-lasagne-vegetarische-lasagne/
fotzel|Fotzelschnitten mit Apfelmus|v|brot|z|brot 80,ei 0.6,milch 50,apfel 160,zucker 6,butter 5||Ideal, um altes Brot zu verwerten.|LM201501_61_B/fotzelschnitten/
omeletten|Omeletten mit Apfelmus und Zimt|v|teig|z|mehl 45,ei 0.5,milch 90,butter 7,apfel 150||Teig 30 Minuten ruhen lassen.|HWL_TEIG1996_02/omeletten/
griess|Griessschnitten mit Saisongemüse|v|getreide||griess 45,milch 170,quark 20,ei 0.4,kaese 20,SAISON 120,butter 6||Ohne Schinken zubereiten. Masse am Vortag kochen.|LM201505_25/griessschnitten-mit-gemuese/
milchreis|Milchreis mit warmen Beeren|v|reis|z|milchreis 50,milch 260,tkbeeren 80,zucker 8||Regelmässig rühren oder im Ofen garen.|KO2020_SBLV_76/milchreis/
pilzrisotto|Pilz-Gemüse-Risotto|v|reis||risotto 50,champignon 45,rueebli 45,lauch 30,rahm 20,kaese 12,bouillon 160,paniermehl 5||Haselnüsse weglassen.|SM2019_KITA_12/pilz-gemuese-risotto-mit-kraeuter-broesmeli/
schiffli|Kartoffel-Schiffli mit Gemüsequark|v|kartoffel||kartoffel 240,rueebli 40,pastinake 30,quark 50,kaese 15,zwiebel 8||Kinder ab etwa 7 Jahren können die Schiffli selber füllen.|SM2019_KITA_11/kartoffel-schiffchen/
spargelrisotto|Spargelrisotto|v|reis||risotto 50,spargel 100,zwiebel 15,kaese 15,rahm 20,bouillon 160||Bouillon statt Weisswein nehmen.|LM201505_9/spargelrisotto/
spargelpasta|Zitronige Penne mit Spargeln|v|pasta||penne 50,spargel 100,zwiebel 15,rahm 40,kaese 18||In zwanzig Minuten fertig.|SM2023_DIVE_17/spargelpasta/
baerlauchrisotto|Bärlauchrisotto|v|reis||risotto 50,baerlauch 15,zwiebel 15,rahm 20,kaese 18,bouillon 140,oel 6||Bärlauch nur aus sicherer Quelle kaufen, Verwechslungsgefahr.|LM201203_40/baerlauchrisotto/
lauchgratin|Lauch-Kartoffel-Gratin|v|kartoffel||kartoffel 180,lauch 110,milch 100,mehl 6,butter 8,kaese 22||Lauch zuerst weich dünsten.|LM_div_0614_01/lauchgratin/
kartoffelgratin|Kartoffel-Gemüse-Gratin|v|kartoffel||kartoffel 200,SAISON 100,ei 0.7,milch 40,rahm 30,kaese 22||Gschwellti vom Vortag verwenden.|LM201103_86/kartoffel-gemuese-gratin/
broccoligratin|Teigwaren-Gratin mit Broccoli und Tomaten|v|pasta||hoernli 50,broccoli 70,tomate 60,rahm 35,quark 20,kaese 15,zwiebel 10||Broccoli nur knapp vorkochen.|LM200509_44/teigwaren-gemuese-gratin/
blumenkohlgratin|Blumenkohlgratin mit Kartoffeln|v|kartoffel||kartoffel 150,blumenkohl 170,milch 60,kaese 35,paniermehl 10||Reibkäse statt Fonduemischung, dann ohne Alkohol.|LM200104_35_MEN104B034B/blumenkohlgratin/
minestrone|Minestrone mit Bohnen und Brot|v|brot|hu|borlotti 60,rueebli 40,lauch 30,sellerie 30,wirz 30,hoernli 15,bouillon 250,kaese 20,brot 60||Speck weglassen, dafür mehr Bohnen.|HWL_CHKL2003_16/minestrone/
sommerminestrone|Sommer-Minestrone mit Brot|v|brot|hu|borlotti 60,bohnen 35,zucchetti 40,tomate 50,kartoffel 40,hoernli 12,bouillon 230,kaese 18,brot 60||Gemüsebouillon nehmen und Haselnüsse weglassen.|KB_SP2004_102_D/sommer-minestrone-tessiner-gemuesesuppe/
friedrice|Gebratener Reis mit Gemüse und Ei|v|reis||reis 45,ei 0.9,SAISON 130,tkerbsen 30,sojasauce 8,milch 10||Erdnüsse weglassen. Reis am Vortag kochen.|SM2021_DIVE_42/fried-rice/
tofureis|Safranreis mit Ofen-Tofu und Joghurt|v|reis|h|reis 45,tofu 75,SAISON 120,joghurt 70,sojasauce 5||Haselnüsse durch Paniermehl ersetzen.|SM2021_OPTE_10/safranreis-mit-tofu-und-joghurt/
krautwaehe|Krautstiel-Wähe|v|teig||vollmehl 45,butter 18,krautstiel 90,quark 45,kaese 18,ei 0.4,zwiebel 12||Ohne Schinken zubereiten.|SM2023_DIVE_60/krautstiel-waehe/
linsensuppe|Rüebli-Linsen-Suppe mit Vollkornbrot|v|brot|hu|linserot 35,rueebli 130,zwiebel 15,bouillon 230,joghurt 35,brot 70||Chili weglassen, Joghurt obendrauf.|SM2021_DIVE_67/linsensuppe/
gemsuppe|Bunte Gemüse-Kartoffelsuppe mit Brot|v|brot|u|kartoffel 80,rueebli 40,pastinake 30,wirz 30,milch 110,bouillon 110,kaese 25,brot 70||Nur einen Viertel pürieren, so bleiben Stückli.|LM201301_14/bunte-gemuese-kartoffelsuppe/
maluns|Maluns mit Apfelmus und Bergkäse|v|kartoffel||kartoffel 200,mehl 25,butter 12,apfel 120,kaese 25||Ohne Salsiz zubereiten.|LM201011_77/kartoffel-maluns/
pilzpolenta|Polenta mit Pilzragout|v|mais||polenta 45,champignon 100,rueebli 25,lauch 20,milch 90,kaese 20,butter 8||Bouillon statt Weisswein nehmen.|LM201409_27/polenta-mit-pilzragout/
flammkuchen|Gemüse-Flammkuchen|v|teig||vollmehl 65,cremefraiche 35,SAISON 110,zwiebel 15,kaese 15||Fertigteig spart eine Stunde.|LM201306_12/gemuese-flammkuchen-vegetarisch/
pizza|Pizza mit Peperoni und Tomaten|v|teig||pizzateig 110,tompuree 10,peperoni 50,tomate 60,mozzarella 35,kaese 12||Die Kinder belegen selber.|LM201106_75/pizza-mit-gemuese/
strudel|Gemüsestrudel mit Bergkäse|v|teig||mehl 35,SAISON 140,apfel 30,kaese 30,ei 0.2,butter 10||Fertigen Strudelteig verwenden spart Zeit.|LM200604_17/gemuesestrudel/
wurzelschnitzel|Sellerie- und Randenschnitzel mit Kartoffelstock|v|kartoffel|b|kartoffel 220,sellerie 60,randen 60,paniermehl 15,ei 0.2,milch 45,butter 5,cremefraiche 15||Im Ofen backen, Nüsse weglassen.|LM200910_28/kartoffelstock-mit-sellerie-und-randen-schnitzeln/
couscouspfanne|Couscous-Pfanne mit Kichererbsen|v|getreide|h|couscous 45,kicher 70,rueebli 70,lauch 40,zwiebel 15,bouillon 100,joghurt 30||Kichererbsen sorgen für Eiweiss.|LM200204_37_c/couscous-pfanne/
linseneintopf|Linseneintopf mit Rüebli und Kartoffeln|v|kartoffel|h|linsegruen 45,kartoffel 100,rueebli 60,sellerie 40,zwiebel 15,bouillon 180,joghurt 25||Alles in einem Topf.|LM201211_20/linseneintopf-mit-gemuese-one-pot/
spinatpasta|Penne mit Spinat und Cherrytomaten|v|pasta||penne 50,spinat 70,tomate 60,rahm 15,kaese 20,zwiebel 15||In 25 Minuten fertig.|SM2021_DIVE_19/pasta-mit-spinat/
sommergschwellti|Gschwellti mit Ratatouille-Quark|v|kartoffel||kartoffel 250,quark 100,peperoni 30,gurke 30,zwiebel 10||Kalt vorzubereiten, gut an heissen Tagen.|https://swissmilk.ch/de/rezepte/LM201107_76/gschwellti-mit-ratatouille-quark
pizokel|Quarkpizokel mit Rahmspinat|v|teig||mehl 50,quark 45,ei 0.7,tkspinat 90,rahm 20,kaese 12,zwiebel 12||Geht mit tiefgekühltem Spinat das ganze Jahr.|SM2026_DIVE_31/quarkpizokel/
sugo|Penne mit Tomatensugo und Mozzarella|v|pasta||penne 55,pelati 110,rueebli 30,zwiebel 20,mozzarella 40||Rüebli fein in den Sugo raffeln.|SM2023_SUGR_08/tomatensauce/
knoepflitopf|Knöpfli-Gemüse-Eintopf|v|teig||mehl 60,ei 0.6,milch 15,SAISON 130,apfel 20,zwiebel 12,bouillon 40,rahm 25||Ohne Speck gerechnet. Knöpfli am Vortag kochen, dann geht es schnell.|LM201501_18/knoepfli-gemuese-eintopf/
kaeseknoepfli|Käseknöpfli mit Kürbis und Äpfeln|v|teig||mehl 65,ei 0.7,kaese 22,kuerbis 60,apfel 70,zwiebel 10,butter 5||Äpfel nur kurz mitbraten, damit sie ganz bleiben.|LM201309_68/apfel-kuerbis-gemuese-mit-kaeseknoepfli/
capuns|Capuns aus dem Ofen|v|teig||krautstiel 90,mehl 55,milch 55,ei 0.5,kaese 22,rahm 25,zwiebel 5||Ohne Salsiz gerechnet. Kinder können beim Einrollen helfen.|SM2019_DIVE_15/capuns-aus-dem-ofen/
kabisknoepfli|Knöpfli-Pfanne mit Kabis|v|teig||mehl 60,ei 0.6,kabis 90,zwiebel 15,kaese 18,oel 5||Ohne Speck gerechnet. Kabis fein hobeln und weich dämpfen.|https://swissmilk.ch/de/rezepte/LM200910_60_B/kabis-knoepfli-pfanne
zucchettiburger|Zucchetti-Kichererbsen-Burger|v|brot|h|kicher 70,zucchetti 50,mehl 8,brot 70,tomate 40,kopfsalat 10,oel 7||Ohne Pinienkerne und Nussöl gerechnet. Tätschli im Ofen backen.|https://migusto.migros.ch/de/rezepte/zucchetti-kichererbsen-burger/114495
linsenwrap|Wraps mit Linsenhummus, Rüebli und Randen|v|brot|h|linsegruen 35,sesam 8,tortilla 80,rueebli 30,randen 45,rotkabis 20,kopfsalat 15,oel 5||Kinder füllen ihren Wrap selbst.|https://migusto.migros.ch/de/rezepte/linsen-hummus-wrap/19460468
bohnenburger2|Bohnen-Broccoli-Tätschli mit Tomate und Mozzarella|v|getreide|h|borlotti 70,broccoli 55,couscous 35,ei 0.4,mozzarella 25,tomate 50,oel 6||Mit Mozzarella statt Burrata gerechnet. Im Ofen backen.|https://migusto.migros.ch/de/rezepte/bohnen-broccoli-burger
kichertaetschli|Kichererbsen-Tätschli mit Ofenkartoffeln|v|kartoffel|h|kicher 90,kartoffel 200,zwiebel 10,mehl 12,ei 0.2,oel 8||Statt Fertigfrites Kartoffelschnitze auf dem Blech backen.|https://migusto.migros.ch/de/rezepte/kichererbsentaetschli-mit-pommes-frites
linsentaetschli|Linsen-Tätschli mit Rüebligemüse und Joghurtsauce|v|kartoffel|h|linsegruen 40,paniermehl 18,ei 0.4,rueebli 110,kartoffel 150,joghurt 35,oel 7||Masse 15 Minuten ruhen lassen, dann hält sie besser.|https://migusto.migros.ch/de/rezepte/linsentaetschli-mit-salat/19533652
linsenburger|Linsenburger mit Rüebli und Käse|v|brot|h|linserot 35,rueebli 40,mozzarella 18,mehl 14,ei 0.2,brot 70,kopfsalat 10,tompuree 8,oel 6||Linsen gut abtropfen lassen, sonst wird die Masse zu weich.|SM2024_DIVE_34/linsenburger/
quiche|Saisongemüse-Quiche|v|teig||kuchenteig 70,SAISON 140,ei 0.5,milch 50,kaese 15||Gemüse klein würfeln und vorher kurz dämpfen.|SM2020_DIVE_62/gemuesequiche/
gnocchiauflauf|Gnocchi-Auflauf mit Spinat, Tomaten und Ricotta|v|kartoffel||gnocchi 130,tkspinat 80,tomate 55,ricotta 50,kaese 12,zwiebel 12||Gut am Vortag vorzubereiten.|LM200411_60_A/gnocchi-auflauf-mit-gemuese/
ofengemuesequark|Ofenkartoffeln und Saisongemüse mit Quarkdip|v|kartoffel||kartoffel 200,SAISON 150,quark 80,oel 8||Auf zwei Blechen backen, damit das Gemüse nicht dämpft.|LM200803_40/ofengemuese-mit-quark-dip/
pastetlivegi|Pastetli mit Quark-Gemüse-Füllung|v|teig||pastetli 60,quark 65,kaese 18,maisdose 40,lauch 40,tomate 35,zwiebel 10||Pastetli erst kurz vor dem Essen füllen.|LM201309_17/pastetli-vegetarisch-mit-quark-gemuese-fuellung/
greenpie|Wurzelgemüse unter Spinat-Kartoffelstock|v|kartoffel||kartoffel 200,tkspinat 35,milch 25,butter 8,lauch 30,rueebli 60,sellerie 40,randen 30,tompuree 8,bouillon 50||Der grüne Kartoffelstock kommt bei Kindern als «Monsterhaube» gut an.|https://migusto.migros.ch/de/rezepte/green-sheperd-s-pie/19482016
reislinsen|Reis-Linsen-Pfanne mit Broccoli|v|reis|h|reis 32,linsegruen 28,broccoli 90,zwiebel 25,oel 7||Mit Broccoli statt Romanesco, ohne Chili und mit Öl statt Butter gerechnet.|https://fooby.ch/de/rezepte/29386/reis-linsen-gemuesepfanne
linsenlauch|Linsen-Lauch-Pfanne mit Brotwürfeli|v|brot|h|linsegruen 45,lauch 80,brot 50,zwiebel 12,bouillon 110,rahm 20,oel 6||Oliven getrennt anbieten, nicht alle Kinder mögen sie.|https://fooby.ch/de/rezepte/29649/linsen-lauch-pfanne
wurzeleintopf|Wurzelgemüse-Eintopf mit Linsen|v|kartoffel|h|suesskart 90,pastinake 70,randen 45,linsegruen 35,zwiebel 12,oel 5||Ohne Wein gerechnet. Joghurt nach Wunsch dazu.|https://fooby.ch/de/rezepte/24219/gemuese-eintopf-mit-linsen
hummustopf|Kartoffel-Rüebli-Eintopf mit Hummus|v|kartoffel|h|kartoffel 180,rueebli 60,kicher 80,pelati 80,sesam 5,zwiebel 12,oel 7||Ohne Pinienkerne gerechnet, Curry mild dosieren.|https://fooby.ch/de/rezepte/28593/gemuese-eintopf-mit-hummus
kichercouscous|Tomaten-Eintopf mit Kichererbsen und Couscous|v|getreide|h|kicher 90,couscous 45,pelati 130,bouillon 90,zwiebel 12,oel 5||Alles in einem Topf, in 30 Minuten fertig.|https://fooby.ch/de/rezepte/27723/eintopf-mit-kichererbsen-und-perl-couscous
suesslinsen|Süsskartoffel-Linsen-Tätschli mit Reis|v|reis|h|suesskart 90,linserot 35,reis 40,zwiebel 15,sesam 5,SAISON 80,oel 7||Masse eine Stunde kühl stellen, dann im Ofen backen.|https://fooby.ch/de/rezepte/20866/suesskartoffel-linsen-patties
kuerbisdal|Kürbis-Dal mit Kartoffeln und Spinat|v|kartoffel|h|kuerbis 130,kartoffel 110,linsegruen 28,kokos 45,tkspinat 30,bouillon 35,zwiebel 12,oel 5||Ohne Cashewnüsse und mit mildem Curry gerechnet.|https://fooby.ch/de/rezepte/27588/kuerbis-dal
reisauflauf|Gemüse-Reis-Auflauf|v|reis||reis 50,SAISON 140,milch 80,ei 0.4,butter 6,kaese 12||Auch gut mit Reis vom Vortag, wenn er rasch gekühlt wurde.|KB_BB_1995_101/gemueseauflauf/
tortellini|Tortellini-Auflauf mit Gemüsesauce|v|pasta||tortellini 100,lauch 25,rueebli 40,sellerie 40,pelati 80,rahm 20,kaese 10,zwiebel 12||Vegetarische Füllung wählen und Allergene auf der Packung prüfen.|SM2022_DIVE_72/tortellini-auflauf/
hirsebaellchen|Kartoffel-Hirse-Bällchen mit Broccolisauce|v|kartoffel|b|kartoffel 170,hirse 17,mehl 6,paniermehl 14,broccoli 70,quark 30,rueebli 30,cremefraiche 18,oel 6||Ohne Pesto gerechnet, weil Pesto oft Nüsse enthält.|https://api.swissmilk.ch/wp-content/uploads/2020/05/kita-kochen-fuer-kinder-kartoffel-hirse-baellchen-mit-broccoli-und-rueeblisauce-de.pdf
rotebohnen|Rote-Bohnen-Bratlinge mit Peperoni-Mais-Gemüse|v|reis|h|kidney 80,tofu 25,paniermehl 20,sesam 5,peperoni 60,maisdose 50,reis 40,oel 7||Stammt aus einer Sammlung für Grossküchen und lässt sich gut vorbereiten.|https://proveg.org/de/vegane-rezepte/rote-bohnen-bratlinge-mit-paprika-mais-gemuese-und-vollkornreis
pastetlipoulet|Pastetli mit Poulet und Erbsen|p|teig||pastetli 60,poulet 55,tkerbsen 55,champignon 40,rahm 35,bouillon 40,mehl 4,zwiebel 12|Pastetli mit Erbsen und Pilzen;tofu 70|Sauce und Pastetli bis zum Schöpfen getrennt halten.|https://migusto.migros.ch/de/rezepte/pastetli-mit-poulet-und-erbsen
shepherd|Shepherd's Pie mit Rindfleisch und Erbsen|r|kartoffel||rindhack 60,kartoffel 200,rueebli 30,champignon 35,tkerbsen 30,milch 30,butter 8,tompuree 6,bouillon 30,zwiebel 12|Linsen unter Kartoffelstock;linsegruen 35|Mit Rind statt Lamm und ohne Speck gerechnet.|https://migusto.migros.ch/de/rezepte/shepherd-s-pie/18716107
nuggets|Cornflakes-Poulet-Nuggets mit Gemüsereis|p|reis|b|pouletbrust 65,cornflakes 12,ei 0.2,reis 45,SAISON 80,bouillon 110,quark 45,oel 6|Cornflakes-Tofu mit Gemüsereis;tofu 75|Im Ofen statt in der Pfanne backen.|https://api.swissmilk.ch/wp-content/uploads/2020/07/kita-kochen-fuer-kinder-cornflakes-poulet-nuggets-mit-gemuesereis-de.pdf
kuerbishack|Kartoffel-Kürbis-Auflauf mit Hackfleisch|r|kartoffel||rindhack 50,kartoffel 150,kuerbis 110,milch 12,butter 5,tompuree 8,bouillon 40,paniermehl 5,zwiebel 10|Kartoffel-Kürbis-Auflauf mit Linsen;linsegruen 35|Rezept aus der Kita- und Hortküche, gut vorzubereiten.|SM2019_KITA_03/kartoffel-kuerbis-auflauf-mit-hackfleisch/
couscousauflauf|Couscous-Auflauf mit Kürbis und Poulet|p|getreide||pouletbrust 60,kuerbis 110,zucchetti 40,couscous 40,frischkaese 25,bouillon 30,zwiebel 15,oel 7|Couscous-Auflauf mit Kichererbsen;kicher 90|Ohne Mandeln gerechnet.|SM2018_ALLT_09/couscous-auflauf-mit-gemuese-und-poulet/
bakedpotato|Ofenkartoffeln mit Gemüse-Hackfleischsauce|r|kartoffel||kartoffel 230,rindhack 50,SAISON 70,rueebli 20,pelati 60,tompuree 5,bouillon 25,zwiebel 10,oel 4|Ofenkartoffeln mit Linsensauce;linsegruen 35|Mit Bouillon statt Wein gerechnet.|SM2018_ALLT_02/baked-potatoes-mit-gemuese-hackfleischsauce/
pouletgratin|Teigwaren-Gratin mit Poulet und Wurzelgemüse|p|pasta||penne 45,pouletbrust 60,rueebli 60,sellerie 30,lauch 15,tompuree 15,bouillon 35,rahm 30,kaese 14,zwiebel 10|Teigwaren-Gratin mit Linsen;linserot 35|Kinder können das Gemüse raffeln.|LM200604_70_A/poulet-gemuese-gratin-mit-teigwaren/
hutspot|Hutspot, Rüebli-Kartoffel-Topf mit Rind|r|kartoffel||rind 75,rueebli 120,kartoffel 200,zwiebel 25|Rüebli-Kartoffel-Topf mit Bohnen;borlotti 90|Das Fleisch braucht gut zwei Stunden, am besten am Vortag kochen.|LM200405_54_B/hutspot-eintopf-mit-rindfleisch/
orangenreis|Orangenreis mit Poulet|p|reis||reis 55,poulet 65,orange 60,rueebli 50,bouillon 40,zwiebel 8,oel 5|Orangenreis mit Tofu;tofu 75|Ohne Chili und mit Rüebli ergänzt.|https://bettybossi.ch/de/rezepte/rezept/orangenreis-mit-poulet-10001215
kuerbislinsen|Kürbis-Linsen-Eintopf mit Pouletbällchen|p|brot|h|linsegruen 30,kuerbis 90,poulet 55,brot 45,tompuree 8,bouillon 150,zwiebel 12,oel 5|Kürbis-Linsen-Eintopf;linsegruen 20|Pouletfleisch fein hacken oder als Hackfleisch bestellen.|https://fooby.ch/de/rezepte/27025/kuerbis-linsen-eintopf-mit-hackbaellchen
hackbohnen|Hacktätschli mit Bohnen, Mais und Reis|r|reis|h|rindhack 55,borlotti 25,maisdose 25,reis 45,SAISON 90,zwiebel 10,oel 5|Bohnen-Mais-Tätschli mit Reis;kidney 80|Nur mit Rind gerechnet, ohne Brät und Tabasco.|https://migusto.migros.ch/de/rezepte/hacktaetschli-mit-bohnen-und-mais
fischcurry|Mildes Fischcurry mit Broccoli und Reis|f|reis||fischfilet 75,broccoli 100,kokos 50,reis 50,zwiebel 12,oel 5|Broccoli-Curry mit Kichererbsen;kicher 90|Nur milden Curry nehmen, Fisch erst am Schluss dazugeben.|https://migusto.migros.ch/de/rezepte/fischcurry-mit-broccoli
fischkuerbis|Fisch mit Kürbis, Apfel und Couscous|f|getreide||fischfilet 75,kuerbis 100,apfel 60,couscous 50,zwiebel 12,butter 5,bouillon 20|Kürbis und Apfel mit Kichererbsen;kicher 90|Schmeckt leicht süsslich, gut für Kinder, die selten Fisch essen.|LM201210_92/fisch-mit-kuerbis-und-apfel/
fischfenchel|Fisch-Fenchel-Gratin mit Kartoffeln|f|kartoffel||fischfilet 75,fenchel 110,kartoffel 160,milch 35,frischkaese 25,brot 15,butter 5|Fenchel-Gratin mit weissen Bohnen;borlotti 90|Fenchel fein hobeln und zuerst zugedeckt garen.|LM201411_72_B/fisch-fenchel-gratin/
kartoffelfisch|Forelle in der Kartoffelkruste|f|kartoffel|b|fischfilet 75,kartoffel 180,ei 0.2,mehl 6,cremefraiche 25,SAISON 80,oel 7|Kartoffelplätzli mit Quark;quark 80|Auf dem Blech backen, so gelingen viele Portionen gleichzeitig.|KO2021_SBLV_04/fisch-mit-kartoffelkruste/
fischragout|Safran-Fischragout auf Nudeln|f|pasta||nudeln 55,fischfilet 70,tomate 45,rahm 30,bouillon 60,kaese 6,zwiebel 8|Safran-Gemüse auf Nudeln;tkerbsen 70|Mit Bouillon statt Wein gerechnet.|LM200807_38/fischragout-auf-nudeln/
fischtaetschli|Fischtätschli mit Kartoffelstock|f|kartoffel|b|fischfilet 75,cornflakes 13,ei 0.2,kartoffel 190,milch 30,butter 6,rueebli 60,oel 5|Linsentätschli mit Kartoffelstock;linserot 35|Den Fisch vor dem Hacken auf Gräten prüfen.|https://bettybossi.ch/de/rezepte/rezept/fischtatschli-10004194
fischburger|Fisch-Gemüse-Burger im Vollkornbrot|f|brot|b|fischfilet 70,rueebli 25,fenchel 20,brot 85,ei 0.2,paniermehl 9,kopfsalat 10,joghurt 25,oel 6|Gemüseburger mit Bohnen;kidney 80|Kräuterjoghurt statt Mayonnaise dazu geben.|https://bettybossi.ch/de/rezepte/rezept/fisch-burger-10000699
peperonifisch|Peperoni-Kartoffel-Topf mit Fisch|f|kartoffel||fischfilet 75,peperoni 100,kartoffel 130,apfel 60,rahm 15,bouillon 30,butter 4|Peperoni-Kartoffel-Topf mit Bohnen;borlotti 90|Die Fischstücke am Schluss nur noch ziehen lassen.|LM201209_89/peperoni-eintopf-mit-fischfilets/
gelberreis|Fischknusperli mit gelbem Reis und Bohnen|f|reis|b|fischfilet 75,reis 50,bohnen 60,paniermehl 16,ei 0.3,mehl 6,bouillon 100,oel 7|Tofuknusperli mit gelbem Reis;tofu 75|Ohne Nüsse in der Panade gerechnet. Bohnen gut durchkochen.|https://migusto.migros.ch/de/rezepte/fisch-knusperli-mit-gelbem-reis
tomatenfisch|Fisch-Tomaten-Käse-Gratin mit Reis|f|reis||fischfilet 75,tomate 130,kaese 12,paniermehl 6,reis 50,butter 5|Tomaten-Mozzarella-Gratin mit Reis;mozzarella 40|Saft der Tomaten abgiessen, bevor die Kruste daraufkommt.|LM200806_75_A/fisch-tomaten-kaese-gratin-low-carb/`.split('\n').map(z=>{
  const [id,n,art,st,x,ing,vegi,tip,l]=z.split('|');const [vn,vi]=(vegi||'').split(';');
  return {id,n,art,k:art=='f'?'fisch':art=='v'?'vegi':'fleisch',st,x,ing,vn:vn||'',vi:vi||'',tip,url:l.startsWith('http')?l:SM+l};
});

// Beilage: id | Name | Art (s Salat oder Rohkost, u Suppe) | Zutaten
const BEILAGEN=`nuesslisalat|Nüsslisalat mit Ei|s|nuessli 30,ei 0.25,oel 5
rueeblisalat|Rüeblisalat mit Apfel|s|rueebli 60,apfel 20,oel 5
kabissalat|Kabissalat|s|kabis 60,oel 5
rotkabissalat|Rotkabissalat mit Apfel|s|rotkabis 50,apfel 20,oel 5
randensalat|Randensalat|s|randen 60,oel 5
selleriesalat|Selleriesalat mit Joghurt|s|sellerie 50,apfel 15,joghurt 15
chicoreesalat|Chicorée mit Mandarinen|s|chicoree 35,mandarine 35,joghurt 15
chinasalat|Chinakohlsalat|s|chinakohl 50,rueebli 15,oel 5
zuckerhutsalat|Zuckerhutsalat|s|zuckerhut 45,apfel 15,oel 5
sticks|Rüebli-Stängeli mit Kräuterquark|s|rueebli 65,quark 25
kohlrabisticks|Kohlrabi-Stängeli mit Quarkdip|s|kohlrabi 65,quark 25
kopfsalat|Kopfsalat mit Radiesli|s|kopfsalat 35,radiesli 15,oel 5
gurkensalat|Gurkensalat mit Joghurt|s|gurke 70,joghurt 15
tomatensalat|Tomatensalat|s|tomate 75,oel 5
bohnensalat|Bohnensalat, Bohnen gut gekocht|s|bohnen 65,zwiebel 5,oel 5
fenchelsalat|Fenchelsalat mit Apfel|s|fenchel 50,apfel 20,oel 5
eisbergsalat|Eisbergsalat mit Mais|s|eisberg 40,maisdose 15,oel 5
lattichsalat|Lattichsalat|s|lattich 45,oel 5
peperonisticks|Peperoni und Gurke zum Knabbern|s|peperoni 40,gurke 35
rueeblisuppe|Rüeblisuppe|u|rueebli 80,kartoffel 25,zwiebel 10,bouillon 150
lauchsuppe|Lauch-Kartoffel-Suppe|u|lauch 50,kartoffel 45,bouillon 150,milch 20
gemuesesuppe|Klare Suppe mit Saisongemüse|u|SAISON 80,bouillon 180
zucchettisuppe|Zucchettisuppe|u|zucchetti 90,zwiebel 10,bouillon 130,cremefraiche 8
kuerbissuppe|Kürbissuppe|u|kuerbis 90,zwiebel 10,bouillon 130,rahm 8
broccolisuppe|Broccolisuppe|u|broccoli 80,kartoffel 25,bouillon 140
tomatensuppe|Tomatensuppe|u|pelati 120,rueebli 20,zwiebel 10,bouillon 80
erbsensuppe|Grüne Erbsensuppe|u|tkerbsen 70,kartoffel 25,bouillon 140
randenapfel|Randensalat mit Apfel|s|randen 60,apfel 25,oel 5
wirzsalat|Wirzsalat mit Rüebli|s|wirz 45,rueebli 20,oel 5`.split('\n').map(z=>{const [id,n,a,ing]=z.split('|');return {id,n,a,ing}});

// Dessert: id | Name | Art (f reine Frucht, m mit Milchprodukt) | Zutaten
const DESSERTS=`apfel|Apfelschnitze|f|apfel 110
birne|Birnenschnitze|f|birne 110
mandarine|Mandarinen|f|mandarine 110
apfelkompott|Warmes Apfelkompott mit Zimt|f|apfel 110
birnenkompott|Birnenkompott|f|birne 110
wintersalat|Fruchtsalat mit Apfel, Birne und Mandarine|f|apfel 40,birne 40,mandarine 35
erdbeeren|Frische Erdbeeren|f|erdbeer 100
kirschen|Kirschen|f|kirsche 100
aprikosen|Aprikosen|f|aprikose 100
melone|Melonenschnitze|f|melone 130
pfirsich|Pfirsichschnitze|f|pfirsich 110
zwetschgen|Zwetschgenkompott|f|zwetschge 110
trauben|Trauben, für die Kleinen halbiert|f|traube 100
sommersalat|Sommerfruchtsalat|f|aprikose 40,himbeer 30,heidelbeer 30
apfelquark|Apfel-Zimt-Quark|m|apfel 60,quark 60,zucker 4
birnenjoghurt|Birnenjoghurt|m|birne 60,joghurt 80
beerenquark|Quarkcrème mit Beeren|m|tkbeeren 45,quark 60,zucker 5
erdbeerquark|Erdbeer-Quarkcrème|m|erdbeer 60,quark 50,rahm 15,zucker 5
beerenjoghurt|Beeren-Joghurtbecher|m|himbeer 35,joghurt 80,quark 25,zucker 4
rhabarber|Rhabarbercrème|m|rhabarber 90,quark 35,zucker 10
heidelquark|Heidelbeerquark|m|heidelbeer 45,quark 60,zucker 4
zwetschgenjoghurt|Zwetschgenjoghurt|m|zwetschge 60,joghurt 80
traubenquark|Quark mit Trauben|m|traube 50,quark 60
orangen|Orangenschnitze|f|orange 130
orangensalat|Orangensalat mit Zimt|f|orange 120,zucker 2
ofenapfel|Ofenapfel mit Quark|m|apfel 110,quark 40,honig 4
mandarinenquark|Mandarinenquark|m|mandarine 60,quark 60,zucker 3
aprikosenquark|Aprikosenquark|m|aprikose 65,quark 60,zucker 4
apfelmusjoghurt|Joghurt mit Apfelmus|m|apfelmus 60,joghurt 80`.split('\n').map(z=>{const [id,n,a,ing]=z.split('|');return {id,n,a,ing}});
