const { Pool } = require('pg');
const bcrypt = require('bcryptjs');

// Production database connection
const pool = new Pool({
    connectionString: 'postgresql://freya_salon_user:Freya2024!@dpg-ct6ej8lds78s73e5ub60-a.oregon-postgres.render.com/freya_salon_db',
    ssl: {
        rejectUnauthorized: false
    }
});

async function checkEmployeeCredentials() {
    try {
        console.log('🔍 Employee1_1 credentials tekshirish...');
        
        // Employee1_1 ni topish
        const result = await pool.query(
            'SELECT id, username, password, role, salon_id FROM admins WHERE username = $1',
            ['employee1_1']
        );

        if (result.rows.length === 0) {
            console.log('❌ Employee1_1 topilmadi');
            return;
        }

        const employee = result.rows[0];
        console.log('✅ Employee1_1 topildi:');
        console.log('ID:', employee.id);
        console.log('Username:', employee.username);
        console.log('Role:', employee.role);
        console.log('Salon ID:', employee.salon_id);
        console.log('Password hash:', employee.password);

        // Turli parollarni test qilish
        const testPasswords = [
            'password123',
            'employee123',
            'admin123',
            '123456',
            'freya123',
            'employee1_1'
        ];

        console.log('\n🔐 Parollarni test qilish...');
        for (const testPassword of testPasswords) {
            try {
                const isMatch = await bcrypt.compare(testPassword, employee.password);
                if (isMatch) {
                    console.log(`✅ To'g'ri parol topildi: "${testPassword}"`);
                    return testPassword;
                } else {
                    console.log(`❌ Noto'g'ri parol: "${testPassword}"`);
                }
            } catch (error) {
                console.log(`❌ Parol tekshirishda xatolik: "${testPassword}" - ${error.message}`);
            }
        }

        console.log('\n❌ Hech qanday test parol mos kelmadi');

    } catch (error) {
        console.error('❌ Database xatoligi:', error.message);
    } finally {
        await pool.end();
    }
}

checkEmployeeCredentials();