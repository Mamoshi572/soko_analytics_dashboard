const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Kenyan business data (mock data for now)
const kenyanBusinessData = {
    marketOverview: {
        totalBusinesses: 15420,
        activeBusinesses: 12345,
        monthlyRevenue: 89250000, // KES
        averageTransaction: 5750, // KES
        growth: 12.5
    },
    
    sectorPerformance: [
        { sector: 'Retail', revenue: 32500000, growth: 8.2 },
        { sector: 'Agriculture', revenue: 18750000, growth: 15.7 },
        { sector: 'Services', revenue: 22500000, growth: 11.3 },
        { sector: 'Manufacturing', revenue: 15500000, growth: 6.8 }
    ],
    
    countyPerformance: [
        { county: 'Nairobi', businesses: 5420, revenue: 31200000 },
        { county: 'Mombasa', businesses: 2340, revenue: 12800000 },
        { county: 'Kisumu', businesses: 1670, revenue: 8450000 },
        { county: 'Nakuru', businesses: 1890, revenue: 9450000 }
    ],
    
    recentTransactions: [
        { id: 1, business: 'Mama Mboga Fresh', amount: 3450, county: 'Nairobi', date: '2024-01-15' },
        { id: 2, business: 'Jua Kali Works', amount: 12750, county: 'Mombasa', date: '2024-01-15' },
        { id: 3, business: 'Boda Boda Express', amount: 850, county: 'Kisumu', date: '2024-01-14' }
    ]
};

// API Routes
app.get('/api/dashboard/overview', (req, res) => {
    res.json(kenyanBusinessData);
});

app.get('/api/dashboard/sectors', (req, res) => {
    res.json(kenyanBusinessData.sectorPerformance);
});

app.get('/api/dashboard/counties', (req, res) => {
    res.json(kenyanBusinessData.countyPerformance);
});

// KES Currency formatter helper
app.get('/api/format-currency/:amount', (req, res) => {
    const amount = parseInt(req.params.amount);
    const formatted = new Intl.NumberFormat('sw-KE', {
        style: 'currency',
        currency: 'KES',
        minimumFractionDigits: 0
    }).format(amount);
    res.json({ formatted });
});

app.listen(PORT, () => {
    console.log(`Soko Analytics running on port ${PORT}`);
});