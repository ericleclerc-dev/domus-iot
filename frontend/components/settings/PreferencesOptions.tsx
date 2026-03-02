import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { API_BASE } from '@/config/api';
import {
  DocumentArrowDownIcon,
  ArrowPathIcon,
} from '@heroicons/react/24/outline';

export function PreferencesOptions() {
  const { token } = useAuth();
  const [isExporting, setIsExporting] = useState(false);
  const [exportMessage, setExportMessage] = useState('');

  const handleExportCSV = async () => {
    if (!token) return;
    setIsExporting(true);
    setExportMessage('');

    try {
      const res = await fetch(`${API_BASE}/sensor-history?range=7j`, {
        headers: {
          Accept: 'application/json',
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) throw new Error('Erreur de récupération des données');

      const rawData = await res.json();
      const historyArray = Array.isArray(rawData)
        ? rawData
        : rawData.data || [];

      if (historyArray.length === 0) {
        setExportMessage('Aucune donnée à exporter.');
        return;
      }

      let csvContent = 'Date et Heure,Temperature (°C),Humidite (%)\n';

      historyArray.forEach((point: any) => {
        const time = point.time ? `"${point.time}"` : 'N/A';
        const temp = point.temperature || 0;
        const hum = point.humidity || 0;
        csvContent += `${time},${temp},${hum}\n`;
      });

      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute(
        'download',
        `domus_historique_${new Date().toISOString().split('T')[0]}.csv`
      );
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setExportMessage('Export réussi !');
    } catch (error) {
      console.error(error);
      setExportMessage("Échec de l'export.");
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <section>
      <h2 className="text-text-main mb-4 flex items-center gap-2 text-lg font-medium">
        <DocumentArrowDownIcon className="text-text-muted h-5 w-5" /> Gestion
        des Données
      </h2>

      <div className="border-surface/50 bg-surface/80 overflow-hidden rounded-3xl border p-6 shadow-[0_8px_30px_rgb(0,0,0,0.02)] backdrop-blur-xl">
        <p className="text-text-muted mb-6 text-sm">
          Téléchargez l&apos;historique complet de vos capteurs pour
          l&apos;analyser dans Excel ou Google Sheets.
        </p>

        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <button
            onClick={handleExportCSV}
            disabled={isExporting}
            className="bg-text-main text-background flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-medium transition-opacity hover:opacity-90 disabled:opacity-50 sm:w-auto"
          >
            {isExporting ? (
              <>
                <ArrowPathIcon className="h-5 w-5 animate-spin" />{' '}
                Préparation...
              </>
            ) : (
              <>
                <DocumentArrowDownIcon className="h-5 w-5" /> Exporter en CSV
                (.csv)
              </>
            )}
          </button>

          {exportMessage && (
            <span
              className={`text-sm font-medium ${exportMessage.includes('réussi') ? 'text-green-500' : 'text-red-500'}`}
            >
              {exportMessage}
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
