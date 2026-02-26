const { Business, Transaction } = require('../models');

const counties = ['Nairobi', 'Mombasa', 'Kisumu', 'Nakuru', 'Kiambu'];
const sectors = ['Retail', 'Agriculture', 'Services', 'Manufacturing', 'Transport'];
const paymentMethods = ['cash', 'mpesa', 'card', 'bank'];

const seedData = async () => {
    try {
        // Clear existing data
        await Transaction.destroy({ where: {} });
        await Business.destroy({ where: {} });
        
        console.log('🌱 Seeding sample data...');
        
        // Create businesses
        const businesses = [];
        for (let i = 1; i <= 20; i++) {
            const business = await Business.create({
                business_name: `${sectors[i % sectors.length]} Business ${i}`,
                registration_number: `REG${i.toString().padStart(5, '0')}`,
                sector: sectors[Math.floor(Math.random() * sectors.length)],
                county: counties[Math.floor(Math.random() * counties.length)],
                location: `Location ${i}`,
                owner_name: `Owner ${i}`,
                phone_number: `07${Math.floor(10000000 + Math.random() * 90000000)}`,
                email: `business${i}@example.com`,
                registration_date: new Date(2024, Math.floor(Math.random() * 12), 1),
                status: Math.random() > 0.2 ? 'active' : 'inactive'
            });
            businesses.push(business);
        }
        
        // Create transactions
        for (let i = 0; i < 100; i++) {
            const business = businesses[Math.floor(Math.random() * businesses.length)];
            const daysAgo = Math.floor(Math.random() * 30);
            const date = new Date();
            date.setDate(date.getDate() - daysAgo);
            
            await Transaction.create({
                business_id: business.id,
                transaction_date: date,
                amount_kes: Math.floor(500 + Math.random() * 50000),
                payment_method: paymentMethods[Math.floor(Math.random() * paymentMethods.length)],
                description: `Transaction ${i + 1}`
            });
        }
        
        console.log('✅ Sample data seeded successfully!');
        
        // Show summary
        const businessCount = await Business.count();
        const transactionCount = await Transaction.count();
        console.log(`📊 Summary: ${businessCount} businesses, ${transactionCount} transactions`);
        
    } catch (error) {
        console.error('❌ Error seeding data:', error);
    }
};

// Run seeder
seedData();