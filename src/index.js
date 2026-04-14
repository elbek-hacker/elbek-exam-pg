import Fastify from "fastify";
import argon2 from "argon2";
import { query } from "./utils/db.js"
const app = new Fastify();


app.get("/users",async (req, res)=>{
	const { id } = req.query;
	try{
		let sql = `
		select * from users where id = ${id}
	`
		let result = await query(sql);
		if(result.rows[0].is_admin === true ){
			sql = `
				select * from users
			`
			result = await query(sql)
			res.send(result.rows)
		}else{
			res.send({
				"message": "Only admin can perform this action"
			})
		}
	} catch( err ){
		console.log(err)
	}
	
})

app.post("/signup", async (req, res)=>{


	let { email, password, is_admin } = req.body;

	let sql1 = `
		select * from users where email = $1
	`
	const user = await query( sql1, [email]);
	if(!!user.rows.length){
		res.send({
			"message": "this user already exists"
		})
		return 
	}

	const hash = await argon2.hash(password);

	let sql = `
		insert into users(email, password, is_admin) values ( $1, $2, $3 )
	`
	await query( sql, [email, hash, is_admin])

	res.send({
		"message": "created successfully!"
	});
})


app.listen({port: process.env.PORT}) 
