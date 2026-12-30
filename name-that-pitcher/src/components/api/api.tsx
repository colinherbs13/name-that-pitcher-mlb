import axios from 'axios';

export interface Pitcher {
    id: number;
    name: string;
    jersey_number: string;
    team: string;
    division: string;
    age: string;
    handedness: string;
    birthplace: string;
    position: string;
    pitches: Pitch[]
}

export interface Pitch {
    pitch_type: string,
    location: number[]
    spin: number,
    velocity: number,
    zone: number[],
    usage: number
}

const Api = axios.create({
  baseURL: 'http://localhost:8000', // Replace with your Django URL
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getAllPitchers = async (): Promise<Pitcher[]> => {
  const response = await Api.get<Pitcher[]>('/pitchers/');
  return response.data;
};

export const getPitcherById = async (pitcherId: number): Promise<Pitcher> => {
  const response = await Api.get<Pitcher>(`/pitchers/${pitcherId}/`);
  return response.data;
};

export const getPitchArsenalById = async (id: number): Promise<Pitch[]> => {
    const response = await Api.get<Pitch[]>(`/pitchdata/${id}/`);
    return response.data
}