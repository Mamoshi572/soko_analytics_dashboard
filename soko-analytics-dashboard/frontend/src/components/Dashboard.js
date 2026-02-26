import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
    LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
    XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer 
} from 'recharts';
import { 
    FaStore, FaMoneyBillWave, FaChartLine, FaUsers,
    FaMapMarkerAlt, FaShoppingCart 
} from 'react-icons/fa';
import './Dashboard.css';

// At the top, after imports
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000'
    ? 'https://soko-analytics-api.onrender.com'  // Replace with your Render URL
    : 'http://localhost:5000';

// Update all axios calls
// From: axios.get('http://localhost:5000/api/dashboard/overview')
// To: axios.get(`${API_URL}/api/dashboard/overview`)

const Dashboard = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/dashboard/overview');
            setData(response.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching data:', error);
            setLoading(false);
        }
    };

    const formatKES = (amount) => {
        return new Intl.NumberFormat('sw-KE', {
            style: 'currency',
            currency: 'KES',
            minimumFractionDigits: 0
        }).format(amount);
    };

    if (loading) return <div className="loading">Loading Soko Analytics...</div>;
    if (!data) return <div className="error">Error loading data</div>;

    const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

    return (
        <div className="dashboard">
            <header className="dashboard-header">
                <h1><FaStore /> Soko Analytics Dashboard - Kenya</h1>
                <p>Real-time Kenyan Business Intelligence</p>
            </header>

            {/* KPI Cards */}
            <div className="kpi-grid">
                <div className="kpi-card">
                    <FaStore className="kpi-icon" />
                    <div className="kpi-info">
                        <h3>Total Businesses</h3>
                        <p className="kpi-value">{data.marketOverview.totalBusinesses.toLocaleString()}</p>
                        <span className="kpi-trend positive">+{data.marketOverview.growth}%</span>
                    </div>
                </div>

                <div className="kpi-card">
                    <FaMoneyBillWave className="kpi-icon" />
                    <div className="kpi-info">
                        <h3>Monthly Revenue</h3>
                        <p className="kpi-value">{formatKES(data.marketOverview.monthlyRevenue)}</p>
                        <span className="kpi-label">All sectors</span>
                    </div>
                </div>

                <div className="kpi-card">
                    <FaShoppingCart className="kpi-icon" />
                    <div className="kpi-info">
                        <h3>Avg Transaction</h3>
                        <p className="kpi-value">{formatKES(data.marketOverview.averageTransaction)}</p>
                        <span className="kpi-label">Per business</span>
                    </div>
                </div>

                <div className="kpi-card">
                    <FaUsers className="kpi-icon" />
                    <div className="kpi-info">
                        <h3>Active Businesses</h3>
                        <p className="kpi-value">{data.marketOverview.activeBusinesses.toLocaleString()}</p>
                        <span className="kpi-trend positive">80% active</span>
                    </div>
                </div>
            </div>

            {/* Charts Section */}
            <div className="charts-grid">
                {/* Sector Performance Bar Chart */}
                <div className="chart-card">
                    <h3>Sector Performance</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={data.sectorPerformance}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="sector" />
                            <YAxis />
                            <Tooltip formatter={(value) => formatKES(value)} />
                            <Legend />
                            <Bar dataKey="revenue" fill="#8884d8" name="Revenue (KES)" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                {/* County Distribution Pie Chart */}
                <div className="chart-card">
                    <h3>County Distribution</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie
                                data={data.countyPerformance}
                                cx="50%"
                                cy="50%"
                                labelLine={false}
                                label={entry => entry.county}
                                outerRadius={80}
                                fill="#8884d8"
                                dataKey="businesses"
                            >
                                {data.countyPerformance.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Recent Transactions Table */}
            <div className="transactions-card">
                <h3>Recent Transactions</h3>
                <table className="transactions-table">
                    <thead>
                        <tr>
                            <th>Business</th>
                            <th>Amount (KES)</th>
                            <th>County</th>
                            <th>Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.recentTransactions.map(transaction => (
                            <tr key={transaction.id}>
                                <td>{transaction.business}</td>
                                <td className="amount">{formatKES(transaction.amount)}</td>
                                <td><FaMapMarkerAlt /> {transaction.county}</td>
                                <td>{new Date(transaction.date).toLocaleDateString('en-KE')}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Dashboard;