const axios = require('axios');

const API_URL = 'http://localhost:5000/api';

const runTests = async () => {
    try {
        console.log('1. Registering User...');
        const userRes = await axios.post(`${API_URL}/users`, {
            name: 'Test User',
            email: `test${Date.now()}@example.com`,
            password: 'password123'
        });
        const token = userRes.data.token;
        console.log('   User registered. Token received.');

        const config = {
            headers: { Authorization: `Bearer ${token}` }
        };

        console.log('2. Creating Campaign...');
        const campaignRes = await axios.post(`${API_URL}/campaigns`, {
            name: 'Test Campaign',
            type: 'SMS',
            content: 'Hello World'
        }, config);
        console.log('   Campaign created:', campaignRes.data.name);

        console.log('3. Fetching Campaigns...');
        const campaignsRes = await axios.get(`${API_URL}/campaigns`, config);
        console.log(`   Fetched ${campaignsRes.data.length} campaigns.`);

        console.log('4. Fetching Customers...');
        const customersRes = await axios.get(`${API_URL}/customers`, config);
        console.log(`   Fetched ${customersRes.data.length} customers.`);

        console.log('5. Fetching Automations...');
        const automationsRes = await axios.get(`${API_URL}/automations`, config);
        console.log(`   Fetched ${automationsRes.data.length} automations.`);

        console.log('ALL TESTS PASSED!');
    } catch (error) {
        console.error('TEST FAILED:', error.response ? error.response.data : error.message);
    }
};

runTests();
