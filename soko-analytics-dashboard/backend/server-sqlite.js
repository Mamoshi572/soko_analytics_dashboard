const express = require('express');
const cors = require('cors');
const { Business, Transaction, sequelize } = require('./models');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());
// Near the top, after imports
const corsOptions = {
    origin: process.env.NODE_ENV === 'production' 
        ? ['https://benson-portfolio-mu.vercel.app', 'https://your-frontend-url.vercel.app']
        : 'http://localhost:3000',
    optionsSuccessStatus: 200
};

app.use(cors(corsOptions));

// Helper function to format KES
const formatKES = (amount) => {
    return new Intl.NumberFormat('sw-KE', {
        style: 'currency',
        currency: 'KES',
        minimumFractionDigits: 0
    }).format(amount);
};

// API Routes

// Get dashboard overview
app.get('/api/dashboard/overview', async (req, res) => {
    try {
        const totalBusinesses = await Business.count();
        const activeBusinesses = await Business.count({ where: { status: 'active' } });
        
        const monthlyRevenue = await Transaction.sum('amount_kes', {
            where: {
                transaction_date: {
                    [sequelize.Op.gte]: new Date(new Date().getFullYear(), new Date().getMonth(), 1)
                }
            }
        });
        
        const avgTransaction = await Transaction.sum('amount_kes') / await Transaction.count();
        
        res.json({
            marketOverview: {
                totalBusinesses,
                activeBusinesses,
                monthlyRevenue: monthlyRevenue || 0,
                averageTransaction: Math.round(avgTransaction || 0),
                growth: 12.5 // You can calculate this properly later
            }
        });
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Get sector performance
app.get('/api/dashboard/sectors', async (req, res) => {
    try {
        const businesses = await Business.findAll({
            include: [Transaction],
            attributes: ['sector']
        });
        
        // Group by sector manually (simpler for SQLite)
        const sectorMap = new Map();
        
        for (const business of businesses) {
            const sector = business.sector;
            if (!sectorMap.has(sector)) {
                sectorMap.set(sector, {
                    sector,
                    business_count: 0,
                    total_revenue: 0
                });
            }
            
            const sectorData = sectorMap.get(sector);
            sectorData.business_count++;
            
            if (business.Transactions) {
                business.Transactions.forEach(t => {
                    sectorData.total_revenue += Number(t.amount_kes);
                });
            }
        }
        
        const result = Array.from(sectorMap.values()).map(s => ({
            sector: s.sector,
            businesses: s.business_count,
            revenue: s.total_revenue,
            avgPerBusiness: s.business_count > 0 ? s.total_revenue / s.business_count : 0
        }));
        
        res.json(result);
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Get county performance
app.get('/api/dashboard/counties', async (req, res) => {
    try {
        const businesses = await Business.findAll({
            include: [Transaction],
            attributes: ['county']
        });
        
        // Group by county
        const countyMap = new Map();
        
        for (const business of businesses) {
            const county = business.county;
            if (!countyMap.has(county)) {
                countyMap.set(county, {
                    county,
                    businesses: 0,
                    revenue: 0
                });
            }
            
            const countyData = countyMap.get(county);
            countyData.businesses++;
            
            if (business.Transactions) {
                business.Transactions.forEach(t => {
                    countyData.revenue += Number(t.amount_kes);
                });
            }
        }
        
        res.json(Array.from(countyMap.values()));
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Get recent transactions
app.get('/api/dashboard/recent-transactions', async (req, res) => {
    try {
        const transactions = await Transaction.findAll({
            include: [{
                model: Business,
                attributes: ['business_name', 'county']
            }],
            order: [['transaction_date', 'DESC']],
            limit: 10
        });
        
        const formatted = transactions.map(t => ({
            id: t.id,
            business: t.Business.business_name,
            amount: t.amount_kes,
            county: t.Business.county,
            date: t.transaction_date
        }));
        
        res.json(formatted);
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Start server
app.listen(PORT, async () => {
    console.log(`🚀 Soko Analytics running on port ${PORT}`);
    
    // Sync database
    await sequelize.sync();
    console.log('📊 SQLite database ready');
});