# Node.js Basics - What I Learned Today
## 1. Initial Setup
- Used `npm init -y` to quickly create a `package.json` file for project configuration.
- Learned to run `npm init` for manual setup of `package.json`.
- Explored the structure and purpose of `package.json` (scripts, dependencies, type).
## 2. File System Operations (script.js)
- Imported the built-in `fs` module using:
	```js
	const fs = require('fs');
	```
- Performed basic file operations:
	- **Create a file:**
	```js
	fs.writeFile('example.txt', 'Hello this is my First File i craete with nodejs.', ...)
	```
	- **Read a file:**
	```js
	fs.readFile('example.txt', 'utf-8', ...)
	```
	- **Append to a file:**
	```js
	fs.appendFile('example.txt', '\nThis is the appended text.', ...)
	```
	- **Delete a file:**
	```js
	fs.unlink('hello.txt', ...)
	```
- Understood callback-based asynchronous programming in Node.js (CommonJS style).
## 3. File Metadata (Stat-file-metadata.js)
- Used `fs.stat` to fetch metadata about files:
	- Size, creation time, modification time, access time, device info, and type checks (isFile, isDirectory, etc).
- Example:
	```js
	fs.stat('example.txt', (err, stats) => { /* ... */ })
	```
## 4. Express.js Basics (express1.js)
- Installed Express using:
	```sh
	npm i express
	```
- Created a basic Express server:
	- Defined routes: `/` and `/profile`.
	- Used middleware to log request URLs and methods.
	- Example:
	```js
	const express = require('express');
	const app = express();
	app.use((req, res, next) => { /* ... */ });
	app.get('/', (req, res) => res.send('Hello World from Express'));
	app.get('/profile', (req, res) => res.send('Hello This is profile page'));
	app.listen(3000);
	```
- Ran the server with:
	```sh
	node express1.js
	nodemon express1.js  # For auto-restart on changes
	```
## 5. Useful npm Commands
- `npm i express` - Install Express.js
- `npm i nodemon -g` - Install nodemon globally for auto-reloading
- Custom script in `package.json`:
	```json
	"scripts": {
	"maheen": "echo \"Maheen is a good girl\""
	}
	```
## 6. Key Concepts
- Node.js uses CommonJS (CJS) module system (`require`).
- Asynchronous programming with callbacks is common in Node.js.
- Express.js simplifies server creation and routing.
- Middleware in Express allows for request processing and logging.
- File system operations are essential for backend development.

---
**Today I learned how to work with Node.js file system, fetch file metadata, set up and use Express.js, and manage npm scripts and dependencies.**
npm init -y 
to create a package.json file 

run npm init 
if we need to set the manual package.json file 


script.js
script.js file to create server and coding 

node script.js
to run the file node FileName

we use CJS means Comman JS so we use callback based  asyncronoush use require

how to require fs module 
const fs = require("fs);

npm i express
npm i nodemon -g
nodemon express1.js
