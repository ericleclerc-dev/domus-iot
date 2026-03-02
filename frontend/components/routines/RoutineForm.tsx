import { useState } from 'react';
import { Routine } from '@/types/types';

interface RoutineFormProps {
  onSave: (routine: Partial<Routine>) => Promise<{ success: boolean }>;
  onCancel: () => void;
}

export function RoutineForm({ onSave, onCancel }: RoutineFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<Partial<Routine>>({
    name: '',
    trigger_type: 'temperature',
    trigger_operator: '>',
    trigger_value: 25,
    is_active: true,
    action_payload: { is_on: true, color_hex: '#00D2FF', mode: 'solid' },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const result = await onSave(formData);
    if (result.success) onCancel();
    setIsSubmitting(false);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-card border-text-muted/20 bg-surface border p-6 shadow-xl"
    >
      <h3 className="text-text-main mb-6 text-xl font-medium">
        Nouvelle Automatisation
      </h3>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="col-span-2">
          <label className="text-text-muted mb-1 block text-sm font-medium">
            Nom de la routine
          </label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="border-text-muted/20 bg-background text-text-main focus:border-text-main w-full rounded-xl border px-4 py-3 focus:outline-none"
            placeholder="Ex: Refroidissement été"
          />
        </div>

        <div>
          <label className="text-text-muted mb-1 block text-sm font-medium">
            Déclencheur
          </label>
          <select
            value={formData.trigger_type}
            onChange={(e) =>
              setFormData({
                ...formData,
                trigger_type: e.target.value as
                  | 'time'
                  | 'temperature'
                  | 'humidity',
              })
            }
            className="border-text-muted/20 bg-background text-text-main focus:border-text-main w-full rounded-xl border px-4 py-3 focus:outline-none"
          >
            <option value="temperature">Température (°C)</option>
            <option value="humidity">Humidité (%)</option>
            <option value="time">Heure (HH:MM)</option>
          </select>
        </div>

        <div className="flex gap-2">
          <div className="w-1/3">
            <label className="text-text-muted mb-1 block text-sm font-medium">
              Opérateur
            </label>
            <select
              value={formData.trigger_operator}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  trigger_operator: e.target.value as '<' | '>' | '=',
                })
              }
              className="border-text-muted/20 bg-background text-text-main focus:border-text-main w-full rounded-xl border px-4 py-3 focus:outline-none"
            >
              <option value=">">&gt;</option>
              <option value="<">&lt;</option>
              <option value="=">=</option>
            </select>
          </div>
          <div className="w-2/3">
            <label className="text-text-muted mb-1 block text-sm font-medium">
              Valeur
            </label>
            <input
              type="number"
              required
              value={formData.trigger_value}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  trigger_value: Number(e.target.value),
                })
              }
              className="border-text-muted/20 bg-background text-text-main focus:border-text-main w-full rounded-xl border px-4 py-3 focus:outline-none"
            />
          </div>
        </div>
      </div>

      <div className="mt-8 flex justify-end gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="text-text-muted hover:bg-text-muted/10 rounded-xl px-5 py-3 text-sm font-medium transition-colors"
        >
          Annuler
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-text-main text-background rounded-xl px-6 py-3 text-sm font-medium transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          {isSubmitting ? 'Enregistrement...' : 'Sauvegarder'}
        </button>
      </div>
    </form>
  );
}
