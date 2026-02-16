import api from '@/lib/axios';

export const useAuth = () => {
    
    const csrf = () => api.get('/sanctum/csrf-cookie');

    const login = async (data: any) => {
        await csrf();

        try {
            const response = await api.post('/api/login', data);
            console.log('Sucesso:', response.data);
            return response.data;
        } catch (error: any) {
            console.error('Erro no login:', error.response?.data);
            throw error;
        }
    };

    return { login };
};