/**
 * ExportImport.tsx
 *
 * Componente encargado de la exportación e importación de datos del usuario en la app.
 * Permite al usuario descargar su backup en JSON o CSV, e importar datos desde un archivo JSON para restaurar su información.
 */

import React, { useState } from 'react';
import { Download, Upload, FileJson, FileSpreadsheet, AlertCircle, Check } from 'lucide-react';
import { useAppContext } from '../../contexts/AppContext';
import { exportData, exportToCSV, downloadFile, importData, validateImportData } from '../../utils/exportImport';

const ExportImport: React.FC = () => {
  const { user, rituals, logs, setRituals, setLogs, setUser } = useAppContext();
  const [importError, setImportError] = useState<string | null>(null);
  const [importSuccess, setImportSuccess] = useState(false);

  // Exporta los datos completos del usuario en formato JSON
  const handleExportJSON = () => {
    if (!user) return;
    const data = exportData(user, rituals, logs);
    downloadFile(data, `ritualkiller-backup-${new Date().toISOString().split('T')[0]}.json`, 'application/json');
  };

  // Exporta los rituales y logs en CSV
  const handleExportCSV = () => {
    const csv = exportToCSV(rituals, logs);
    downloadFile(csv, `ritualkiller-data-${new Date().toISOString().split('T')[0]}.csv`, 'text/csv');
  };

  // Importa los datos desde un archivo JSON seleccionado por el usuario
  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const content = e.target?.result as string;
      const importedData = importData(content);

      if (!importedData) {
        setImportError('Error reading the file. Make sure it is a valid JSON file.');
        setImportSuccess(false);
        return;
      }

      const validation = validateImportData(importedData);
      if (!validation.valid) {
        setImportError(`Invalid data: ${validation.errors.join(', ')}`);
        setImportSuccess(false);
        return;
      }

      // Confirma antes de importar, ya que se reemplazarán todos los datos actuales
      if (window.confirm(
        `Are you sure you want to import these data?\n` +
        `This will replace your current data.\n\n` +
        `Rituals: ${importedData.rituals.length}\n` +
        `Logs: ${importedData.logs.length}`
      )) {
        setUser(importedData.user);
        setRituals(importedData.rituals);
        setLogs(importedData.logs);
        setImportSuccess(true);
        setImportError(null);

        // Mensaje de éxito se oculta después de 3 segundos
        setTimeout(() => {
          setImportSuccess(false);
        }, 3000);
      }
    };

    reader.readAsText(file);
    event.target.value = ''; 
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-display font-bold">Export / Import Data</h2>

      {/* Sección de exportación */}
      <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-6">
        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
          <Download className="text-ritual-accent" size={20} />
          Export Data
        </h3>
        <p className="text-zinc-400 text-sm mb-4">
          Download a backup of all your data in JSON or CSV format.
        </p>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={handleExportJSON}
            className="flex items-center gap-2 px-4 py-2 bg-ritual-accent text-black font-bold rounded-lg hover:bg-emerald-400 transition-colors"
          >
            <FileJson size={18} />
            Export JSON
          </button>
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-2 px-4 py-2 bg-zinc-800 text-white font-bold rounded-lg hover:bg-zinc-700 transition-colors border border-zinc-700"
          >
            <FileSpreadsheet size={18} />
            Export CSV
          </button>
        </div>
      </div>

      {/* Sección de importación */}
      <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-6">
        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
          <Upload className="text-ritual-accent" size={20} />
          Import Data
        </h3>
        <p className="text-zinc-400 text-sm mb-4">
          Restore your data from a backup JSON file. This will replace your current data.
        </p>

        {/* Mensaje de error en la importación */}
        {importError && (
          <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg flex items-start gap-2">
            <AlertCircle className="text-red-500 flex-shrink-0 mt-0.5" size={18} />
            <p className="text-sm text-red-500">{importError}</p>
          </div>
        )}

        {/* Mensaje de éxito en la importación */}
        {importSuccess && (
          <div className="mb-4 p-3 bg-ritual-accent/10 border border-ritual-accent/30 rounded-lg flex items-start gap-2">
            <Check className="text-ritual-accent flex-shrink-0 mt-0.5" size={18} />
            <p className="text-sm text-ritual-accent">Data imported successfully</p>
          </div>
        )}

        <label className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-800 text-white font-bold rounded-lg hover:bg-zinc-700 transition-colors border border-zinc-700 cursor-pointer">
          <Upload size={18} />
          Select JSON File
          <input
            type="file"
            accept=".json"
            onChange={handleImport}
            className="hidden"
          />
        </label>
      </div>

      {/* Información y consejo al usuario */}
      <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-4">
        <p className="text-xs text-zinc-500">
          💡 <strong>Advice:</strong> Export your data regularly to keep a backup. 
          The JSON files contain all your data, while CSV only includes completed logs.
        </p>
      </div>
    </div>
  );
};

export default ExportImport;
