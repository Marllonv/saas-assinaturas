'use client';

import { useState } from 'react';
import { useAuth } from '@/hooks/auth';
import router from 'next/router';

export default function LoginPage() {
    const { login } = useAuth();
    const [email, setEmail] = useState('admin@teste.com');
    const [password, setPassword] = useState('senha123');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await login({ email, password });
            alert('Login realizado com sucesso! Olhe o console (F12).');
            router.push('/dashboard');
        } catch (err) {
            alert('Falha no login. Verifique as credenciais.');
        }
    };

    return (
        <div className="p-10">
            <h1 className="text-2xl font-bold mb-4">Login SaaS</h1>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4 max-w-sm">
                <input 
                    className="border p-2 text-black" 
                    type="email" 
                    value={email} 
                    onChange={e => setEmail(e.target.value)} 
                />
                <input 
                    className="border p-2 text-black" 
                    type="password" 
                    value={password} 
                    onChange={e => setPassword(e.target.value)} 
                />
                <button type="submit" className="bg-blue-500 text-white p-2">Entrar</button>
            </form>
        </div>
    );
}