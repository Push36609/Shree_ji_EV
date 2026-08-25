import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

let pool;

export async function getPool() {
  if (!pool) {
    try {
      // Connect to the server first without a database to make sure the database is created
      const connection = await mysql.createConnection({
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
      });

      const dbName = process.env.DB_NAME || 'ElectricSchooty';
      await connection.query(`CREATE DATABASE IF NOT EXISTS \`${dbName}\``);
      await connection.end();

      // Now create the main connection pool using the database
      pool = mysql.createPool({
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
        database: dbName,
        waitForConnections: true,
        connectionLimit: 10,
        queueLimit: 0
      });
      console.log(`Connected to MySQL Database: ${dbName}`);
    } catch (error) {
      console.error('MySQL connection error:', error.message);
      throw error;
    }
  }
  return pool;
}

export async function query(sql, params) {
  const activePool = await getPool();
  const [results] = await activePool.execute(sql, params);
  return results;
}
