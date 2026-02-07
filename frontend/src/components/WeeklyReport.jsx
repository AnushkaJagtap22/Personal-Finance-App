import React, { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { getWeeklyReport } from '../api';

const WeeklyReport = ({ refreshTrigger }) => {
    const [data, setData] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const report = await getWeeklyReport();
                // Transformation: api returns {credit: X, debit: Y}, we need array for Recharts
                const chartData = [
                    { name: 'Income', amount: report.credit, fill: '#10B981' }, // green-500
                    { name: 'Expense', amount: report.debit, fill: '#EF4444' }, // red-500
                ];
                setData(chartData);
            } catch (error) {
                console.error("Error fetching report:", error);
            }
        };
        fetchData();
    }, [refreshTrigger]);

    return (
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
            <h2 className="text-xl font-bold mb-4">Weekly Report</h2>
            <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="amount" />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default WeeklyReport;
