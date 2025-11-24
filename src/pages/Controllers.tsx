import React, { useState } from 'react';
import { Plus, Search, MoreVertical } from 'lucide-react';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { collection, doc, setDoc, query, where, getDocs } from 'firebase/firestore';
import { db } from '../config/firebase';

// Simple SHA256 for web
async function sha256(message: string) {
    const msgBuffer = new TextEncoder().encode(message);
    const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    return hashHex;
}

export const Controllers = () => {
    const [controllers, setControllers] = useState<any[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        phone: '',
        pin: ''
    });

    // Charger les contrôleurs au montage
    React.useEffect(() => {
        const fetchControllers = async () => {
            try {
                const q = query(collection(db, 'users'), where('userType', '==', 'controleur'));
                const querySnapshot = await getDocs(q);
                const data = querySnapshot.docs.map(doc => doc.data());
                setControllers(data);
            } catch (error) {
                console.error("Erreur lors du chargement des contrôleurs:", error);
            }
        };

        fetchControllers();
    }, []);

    const handleCreateController = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            const pinHash = await sha256(formData.pin);
            const userId = `user_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;

            // Créer l'utilisateur dans Firestore avec la structure attendue par i-ticket
            await setDoc(doc(db, 'users', userId), {
                id: userId,
                phone: formData.phone.replace(/\s/g, ''),
                pinHash: pinHash,
                firstName: formData.firstName,
                lastName: formData.lastName,
                email: `${formData.phone}@iticket.sn`,
                userType: 'controleur',
                isVerified: true,
                createdAt: new Date().toISOString(),
                country: 'SN',
                language: 'fr',
                // Données par défaut minimales
                preferences: {
                    theme: 'auto',
                    notifications: { push: true }
                },
                iCarte: {
                    balance: 0,
                    currency: 'XOF',
                    paymentMethods: []
                }
            });

            setIsModalOpen(false);
            setFormData({ firstName: '', lastName: '', phone: '', pin: '' });

            // Rafraîchir la liste localement
            setControllers(prev => [...prev, {
                id: userId,
                phone: formData.phone.replace(/\s/g, ''),
                firstName: formData.firstName,
                lastName: formData.lastName,
                userType: 'controleur'
            }]);

            alert('Contrôleur créé avec succès ! Ce compte peut maintenant se connecter sur l\'application mobile.');
        } catch (error) {
            console.error(error);
            alert('Erreur lors de la création');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div>
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-2xl font-bold text-gray-900">Gestion des Contrôleurs</h1>
                <Button className="w-auto" onClick={() => setIsModalOpen(true)}>
                    <Plus className="w-5 h-5" />
                    Nouveau Contrôleur
                </Button>
            </div>

            {/* List */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 border-b border-gray-100">
                        <tr>
                            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Nom</th>
                            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Téléphone</th>
                            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Statut</th>
                            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {controllers.length === 0 ? (
                            <tr>
                                <td colSpan={4} className="px-6 py-8 text-center text-gray-500">
                                    Aucun contrôleur trouvé. Créez-en un pour commencer.
                                </td>
                            </tr>
                        ) : (
                            controllers.map((controller) => (
                                <tr key={controller.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 bg-brand-teal/10 rounded-full flex items-center justify-center text-brand-teal font-bold text-xs">
                                                {controller.firstName[0]}{controller.lastName[0]}
                                            </div>
                                            <span className="font-medium text-gray-900">
                                                {controller.firstName} {controller.lastName}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-gray-600 font-mono">{controller.phone}</td>
                                    <td className="px-6 py-4">
                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                            Actif
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <button className="text-gray-400 hover:text-gray-600">
                                            <MoreVertical className="w-5 h-5" />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-2xl w-full max-w-md p-6">
                        <h2 className="text-xl font-bold text-gray-900 mb-6">Ajouter un contrôleur</h2>
                        <form onSubmit={handleCreateController} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <Input
                                    label="Prénom"
                                    value={formData.firstName}
                                    onChange={e => setFormData({ ...formData, firstName: e.target.value })}
                                    required
                                />
                                <Input
                                    label="Nom"
                                    value={formData.lastName}
                                    onChange={e => setFormData({ ...formData, lastName: e.target.value })}
                                    required
                                />
                            </div>
                            <Input
                                label="Téléphone"
                                value={formData.phone}
                                onChange={e => setFormData({ ...formData, phone: e.target.value })}
                                required
                                placeholder="Ex: 771234567"
                            />
                            <Input
                                label="Code PIN (4 chiffres)"
                                value={formData.pin}
                                onChange={e => setFormData({ ...formData, pin: e.target.value })}
                                maxLength={4}
                                required
                                type="password"
                                placeholder="****"
                            />

                            <div className="flex gap-3 mt-6">
                                <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>
                                    Annuler
                                </Button>
                                <Button type="submit" isLoading={isLoading}>
                                    Créer
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};
