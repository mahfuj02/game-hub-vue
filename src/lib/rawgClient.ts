import axios, { type AxiosRequestConfig } from 'axios';
import type { FetchResponse } from '../types/api';

const apiKey = import.meta.env.VITE_RAWG_API_KEY || '26f197fc5ed346248252ec4e00ac281a';

export const rawgClient = axios.create({
  baseURL: 'https://api.rawg.io/api',
  params: {
    key: apiKey,
  },
});

export class APIClient<T> {
  private endpoint: string;

  constructor(endpoint: string) {
    this.endpoint = endpoint;
  }

  getAll = async (config?: AxiosRequestConfig) => {
    const response = await rawgClient.get<FetchResponse<T>>(this.endpoint, config);
    return response.data;
  };

  get = async (idOrSlug: string | number) => {
    const response = await rawgClient.get<T>(`${this.endpoint}/${idOrSlug}`);
    return response.data;
  };
}
