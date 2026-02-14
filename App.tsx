
import React, { useState } from 'react';
import { PlateParameters } from './types';
import { generatePlateImage } from './services/geminiService';
import InputGroup from './InputGroup';

const initialParams: PlateParameters = {
  country: 'Deutschland',
  plateType: 'normales Kennzeichen',
  backgroundColor: 'weiß',
  fontColor: 'schwarz',
  fontStyle: 'Standardschrift des Landes',
  regionCode: '',
  letterCount: 'unbekannt',
  digitCount: 'unbekannt',
  specialFeatures: 'EU-Streifen links',
  timePeriod: 'nach 2020',
};

const App: React.FC = () => {
  const [params, setParams] = useState<PlateParameters>(initialParams);
  const [loading, setLoading] = useState(false);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = (field: keyof PlateParameters, value: string) => {
    setParams(prev => ({ ...prev, [field]: value }));
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setImageUrl(null);

    try {
      const url = await generatePlateImage(params);
      setImageUrl(url);
    } catch (err: any) {
      setError(err.message || "Fehler bei der Bildgenerierung.");
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (!imageUrl) return;
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = `reconstructed-plate-${new Date().getTime()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8">
      <header className="max-w-4xl w-full text-center mb-12">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-2">
          Kennzeichen Rekonstruktion
        </h1>
        <p className="text-lg text-gray-600">
          Visuelles Tool zur Erstellung von Referenzbildern basierend auf Zeugenbeschreibungen.
        </p>
      </header>

      <main className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12">
        <section className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
          <form onSubmit={handleGenerate} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InputGroup label="1) Land" id="country">
                <select 
                  id="country"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 transition"
                  value={params.country}
                  onChange={(e) => handleInputChange('country', e.target.value)}
                >
                  {['Deutschland', 'Österreich', 'Frankreich', 'Italien', 'Schweiz', 'unbekannt'].map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </InputGroup>

              <InputGroup label="2) Kennzeichenart" id="plateType">
                <select 
                  id="plateType"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 transition"
                  value={params.plateType}
                  onChange={(e) => handleInputChange('plateType', e.target.value)}
                >
                  {['normales Kennzeichen', 'Saisonkennzeichen', 'Elektrofahrzeug (E-Kennzeichen)', 'Historisch (Oldtimer)', 'Diplomatisch', 'Kurzzeitkennzeichen', 'Exportkennzeichen', 'unbekannt'].map(t => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </InputGroup>

              <InputGroup label="3) Hintergrundfarbe" id="backgroundColor">
                <select 
                  id="backgroundColor"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 transition"
                  value={params.backgroundColor}
                  onChange={(e) => handleInputChange('backgroundColor', e.target.value)}
                >
                  {['weiß', 'gelb', 'grün', 'rot', 'schwarz', 'unbekannt'].map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </InputGroup>

              <InputGroup label="4) Schriftfarbe" id="fontColor">
                <select 
                  id="fontColor"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 transition"
                  value={params.fontColor}
                  onChange={(e) => handleInputChange('fontColor', e.target.value)}
                >
                  {['schwarz', 'grün', 'rot', 'weiß', 'unbekannt'].map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </InputGroup>

              <InputGroup label="5) Schriftstil" id="fontStyle">
                <select 
                  id="fontStyle"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 transition"
                  value={params.fontStyle}
                  onChange={(e) => handleInputChange('fontStyle', e.target.value)}
                >
                  {['Standardschrift des Landes', 'eckig', 'rundlich', 'alt/moderat', 'unbekannt'].map(s => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </InputGroup>

              <InputGroup label="6) Ortskürzel / Region" id="regionCode">
                <input 
                  id="regionCode"
                  type="text"
                  placeholder="z.B. M, B, HH oder unbekannt"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 transition"
                  value={params.regionCode}
                  onChange={(e) => handleInputChange('regionCode', e.target.value)}
                />
              </InputGroup>

              <InputGroup label="7) Buchstabenanzahl" id="letterCount">
                <select 
                  id="letterCount"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 transition"
                  value={params.letterCount}
                  onChange={(e) => handleInputChange('letterCount', e.target.value)}
                >
                  {['1 Buchstabe', '2 Buchstaben', '3 Buchstaben', 'unbekannt'].map(l => (
                    <option key={l} value={l}>{l}</option>
                  ))}
                </select>
              </InputGroup>

              <InputGroup label="8) Zahlenanzahl" id="digitCount">
                <select 
                  id="digitCount"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 transition"
                  value={params.digitCount}
                  onChange={(e) => handleInputChange('digitCount', e.target.value)}
                >
                  {['1 Ziffer', '2 Ziffern', '3 Ziffern', '4 Ziffern', 'unbekannt'].map(d => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </InputGroup>

              <InputGroup label="10) Zeitraum" id="timePeriod">
                <select 
                  id="timePeriod"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 transition"
                  value={params.timePeriod}
                  onChange={(e) => handleInputChange('timePeriod', e.target.value)}
                >
                  {['vor 2000', '2000–2010', '2010–2020', 'nach 2020', 'unbekannt'].map(p => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </InputGroup>
            </div>

            <InputGroup label="9) Sondermerkmale" id="specialFeatures">
              <textarea 
                id="specialFeatures"
                rows={3}
                placeholder="z.B. EU-Streifen links, roter Rand..."
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 transition"
                value={params.specialFeatures}
                onChange={(e) => handleInputChange('specialFeatures', e.target.value)}
              />
            </InputGroup>

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-4 px-6 rounded-xl text-white font-bold text-lg shadow-lg transform transition active:scale-95 ${
                loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
              }`}
            >
              {loading ? 'Wird generiert...' : 'Rekonstruktion starten'}
            </button>
          </form>
        </section>

        <section className="flex flex-col items-center justify-center space-y-8 min-h-[500px]">
          {error && (
            <div className="w-full bg-red-50 border border-red-200 text-red-700 p-6 rounded-xl">
              {error}
            </div>
          )}

          {!imageUrl && !loading && !error && (
            <div className="text-center p-12 bg-gray-50 border-2 border-dashed border-gray-300 rounded-2xl max-w-md">
              <h3 className="text-xl font-semibold text-gray-700 mb-2">Bereit zur Rekonstruktion</h3>
              <p className="text-gray-500 text-sm">Parameter eingeben und generieren.</p>
            </div>
          )}

          {loading && (
            <div className="flex flex-col items-center text-center p-12 animate-pulse">
              <div className="w-96 h-24 bg-gray-200 rounded-lg mb-6"></div>
              <p className="text-blue-600 font-medium">KI erstellt Darstellung...</p>
            </div>
          )}

          {imageUrl && (
            <div className="w-full flex flex-col items-center space-y-6">
              <div className="rounded-xl shadow-2xl border-8 border-white bg-white">
                <img src={imageUrl} alt="Rekonstruiertes Kennzeichen" className="max-w-full h-auto" />
              </div>
              <button
                onClick={handleDownload}
                className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-lg transition"
              >
                Bild herunterladen
              </button>
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default App;
