import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, Lock, User } from 'lucide-react';
import { Button } from '../components/Button';
import { Input } from '../components/Input';

export const Login = () => {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        networkId: '',
        password: ''
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        // Simulation de connexion
        setTimeout(() => {
            setIsLoading(false);
            navigate('/dashboard');
        }, 1500);
    };

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
            <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8">
                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-brand-navy/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <Building2 className="w-8 h-8 text-brand-navy" />
                    </div>
                    <h1 className="text-2xl font-bold text-gray-900">Portail Réseau</h1>
                    <p className="text-gray-500 mt-2">Connectez-vous pour gérer votre flotte</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <Input
                        label="Identifiant Réseau"
                        placeholder="Ex: DDD-ADMIN"
                        icon={<User className="w-5 h-5" />}
                        value={formData.networkId}
                        onChange={(e) => setFormData({ ...formData, networkId: e.target.value })}
                        required
                    />

                    <Input
                        label="Mot de passe"
                        type="password"
                        placeholder="••••••••"
                        icon={<Lock className="w-5 h-5" />}
                        value={formData.password}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        required
                    />

                    <Button type="submit" isLoading={isLoading}>
                        Se connecter
                    </Button>
                </form>

                <div className="mt-6 text-center">
                    <a href="#" className="text-sm text-brand-teal hover:underline font-medium">
                        Mot de passe oublié ?
                    </a>
                </div>
            </div>
        </div>
    );
};
