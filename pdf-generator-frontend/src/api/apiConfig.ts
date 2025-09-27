interface ApiConfig {
    address: string;
    credentials: RequestCredentials;
}

const apiConfig: ApiConfig = {
    address: import.meta.env.VITE_API_ADDRESS,
    credentials: import.meta.env.MODE === 'development' ? 'include' : 'same-origin',
}

export { apiConfig } 