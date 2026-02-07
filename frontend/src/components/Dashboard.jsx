import React, { useEffect, useState } from 'react';
import AddTransaction from './AddTransaction';
import TransactionList from './TransactionList';
import WeeklyReport from './WeeklyReport';
import { getTransactions } from '../api';

const Dashboard = () => {
    const [transactions, setTransactions] = useState([]);
    const [refresh, setRefresh] = useState(0);

    const fetchTransactions = async () => {
        try {
            const data = await getTransactions();
            // Sort by date desc
            const sorted = data.sort((a, b) => new Date(b.date) - new Date(a.date));
            setTransactions(sorted);
        } catch (error) {
            console.error("Error loading transactions:", error);
        }
    };

    useEffect(() => {
        fetchTransactions();
    }, [refresh]);

    const handleTransactionAdded = () => {
        setRefresh((prev) => prev + 1);
    };

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <div className="max-w-6xl mx-auto">
                <h1 className="text-3xl font-bold text-gray-800 mb-8">Personal Finance App</h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column: Form and Report */}
                    <div className="lg:col-span-1">
                        <AddTransaction onTransactionAdded={handleTransactionAdded} />
                        <WeeklyReport refreshTrigger={refresh} />
                    </div>

                    {/* Right Column: Transaction List */}
                    <div className="lg:col-span-2">
                        <TransactionList transactions={transactions} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
