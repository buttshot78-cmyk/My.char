import axios, { AxiosInstance } from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_BASE_URL } from '../config';

class APIService {
  private client: AxiosInstance;
  private token: string | null = null;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      timeout: 10000,
    });

    // Add request interceptor for auth token
    this.client.interceptors.request.use(
      async (config) => {
        const token = await AsyncStorage.getItem('auth_token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Add response interceptor for error handling
    this.client.interceptors.response.use(
      (response) => response,
      async (error) => {
        if (error.response?.status === 401) {
          // Token expired - clear and redirect to login
          await AsyncStorage.removeItem('auth_token');
          // Dispatch logout action here if using Redux
        }
        return Promise.reject(error);
      }
    );
  }

  // Characters
  async getCharacters() {
    const response = await this.client.get('/api/characters');
    return response.data;
  }

  async getCharacter(id: string) {
    const response = await this.client.get(`/api/characters/${id}`);
    return response.data;
  }

  async createCharacter(data: any) {
    const response = await this.client.post('/api/characters', data);
    return response.data;
  }

  async updateCharacter(id: string, data: any) {
    const response = await this.client.put(`/api/characters/${id}`, data);
    return response.data;
  }

  async deleteCharacter(id: string) {
    const response = await this.client.delete(`/api/characters/${id}`);
    return response.data;
  }

  // Import from link
  async importFromLink(link: string) {
    const response = await this.client.post('/api/characters/import-link', { link });
    return response.data;
  }

  // Generate from photo
  async generateFromPhoto(photoUri: string) {
    const formData = new FormData();
    formData.append('photo', {
      uri: photoUri,
      type: 'image/jpeg',
      name: 'character-photo.jpg',
    } as any);

    const response = await this.client.post(
      '/api/characters/from-photo',
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );
    return response.data;
  }

  // Chat
  async startChat(characterId: string) {
    const response = await this.client.post('/api/chats', { character_id: characterId });
    return response.data;
  }

  async getMessages(chatId: string) {
    const response = await this.client.get(`/api/chats/${chatId}/messages`);
    return response.data;
  }

  async sendMessage(chatId: string, content: string) {
    const response = await this.client.post(`/api/chats/${chatId}/message`, {
      content,
    });
    return response.data;
  }

  // Memory
  async addMemory(characterId: string, content: string) {
    const response = await this.client.post(`/api/characters/${characterId}/memories`, {
      content,
    });
    return response.data;
  }

  async getMemories(characterId: string) {
    const response = await this.client.get(`/api/characters/${characterId}/memories`);
    return response.data;
  }

  async pinMessage(chatId: string, messageId: string, context?: string) {
    const response = await this.client.post(
      `/api/chats/${chatId}/messages/${messageId}/pin`,
      { context }
    );
    return response.data;
  }
}

export default new APIService();
