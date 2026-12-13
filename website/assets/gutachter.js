/* =====================================================================
   Gutachter-Karte für Europa: Hier tragen Sie Ihre Gutachter ein
   ---------------------------------------------------------------------
   Nur Sachverständige eintragen, die alle Ihre Standards erfüllen und
   zugestimmt haben, auf der Website genannt zu werden.

   So sieht ein Eintrag aus (Zeichen // am Zeilenanfang entfernen):

   {
     name: "Vorname Nachname",
     ort: "Palma",                        // ein Ort aus der Liste ORTE unten, das Land wird dann automatisch gesetzt
     // lat: 39.57, lon: 2.65, land: "Spanien",   // nur nötig, wenn der Ort nicht in ORTE steht
     qualifikation: "Öffentlich bestellt und vereidigt",   // oder "Zertifiziert nach DIN EN ISO/IEC 17024"
     fachgebiete: ["Segelyachten", "GFK", "Holz"],         // z. B. Motoryachten, Stahl, Aluminium, Motor und Antrieb, Rigg
     sprachen: "Deutsch, Englisch, Spanisch",              // optional
     reviere: "Balearen",                 // optional
     web: "https://www.beispiel.de"       // optional
   },
   ===================================================================== */

const GUTACHTER = [

];

/* Orte mit bekannter Lage: [Breite, Länge, Land] */
const ORTE = {
  // Deutschland
  "Flensburg": [54.78, 9.44, "Deutschland"], "Kappeln": [54.66, 9.94, "Deutschland"], "Eckernförde": [54.47, 9.84, "Deutschland"],
  "Kiel": [54.32, 10.14, "Deutschland"], "Heiligenhafen": [54.37, 10.98, "Deutschland"], "Fehmarn": [54.44, 11.19, "Deutschland"],
  "Neustadt in Holstein": [54.11, 10.81, "Deutschland"], "Lübeck": [53.87, 10.69, "Deutschland"], "Travemünde": [53.96, 10.87, "Deutschland"],
  "Wismar": [53.89, 11.46, "Deutschland"], "Rostock": [54.09, 12.10, "Deutschland"], "Warnemünde": [54.18, 12.08, "Deutschland"],
  "Stralsund": [54.31, 13.09, "Deutschland"], "Greifswald": [54.10, 13.38, "Deutschland"], "Schwerin": [53.63, 11.41, "Deutschland"],
  "Hamburg": [53.55, 9.99, "Deutschland"], "Cuxhaven": [53.87, 8.70, "Deutschland"], "Bremerhaven": [53.54, 8.58, "Deutschland"],
  "Bremen": [53.08, 8.80, "Deutschland"], "Wilhelmshaven": [53.53, 8.11, "Deutschland"], "Emden": [53.37, 7.21, "Deutschland"],
  "Berlin": [52.52, 13.40, "Deutschland"], "Potsdam": [52.39, 13.06, "Deutschland"], "Hannover": [52.37, 9.73, "Deutschland"],
  "Duisburg": [51.43, 6.76, "Deutschland"], "Düsseldorf": [51.23, 6.78, "Deutschland"], "Köln": [50.94, 6.96, "Deutschland"],
  "Frankfurt am Main": [50.11, 8.68, "Deutschland"], "Mainz": [50.00, 8.27, "Deutschland"], "Leipzig": [51.34, 12.37, "Deutschland"],
  "Dresden": [51.05, 13.74, "Deutschland"], "Nürnberg": [49.45, 11.08, "Deutschland"], "Stuttgart": [48.78, 9.18, "Deutschland"],
  "München": [48.14, 11.58, "Deutschland"], "Starnberg": [48.00, 11.34, "Deutschland"], "Konstanz": [47.66, 9.18, "Deutschland"],
  "Friedrichshafen": [47.65, 9.48, "Deutschland"], "Lindau": [47.55, 9.69, "Deutschland"],
  // Niederlande und Belgien
  "Amsterdam": [52.37, 4.90, "Niederlande"], "Lelystad": [52.52, 5.47, "Niederlande"], "Enkhuizen": [52.70, 5.29, "Niederlande"],
  "Hoorn": [52.64, 5.06, "Niederlande"], "Harlingen": [53.17, 5.42, "Niederlande"], "Den Helder": [52.96, 4.76, "Niederlande"],
  "Rotterdam": [51.92, 4.48, "Niederlande"], "Vlissingen": [51.44, 3.57, "Niederlande"],
  "Antwerpen": [51.22, 4.40, "Belgien"], "Ostende": [51.23, 2.92, "Belgien"], "Nieuwpoort": [51.13, 2.75, "Belgien"],
  // Skandinavien, Finnland, Baltikum, Polen
  "Kopenhagen": [55.68, 12.57, "Dänemark"], "Aarhus": [56.16, 10.21, "Dänemark"], "Svendborg": [55.06, 10.61, "Dänemark"],
  "Sønderborg": [54.91, 9.79, "Dänemark"], "Aalborg": [57.05, 9.92, "Dänemark"], "Esbjerg": [55.48, 8.45, "Dänemark"],
  "Middelfart": [55.51, 9.73, "Dänemark"],
  "Göteborg": [57.71, 11.97, "Schweden"], "Marstrand": [57.89, 11.59, "Schweden"], "Malmö": [55.60, 13.00, "Schweden"],
  "Stockholm": [59.33, 18.07, "Schweden"], "Västervik": [57.76, 16.64, "Schweden"], "Karlskrona": [56.16, 15.59, "Schweden"],
  "Oslo": [59.91, 10.75, "Norwegen"], "Kristiansand": [58.15, 8.00, "Norwegen"], "Arendal": [58.46, 8.77, "Norwegen"],
  "Stavanger": [58.97, 5.73, "Norwegen"], "Bergen": [60.39, 5.32, "Norwegen"], "Tromsø": [69.65, 18.96, "Norwegen"],
  "Helsinki": [60.17, 24.94, "Finnland"], "Turku": [60.45, 22.27, "Finnland"], "Mariehamn": [60.10, 19.94, "Finnland"],
  "Tallinn": [59.44, 24.75, "Estland"], "Riga": [56.95, 24.11, "Lettland"], "Klaipėda": [55.71, 21.13, "Litauen"],
  "Danzig": [54.35, 18.65, "Polen"], "Gdingen": [54.52, 18.53, "Polen"], "Stettin": [53.43, 14.55, "Polen"],
  // Britische Inseln
  "London": [51.51, -0.13, "Vereinigtes Königreich"], "Southampton": [50.90, -1.40, "Vereinigtes Königreich"],
  "Portsmouth": [50.80, -1.09, "Vereinigtes Königreich"], "Cowes": [50.76, -1.30, "Vereinigtes Königreich"],
  "Lymington": [50.76, -1.54, "Vereinigtes Königreich"], "Plymouth": [50.37, -4.14, "Vereinigtes Königreich"],
  "Falmouth": [50.15, -5.07, "Vereinigtes Königreich"], "Brighton": [50.82, -0.14, "Vereinigtes Königreich"],
  "Edinburgh": [55.95, -3.19, "Vereinigtes Königreich"], "Glasgow": [55.86, -4.25, "Vereinigtes Königreich"],
  "Largs": [55.79, -4.87, "Vereinigtes Königreich"], "Hull": [53.74, -0.33, "Vereinigtes Königreich"],
  "Dublin": [53.35, -6.26, "Irland"], "Cork": [51.90, -8.47, "Irland"], "Kinsale": [51.71, -8.52, "Irland"], "Galway": [53.27, -9.05, "Irland"],
  // Frankreich und Monaco
  "Paris": [48.86, 2.35, "Frankreich"], "Le Havre": [49.49, 0.11, "Frankreich"], "Cherbourg": [49.64, -1.62, "Frankreich"],
  "Saint-Malo": [48.65, -2.01, "Frankreich"], "Brest": [48.39, -4.49, "Frankreich"], "Lorient": [47.75, -3.37, "Frankreich"],
  "La Trinité-sur-Mer": [47.59, -3.03, "Frankreich"], "Les Sables-d'Olonne": [46.50, -1.78, "Frankreich"], "La Rochelle": [46.16, -1.15, "Frankreich"],
  "Arcachon": [44.66, -1.17, "Frankreich"], "Port Camargue": [43.52, 4.13, "Frankreich"], "Marseille": [43.30, 5.37, "Frankreich"],
  "Toulon": [43.12, 5.93, "Frankreich"], "Hyères": [43.12, 6.13, "Frankreich"], "Saint-Tropez": [43.27, 6.64, "Frankreich"],
  "Cannes": [43.55, 7.01, "Frankreich"], "Antibes": [43.58, 7.12, "Frankreich"], "Nizza": [43.70, 7.27, "Frankreich"],
  "Ajaccio": [41.92, 8.74, "Frankreich"], "Bastia": [42.70, 9.45, "Frankreich"], "Monaco": [43.74, 7.42, "Monaco"],
  // Spanien und Portugal
  "Barcelona": [41.39, 2.17, "Spanien"], "Tarragona": [41.12, 1.25, "Spanien"], "Valencia": [39.47, -0.38, "Spanien"],
  "Dénia": [38.84, 0.11, "Spanien"], "Alicante": [38.35, -0.48, "Spanien"], "Cartagena": [37.60, -0.99, "Spanien"],
  "Almería": [36.84, -2.46, "Spanien"], "Málaga": [36.72, -4.42, "Spanien"], "Marbella": [36.51, -4.88, "Spanien"],
  "Cádiz": [36.53, -6.29, "Spanien"], "Vigo": [42.24, -8.72, "Spanien"], "A Coruña": [43.36, -8.41, "Spanien"],
  "Santander": [43.46, -3.80, "Spanien"], "Bilbao": [43.26, -2.93, "Spanien"], "Palma": [39.57, 2.65, "Spanien"],
  "Ibiza": [38.91, 1.43, "Spanien"], "Mahón": [39.89, 4.26, "Spanien"],
  "Lissabon": [38.72, -9.14, "Portugal"], "Cascais": [38.70, -9.42, "Portugal"], "Porto": [41.15, -8.61, "Portugal"],
  "Lagos": [37.10, -8.67, "Portugal"], "Portimão": [37.14, -8.54, "Portugal"], "Vilamoura": [37.08, -8.12, "Portugal"],
  // Italien, Malta, Slowenien, Kroatien, Montenegro
  "Sanremo": [43.82, 7.78, "Italien"], "Imperia": [43.89, 8.03, "Italien"], "Genua": [44.41, 8.93, "Italien"],
  "La Spezia": [44.10, 9.82, "Italien"], "Viareggio": [43.87, 10.25, "Italien"], "Livorno": [43.55, 10.31, "Italien"],
  "Rom": [41.90, 12.50, "Italien"], "Neapel": [40.85, 14.27, "Italien"], "Palermo": [38.12, 13.36, "Italien"],
  "Cagliari": [39.22, 9.11, "Italien"], "Olbia": [40.92, 9.50, "Italien"], "Porto Cervo": [41.13, 9.54, "Italien"],
  "Bari": [41.12, 16.87, "Italien"], "Ancona": [43.62, 13.52, "Italien"], "Venedig": [45.44, 12.32, "Italien"],
  "Triest": [45.65, 13.78, "Italien"], "Mailand": [45.46, 9.19, "Italien"], "Riva del Garda": [45.89, 10.84, "Italien"],
  "Como": [45.81, 9.09, "Italien"], "Valletta": [35.90, 14.51, "Malta"],
  "Portorož": [45.51, 13.59, "Slowenien"], "Izola": [45.54, 13.66, "Slowenien"],
  "Pula": [44.87, 13.85, "Kroatien"], "Rovinj": [45.08, 13.64, "Kroatien"], "Rijeka": [45.33, 14.44, "Kroatien"],
  "Zadar": [44.12, 15.23, "Kroatien"], "Biograd na Moru": [43.94, 15.45, "Kroatien"], "Šibenik": [43.74, 15.89, "Kroatien"],
  "Trogir": [43.52, 16.25, "Kroatien"], "Split": [43.51, 16.44, "Kroatien"], "Dubrovnik": [42.65, 18.09, "Kroatien"],
  "Tivat": [42.43, 18.70, "Montenegro"], "Kotor": [42.42, 18.77, "Montenegro"], "Bar": [42.09, 19.10, "Montenegro"],
  // Griechenland, Türkei, Zypern
  "Athen": [37.98, 23.73, "Griechenland"], "Piräus": [37.94, 23.65, "Griechenland"], "Lefkada": [38.83, 20.71, "Griechenland"],
  "Preveza": [38.96, 20.75, "Griechenland"], "Korfu": [39.62, 19.92, "Griechenland"], "Kalamata": [37.04, 22.11, "Griechenland"],
  "Volos": [39.36, 22.94, "Griechenland"], "Thessaloniki": [40.64, 22.94, "Griechenland"], "Syros": [37.44, 24.94, "Griechenland"],
  "Kos": [36.89, 27.29, "Griechenland"], "Rhodos": [36.43, 28.22, "Griechenland"], "Chania": [35.51, 24.02, "Griechenland"],
  "Heraklion": [35.34, 25.13, "Griechenland"],
  "Istanbul": [41.01, 28.98, "Türkei"], "Çeşme": [38.32, 26.30, "Türkei"], "Izmir": [38.42, 27.14, "Türkei"],
  "Bodrum": [37.04, 27.43, "Türkei"], "Marmaris": [36.85, 28.27, "Türkei"], "Göcek": [36.75, 28.94, "Türkei"],
  "Fethiye": [36.62, 29.12, "Türkei"], "Antalya": [36.90, 30.70, "Türkei"],
  "Limassol": [34.68, 33.04, "Zypern"], "Larnaka": [34.92, 33.63, "Zypern"], "Paphos": [34.77, 32.42, "Zypern"],
  // Binnenland
  "Zürich": [47.37, 8.54, "Schweiz"], "Luzern": [47.05, 8.31, "Schweiz"], "Lausanne": [46.52, 6.63, "Schweiz"], "Genf": [46.20, 6.15, "Schweiz"],
  "Bregenz": [47.50, 9.75, "Österreich"], "Salzburg": [47.81, 13.04, "Österreich"], "Klagenfurt": [46.62, 14.31, "Österreich"], "Wien": [48.21, 16.37, "Österreich"],
  "Prag": [50.08, 14.44, "Tschechien"], "Budapest": [47.50, 19.04, "Ungarn"], "Balatonfüred": [46.96, 17.89, "Ungarn"],
  "Reykjavík": [64.15, -21.94, "Island"]
};
