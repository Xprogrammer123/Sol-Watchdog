import axios from 'axios';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';

export interface VerificationResponse {
    verified: boolean;
    amount: number;
    token: string;
    mint?: string;
    timestamp: number;
    message: string;
}

export interface TokenInfo {
    mint: string;
    amount: number;
    decimals: number;
}

export interface AccountInfo {
    sol_balance: number;
    tokens: TokenInfo[];
}

export interface ScammerStatus {
    address: string;
    balance: number;
    status: string;
    risk_label: string;
    latest_activity: string[];
    recent_logs: string[];
    account_info?: AccountInfo;
}

export const api = {
    verifyTransaction: async (userWallet: string, scammerWallet: string, signature: string): Promise<VerificationResponse> => {
        const res = await axios.post(`${API_BASE}/verify`, {
            user_wallet: userWallet,
            scammer_wallet: scammerWallet,
            transaction_signature: signature,
        });
        return res.data;
    },

    startMonitoring: async (scammerWallet: string) => {
        const res = await axios.post(`${API_BASE}/monitor`, {
            scammer_wallet: scammerWallet,
        });
        return res.data;
    },

    getStatus: async (address: string): Promise<ScammerStatus> => {
        const res = await axios.get(`${API_BASE}/status/${address}`);
        return res.data;
    },
};
