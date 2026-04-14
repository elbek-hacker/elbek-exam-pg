import { Pool } from "pg";

const pool = new Pool({
	user: process.env.PG_USER,
	password: process.env.PG_PASSWORD,
	host: process.env.PG_HOST,
	password: process.env.PG_PASSWORD,
	port: process.env.PG_PORT,
	database: process.env.PG_DBNAME
})

export async function query(sql, params){
	try{
		await pool.connect();

		const result = await pool.query(sql, params)
		return result;
	}catch(error){
		console.log(error);
	}
}