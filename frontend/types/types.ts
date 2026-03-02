export interface AuthUser {
  id: number;
  name: string;
  email: string;
  created_at: string;
  foyers?: Foyer[];
}

export interface Foyer {
  id: number;
  name: string;
  hardware_token: string;
  pivot?: { role: 'admin' | 'member' };
}

export interface SensorData {
  temperature: number;
  humidity: number;
  updated_at?: string;
  trendTemp?: 'up' | 'down' | 'stable';
}

export interface HistoryPoint {
  time: string;
  temperature: number;
  humidity: number;
}

export interface LEDState {
  is_on: boolean;
  brightness: number;
  color_hex: string;
  mode: 'solid' | 'breathe' | 'temp_sync';
}

export interface Routine {
  id: number;
  name: string;
  trigger_type: 'time' | 'temperature' | 'humidity';
  trigger_operator: '<' | '>' | '=';
  trigger_value: number;
  is_active: boolean;
  last_triggered_at: string | null;
  action_payload: Partial<LEDState>;
}

export interface Member {
  id: number;
  name: string;
  email: string;
  role: string;
}
