import { createPool } from 'mysql2/promise';
import { drizzle } from 'drizzle-orm/mysql2';
import * as schema from '@/models/schema';


const pool = createPool({
  host: 'localhost',        
  user: 'yourusername',             
  password: 'yourpassword',
  database: 'yourdb', 
});

export const db = drizzle(pool, { schema, mode: 'default' });
