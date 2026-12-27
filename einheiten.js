/* Alle schaltbaren Einheiten. Neue Einheit: hier eine Zeile ergänzen.
   id = Repo-Name, bei Lernfit-Themen "Repo:Themen-ID". offen = Vorgabe, solange nichts geschaltet wurde
   (muss zur Vorgabe in der jeweiligen Seite passen). z = kurzer Hinweis. */
const KLASSEN=[
 {k:"ete10",n:"ETE 10",g:[
  {t:"Steuerungstechnik (ST)",e:[
   {id:"ETE10-ST-01-Skilift",n:"ST 01 · Skilift-Steuerung (LS 1 bis 5)"}]}]},
 {k:"eeg11",n:"EEG 11",g:[
  {t:"Lernsituationen",e:[
   {id:"EEG11-SG-01-Netzteil-Tuersprechanlage",n:"SG 01 · Netzteil der Türsprechanlage",z:"passendes Lernfit-Thema: SG 3",offen:true},
   {id:"EEG11-IET-01-Schadensfall-Vereinsheim",n:"IET 01 · Stromschlag im Vereinsheim",z:"passende Lernfit-Themen: IET 3 bis 5"},
   {id:"EEG11-IET-02-Erstpruefung-Dorfladen",n:"IET 02 · Erstprüfung im Dorfladen",z:"passendes Lernfit-Thema: IET 6"}]},
  {t:"Lernfit SG",e:[
   {id:"EEG11-SG-Lernfit:ws",n:"Thema 1 · Wechselspannung",offen:true},
   {id:"EEG11-SG-Lernfit:hl",n:"Thema 2 · Halbleiter und Diode",offen:true},
   {id:"EEG11-SG-Lernfit:nt",n:"Thema 3 · Netzteil der Türsprechanlage",z:"gehört zu SG 01",offen:true}]},
  {t:"Lernfit IET",e:[
   {id:"EEG11-IET-Lernfit:ld",n:"Thema 1 · Leitungen verlegen und dimensionieren",offen:true},
   {id:"EEG11-IET-Lernfit:gf",n:"Thema 2 · Gefahren des elektrischen Stroms",offen:true},
   {id:"EEG11-IET-Lernfit:ns",n:"Thema 3 · Netzsysteme",z:"gehört zu IET 01"},
   {id:"EEG11-IET-Lernfit:ab",n:"Thema 4 · Abschaltbedingungen von Überstromschutzorganen",z:"gehört zu IET 01"},
   {id:"EEG11-IET-Lernfit:rcd",n:"Thema 5 · RCD und Schutzmaßnahmen",z:"gehört zu IET 01"},
   {id:"EEG11-IET-Lernfit:pr",n:"Thema 6 · Prüfen nach DIN VDE 0100-600",z:"gehört zu IET 02"}]}]},
 {k:"eie11",n:"EIE 11",g:[
  {t:"Lernfit SG",e:[
   {id:"EIE11-SG-Lernfit:ws",n:"Thema 1 · Wechselspannung",offen:true},
   {id:"EIE11-SG-Lernfit:hl",n:"Thema 2 · Halbleiter und Diode",offen:true}]},
  {t:"Lernfit IET",e:[
   {id:"EIE11-IET-Lernfit:gf",n:"Thema 2 · Gefahren des elektrischen Stroms",offen:true}]}]},
 {k:"eie12",n:"EIE 12",g:[
  {t:"Lernsituationen GuS",e:[
   {id:"EIE12-GuS-01-BMA-Kunsthaus",n:"GuS 01 · Brandmeldeanlage im Kunsthaus",z:"passendes Lernfit-Thema: GuS 1",offen:true},
   {id:"EIE12-GuS-03-GMA-Campingplatz",n:"GuS 03 · Campingplatz „Weiherblick“ rüstet nach",z:"passendes Lernfit-Thema: GuS 3"}]},
  {t:"Lernsituationen ÜuK",e:[
   {id:"EIE12-UeK-01-DVBS-Wagner",n:"UeK 01 · Satellitenempfang für Familie Wagner",z:"passendes Lernfit-Thema: ÜuK 2"},
   {id:"EIE12-UeK-02-DVBC-Lindenweg",n:"UeK 02 · Störung im Wohnhaus Lindenweg 8",z:"passendes Lernfit-Thema: ÜuK 3"},
   {id:"EIE12-UeK-03-DVBT-Ziegler",n:"UeK 03 · Kein Bild bei Familie Ziegler",z:"passendes Lernfit-Thema: ÜuK 4"},
   {id:"EIE12-UeK-04-Antennen-Lernzirkel",n:"UeK 04 · Fernsehen für die Pension Lerchenhof",z:"passendes Lernfit-Thema: ÜuK 5"},
   {id:"EIE12-UeK-05-SATIP-Reinwald",n:"UeK 05 · Fernsehen ohne Antennendose bei Familie Reinwald",z:"passende Lernfit-Themen: ÜuK 6, Einstieg in 5"},
   {id:"EIE12-UeK-06-Projekt-Vereinshaus",n:"UeK 06 · Abschlussprojekt Haus der Vereine"}]},
  {t:"Lernfit GuS",e:[
   {id:"EIE12-GuS-Lernfit:bma",n:"Thema 1 · Brandmeldeanlagen",z:"gehört zu GuS 01",offen:true},
   {id:"EIE12-GuS-Lernfit:ema",n:"Thema 2 · Einbruchmeldeanlagen"},
   {id:"EIE12-GuS-Lernfit:gma",n:"Thema 3 · Gefahrenmeldeanlagen: Überfall, Gas und Wasser",z:"gehört zu GuS 03"}]},
  {t:"Lernfit ÜuK",e:[
   {id:"EIE12-UeK-Lernfit:ant",n:"Thema 1 · Grundlagen der Antennentechnik",offen:true},
   {id:"EIE12-UeK-Lernfit:sat",n:"Thema 2 · Satellitenempfang DVB-S/S2",z:"gehört zu UeK 01"},
   {id:"EIE12-UeK-Lernfit:bk",n:"Thema 3 · Kabelanschluss DVB-C und Verstärkertechnik",z:"gehört zu UeK 02"},
   {id:"EIE12-UeK-Lernfit:t2",n:"Thema 4 · DVB-T2 HD und DAB+",z:"gehört zu UeK 03"},
   {id:"EIE12-UeK-Lernfit:plan",n:"Thema 5 · Empfangsanlagen verteilen und einmessen",z:"gehört zu UeK 04"},
   {id:"EIE12-UeK-Lernfit:ip",n:"Thema 6 · SAT>IP, IPTV und Heimnetz",z:"gehört zu UeK 05"}]}]},
 {k:"eie13",n:"EIE 13",g:[
  {t:"Lern-Apps",e:[{id:"EIE13-Pruefungsfit",n:"Prüfungsfit",offen:true}]}]},
 {k:"tfe1",n:"TFE 1",g:[
  {t:"Elektrotechnik (EL)",e:[
   {id:"TFE1-EL-01-Wohnwagen",n:"LS EL 1 · Zusatzverbraucher im Wohnwagen",offen:true},
   {id:"TFE1-EL-02-Sensor-Spannungsteiler",n:"LS EL 2 · Fehlersuche-Challenge bei SensoTec",offen:true},
   {id:"TFE1-EL-03-Induktiver-Sensor",n:"LS EL 3 · Welcher Sensor für das Getriebe?",offen:true},
   {id:"TFE1-EL-01-Bordnetz-K27",n:"LS EL 1 (K-27) · Das 12-V-Bordnetz des Spenderfahrzeugs",z:"ab Schuljahr 2027/28"},
   {id:"TFE1-EL-02-Fehlerfaelle-K27",n:"LS EL 2 (K-27) · Fehlerfälle am K-27",z:"ab Schuljahr 2027/28"},
   {id:"TFE1-EL-03-Drehzahlsensor-K27",n:"LS EL 3 (K-27) · Kein Signal im Stillstand",z:"ab Schuljahr 2027/28"},
   {id:"TFE1-EL-04-Wechselrichter-K27",n:"LS EL 4 (K-27) · Der Wechselrichter stört",z:"ab Schuljahr 2027/28"},
   {id:"TFE1-EL-05-Ladegeraet-K27",n:"LS EL 5 (K-27) · Das Ladegerät lädt zu langsam",z:"ab Schuljahr 2027/28"},
   {id:"TFE1-EL-06-Hochvolt-Freischalten-K27",n:"LS EL 6 (K-27) · Hochvolt-System freischalten",z:"ab Schuljahr 2027/28"},
   {id:"TFE1-EL-07-Schutzeinrichtungen-K27",n:"LS EL 7 (K-27) · Die Sicherung löst unerwartet aus",z:"ab Schuljahr 2027/28"},
   {id:"TFE1-EL-08-Leitungen-K27",n:"LS EL 8 (K-27) · Zwei Leitungen, zwei Angebote",z:"ab Schuljahr 2027/28"},
   {id:"TFE1-EL-09-Wallbox-Pruefung-K27",n:"LS EL 9 (K-27) · Ladepunkt prüfen und übergeben",z:"ab Schuljahr 2027/28"}]},
  {t:"Elektronik (EK)",e:[
   {id:"TFE1-EK-01-LED-Ruecklicht",n:"LS EK 1 · LED-Rücklicht funktioniert nicht",offen:true},
   {id:"TFE1-EK-02-Gleichrichter",n:"LS EK 2 · Gleichrichterschaltung analysieren",offen:true},
   {id:"TFE1-EK-03-Netzteil-Steuergeraet",n:"LS EK 3 · Netzteil eines Steuergeräts instabil",offen:true},
   {id:"TFE1-EK-04-Optoelektronik",n:"LS EK 4 · Prüfstand EOL-7 ist gesperrt",offen:true},
   {id:"TFE1-EK-05-Transistor-Luefter",n:"LS EK 5 · Transistor als Schalter für die Lüftersteuerung",offen:true},
   {id:"TFE1-EK-06-Sensorverstaerker",n:"LS EK 6 · Sensorverstärker entwickeln",offen:true},
   {id:"TFE1-EK-07-MOSFET-Leistungselektronik",n:"LS EK 7 · MOSFET-Schalter in der Leistungselektronik",offen:true},
   {id:"TFE1-EK-08-Schaltkreisfamilien",n:"LS EK 8 · Schaltkreisfamilien vergleichen",offen:true}]},
  {t:"Steuerungs- und Regelungstechnik (SuR)",e:[
   {id:"TFE1-SuR-02-Skilift",n:"LS SuR 2 · Skilift-Steuerung (LS 1 bis 5)",z:"passende Lern-App: SuR · Skilift-Steuerung"},
   {id:"TFE1-SuR-02-Projekt-K27",n:"LS SuR 2 (K-27) · Projekt K-27: vom Taster zur Fahrtrichtung",z:"ab Schuljahr 2027/28"},
   {id:"TFE1-SuR-03-Ladeklappe-Vorladung",n:"LS SuR 3 (K-27) · Ladeklappe und Vorladung",z:"ab Schuljahr 2027/28"}]},
  {t:"Lern-Apps",e:[
   {id:"TFE1-SuR-Skilift-Steuerung",n:"SuR · Skilift-Steuerung",z:"gehört zu LS SuR 2",offen:true},
   {id:"TFE-Eingangstest",n:"Diagnostischer Eingangstest",offen:true}]}]}
];
