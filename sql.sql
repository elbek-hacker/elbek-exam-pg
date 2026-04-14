create database PostgreSQL;


create table users(
	id serial primary key,
	email text,
	password text,
	is_admin bool
);

