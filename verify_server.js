const http = require('http');

function get(path) {
    return new Promise((resolve, reject) => {
        http.get(`http://localhost:8000${path}`, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => resolve(JSON.parse(data)));
        }).on('error', reject);
    });
}

async function test() {
    try {
        console.log('Testing /api...');
        const students = await get('/api?class=1A');
        console.log('Students in 1A:', students.students.length);

        console.log('Testing /api/version...');
        const version = await get('/api/version');
        console.log('Version:', version);

        console.log('Tests Passed');
    } catch (e) {
        console.error('Test Failed:', e);
    }
}

test();
