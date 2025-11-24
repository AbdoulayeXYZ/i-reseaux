import React from 'react';

export const Dashboard = () => {
    return (
        <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-6">Vue d'ensemble</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="text-gray-500 text-sm font-medium mb-2">Contrôleurs Actifs</h3>
                    <p className="text-3xl font-bold text-brand-navy">12</p>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="text-gray-500 text-sm font-medium mb-2">Validations Aujourd'hui</h3>
                    <p className="text-3xl font-bold text-brand-teal">1,245</p>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="text-gray-500 text-sm font-medium mb-2">Fraudes Détectées</h3>
                    <p className="text-3xl font-bold text-red-500">3</p>
                </div>
            </div>
        </div>
    );
};
