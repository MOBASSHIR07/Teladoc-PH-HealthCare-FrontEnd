import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

if (!API_BASE_URL) {
    throw new Error('API_BASE_URL is not defined');
}

const axiosInstance = () => {
    const instance = axios.create({
        baseURL: API_BASE_URL,
        timeout: 30000,
        headers: {
            'Content-Type': 'application/json'
        }
    });
    return instance;
};

export interface APiRequestOptions {
    params?: Record<string, unknown>;
    headers?: Record<string, string>;
    data?: unknown;
}

const httpget = async (endpoint: string, options?: APiRequestOptions) => {
    try {
        const response = await axiosInstance().get(endpoint, {
            params: options?.params,
            headers: options?.headers
        });
        return response.data;
    } catch (error) {
        console.error(`GET request to ${endpoint} failed:`, error);
        throw error;
    }
};

const httppost = async (endpoint: string, data: unknown, options?: APiRequestOptions) => {
    try {
        const response = await axiosInstance().post(endpoint, data, {
            params: options?.params,
            headers: options?.headers
        });
        return response.data;
    } catch (error) {
        console.error(`POST request to ${endpoint} failed:`, error);
        throw error;
    }
};

// {
//     method: 'post',
//     url: 'https://api.ph-health.com/v1/doctors',
//     params: { active: true },
//     headers: {
//         'Content-Type': 'application/json', 
//         'X-Branch': 'Part-8'                
//     },
//     data: { name: 'Dr. Mobasshir' }        
// }

const httpput = async (endpoint: string, data: unknown, options?: APiRequestOptions) => {
    try {
        const response = await axiosInstance().put(endpoint, data, {
            params: options?.params,
            headers: options?.headers
        });
        return response.data;
    } catch (error) {
        console.error(`PUT request to ${endpoint} failed:`, error);
        throw error;
    }
};

const httppatch = async (endpoint: string, data: unknown, options?: APiRequestOptions) => {
    try {
        const response = await axiosInstance().patch(endpoint, data, {
            params: options?.params,
            headers: options?.headers
        });
        return response.data;
    } catch (error) {
        console.error(`PATCH request to ${endpoint} failed:`, error);
        throw error;
    }
};

const httpdelete = async (endpoint: string, options?: APiRequestOptions) => {
    try {
        const response = await axiosInstance().delete(endpoint, {
            params: options?.params,
            headers: options?.headers
        });
        return response.data;
    } catch (error) {
        console.error(`DELETE request to ${endpoint} failed:`, error);
        throw error;
    }
};

export const httpClient = {
    get: httpget,
    post: httppost,
    put: httpput,
    patch: httppatch,
    delete: httpdelete
};