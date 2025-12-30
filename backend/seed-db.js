const http = require('http');

function makeRequest(path) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'localhost',
      port: 3000,
      path: path,
      method: 'GET'
    };

    const req = http.request(options, (res) => {
      let data = '';

      res.on('data', (chunk) => {
        data += chunk;
      });

      res.on('end', () => {
        console.log(`✅ ${path} response:`, data);
        resolve(data);
      });
    });

    req.on('error', (error) => {
      console.error(`❌ Error calling ${path}:`, error.message);
      reject(error);
    });

    req.setTimeout(30000, () => {
      req.destroy();
      reject(new Error('Request timeout'));
    });

    req.end();
  });
}

async function seed() {
  console.log('🌱 Starting database seeding...\n');
  
  try {
    console.log('1. Seeding categories...');
    await makeRequest('/api/categories/seed');
    
    console.log('\n2. Seeding products...');
    await makeRequest('/api/products/seed');
    
    console.log('\n✨ Database seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('\n❌ Seeding failed:', error.message);
    process.exit(1);
  }
}

// Wait a moment for server to be ready
setTimeout(() => {
  seed();
}, 2000);
