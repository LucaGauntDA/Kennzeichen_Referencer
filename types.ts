
export type Country = 'Deutschland' | 'Österreich' | 'Frankreich' | 'Italien' | 'Schweiz' | 'unbekannt';

export type PlateType = 
  | 'normales Kennzeichen' 
  | 'Saisonkennzeichen' 
  | 'Elektrofahrzeug (E-Kennzeichen)' 
  | 'Historisch (Oldtimer)' 
  | 'Diplomatisch' 
  | 'Kurzzeitkennzeichen' 
  | 'Exportkennzeichen' 
  | 'unbekannt';

export type Color = 'weiß' | 'gelb' | 'grün' | 'rot' | 'schwarz' | 'unbekannt';

export type FontStyle = 'Standardschrift des Landes' | 'eckig' | 'rundlich' | 'alt/moderat' | 'unbekannt';

export type TimePeriod = 'vor 2000' | '2000–2010' | '2010–2020' | 'nach 2020' | 'unbekannt';

export interface PlateParameters {
  country: Country;
  plateType: PlateType;
  backgroundColor: Color;
  fontColor: Color;
  fontStyle: FontStyle;
  regionCode: string; // e.g., "M", "B", "unbekannt"
  letterCount: string; // e.g., "2 Buchstaben", "unbekannt"
  digitCount: string; // e.g., "3 Ziffern", "unbekannt"
  specialFeatures: string; // e.g., "EU-Streifen links", "unbekannt"
  timePeriod: TimePeriod;
}
