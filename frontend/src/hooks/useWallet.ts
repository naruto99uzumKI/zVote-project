import { useState } from 'react';

export function useWallet() {
    const [address, setAddress] = useState<string | null>(null);
    const [isConnecting, setIsConnecting] = useState(false);

    const connect = async () => {
        if (typeof window === 'undefined' || !window.aleo) {
            alert('Leo Wallet not installed. Please install Leo Wallet extension.');
            return;
        }

        setIsConnecting(true);
        try {
            const wallet = await window.aleo.connect();
            const addr = wallet.address || wallet;
            setAddress(addr);
            localStorage.setItem('walletAddress', addr);
        } catch (error: any) {
            alert(`Wallet connection failed: ${error.message}`);
        } finally {
            setIsConnecting(false);
        }
    };

    const disconnect = () => {
        setAddress(null);
        localStorage.removeItem('walletAddress');
    };

    // Restore session
    useState(() => {
        const saved = localStorage.getItem('walletAddress');
        if (saved) setAddress(saved);
    });

    return { address, connect, disconnect, isConnecting };
}
