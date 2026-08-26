import { query } from '../config/db.js';

export async function initDb() {
  try {
    console.log('Initializing database tables...');
    
    // 1. Create scooters table
    await query(`
      CREATE TABLE IF NOT EXISTS scooters (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        price DECIMAL(10, 2) NOT NULL,
        range_km INT NOT NULL,
        top_speed INT NOT NULL,
        charging_time VARCHAR(50) NOT NULL,
        image_url LONGTEXT NOT NULL,
        images LONGTEXT,
        label VARCHAR(100),
        battery VARCHAR(100),
        color VARCHAR(100),
        model_year VARCHAR(20),
        variant VARCHAR(100),
        motor_power VARCHAR(100),
        warranty VARCHAR(150),
        brakes VARCHAR(100),
        tyres VARCHAR(100),
        long_description TEXT,
        features TEXT,
        description TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // 2. Create test_rides table
    await query(`
      CREATE TABLE IF NOT EXISTS test_rides (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        phone VARCHAR(20) NOT NULL,
        scooter_id INT,
        date DATE NOT NULL,
        time TIME NOT NULL,
        status VARCHAR(30) DEFAULT 'Pending',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (scooter_id) REFERENCES scooters(id) ON DELETE SET NULL
      )
    `);

    // 3. Create reviews table
    await query(`
      CREATE TABLE IF NOT EXISTS reviews (
        id INT AUTO_INCREMENT PRIMARY KEY,
        customer_name VARCHAR(100) NOT NULL,
        rating INT NOT NULL,
        comment TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // 4. Create gallery table
    await query(`
      CREATE TABLE IF NOT EXISTS gallery_images (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(150) NOT NULL,
        category VARCHAR(100) NOT NULL,
        image_url LONGTEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await ensureColumn('scooters', 'label', 'VARCHAR(100)');
    await ensureColumn('scooters', 'battery', 'VARCHAR(100)');
    await ensureColumn('scooters', 'images', 'LONGTEXT');
    await ensureColumn('scooters', 'color', 'VARCHAR(100)');
    await ensureColumn('scooters', 'model_year', 'VARCHAR(20)');
    await ensureColumn('scooters', 'variant', 'VARCHAR(100)');
    await ensureColumn('scooters', 'motor_power', 'VARCHAR(100)');
    await ensureColumn('scooters', 'warranty', 'VARCHAR(150)');
    await ensureColumn('scooters', 'brakes', 'VARCHAR(100)');
    await ensureColumn('scooters', 'tyres', 'VARCHAR(100)');
    await ensureColumn('scooters', 'long_description', 'TEXT');
    await ensureColumn('scooters', 'features', 'TEXT');
    await ensureColumn('test_rides', 'status', "VARCHAR(30) DEFAULT 'Pending'");
    await query('ALTER TABLE scooters MODIFY image_url LONGTEXT NOT NULL');

    // Seed scooters if empty
    const scootersCount = await query('SELECT COUNT(*) as count FROM scooters');
    if (scootersCount[0].count === 0) {
      console.log('Seeding initial scooters data...');
      await query(`
        INSERT INTO scooters (name, price, range_km, top_speed, charging_time, image_url, description) VALUES
        ('Scooty S1 Air', 109999.00, 151, 90, '5 Hours', '/images/scooter_s1_air.png', 'The smart commuter with a massive boot space, robust build, and exceptional comfort for your daily rides.'),
        ('Scooty S1 Pro', 139999.00, 195, 120, '6.5 Hours', '/images/scooter_s1_pro.png', 'Performance meets luxury. Cruise at high speeds with advanced navigation, cruise control, and hyper mode.'),
        ('Scooty S1 X', 89999.00, 143, 85, '7.4 Hours', '/images/scooter_s1_x.png', 'Your entry to the electric future. Highly affordable, reliable, and equipped with all essential modern features.')
      `);
    }

    // Seed reviews if empty
    const reviewsCount = await query('SELECT COUNT(*) as count FROM reviews');
    if (reviewsCount[0].count === 0) {
      console.log('Seeding initial reviews data...');
      await query(`
        INSERT INTO reviews (customer_name, rating, comment) VALUES
        ('Aarav Mehta', 5, 'Absolutely love my Scooty S1 Pro! The acceleration in Hyper mode is insane, and the range is exactly as advertised. Charging is fast too.'),
        ('Priya Sharma', 5, 'Commuting to office has never been this fun and cost-effective. The Scooty S1 Air is super comfortable, has huge boot space, and looks very premium.'),
        ('Rohit Verma', 4, 'Very good build quality and value for money. The S1 X has all the essentials. Best purchase I have made this year!')
      `);
    }

    console.log('Database initialization completed successfully.');
  } catch (error) {
    console.error('Error initializing database:', error);
    throw error;
  }
}

async function ensureColumn(table, column, definition) {
  const rows = await query(
    `
      SELECT COUNT(*) AS count
      FROM INFORMATION_SCHEMA.COLUMNS
      WHERE TABLE_SCHEMA = DATABASE()
      AND TABLE_NAME = ?
      AND COLUMN_NAME = ?
    `,
    [table, column]
  );

  if (rows[0].count === 0) {
    await query(`ALTER TABLE ${table} ADD COLUMN ${column} ${definition}`);
  }
}
