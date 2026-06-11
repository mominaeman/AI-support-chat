-- Users table

CREATE TABLE users (

id INTEGER PRIMARY KEY AUTOINCREMENT,

username TEXT UNIQUE,

password TEXT

);


-- Chat history

CREATE TABLE conversations (

id INTEGER PRIMARY KEY AUTOINCREMENT,

user_id INTEGER,

question TEXT,

answer TEXT,

created_at DATETIME 
DEFAULT CURRENT_TIMESTAMP

);