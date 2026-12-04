### Express CRUD API with MongoDB Atlas & Mongoose

# Simple REST API built with Express.js, MongoDB Atlas, and Mongoose.

Technologies
Node.js
Express.js
MongoDB Atlas
Mongoose
dotenv
Postman (for API testing)

## Installation

# Clone the repository:

git clone <repository-url>
cd lesson4-express-crud-mongoDB-mongoose

# Install dependencies:

npm install

# Required packages:

npm install express
npm install mongoose
npm install dotenv
npm install body-parser

## MongoDB Atlas Setup

Create Cluster
Log in to MongoDB Atlas.
Create a free M0 cluster.
Create a database user.
Configure Network Access.
Allow your IP address.
Get the connection string.
Example:
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/

## Environment Variables

# Create:

config/atlas-credentials.env
Example:

MONGODB_USERNAME=my_username
MONGODB_PASSWORD=my_password

MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/test

## Load Environment Variables

In index.js:

require("dotenv").config({
path: "./config/atlas-credentials.env",
});

## MongoDB Connection

File:

config/db.js
Content:

const mongoose = require("mongoose");

mongoose
.connect(process.env.MONGODB_URI)
.then(() => console.log("MongoDB connected"))
.catch((err) => console.error(err));
Import in:

index.js
require("./config/db");

## Mongoose Model

Example:

const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
text: {
type: String,
required: [true, "Текст завдання обов'язковий"],
},
isCompleted: {
type: Boolean,
default: false,
},
});

module.exports = mongoose.model("Task", taskSchema);

## Running the Application

Start server:

node index.js
Expected output:

MongoDB connected
Сервер запущено на http://localhost:3000

## Testing with Postman

Get all tasks
GET /tasks
Create task
POST /tasks
Body:

{
"text": "Створити сервер на Express"
}
Example response:

{
"\_id": "6b1320ce1aab504db4e003f0",
"text": "Створити сервер на Express",
"isCompleted": false,
"\_\_v": 0
}
Get task by ID
GET /tasks/:id

Update task
PUT /tasks/:id

Delete task
DELETE /tasks/:id

## Troubleshooting

Port 3000 already in use

Check:
netstat -ano | findstr :3000

Find process:
tasklist /FI "PID eq <PID>"

Terminate:
taskkill /F /PID <PID>

Verify port is free:
netstat -ano | findstr :3000

No output means the port is free.

## Common MongoDB Notes

MongoDB automatically creates:
\_id

Therefore:
parseInt(req.params.id)
is not required.

Use:
const taskId = req.params.id;
with:
Task.findById(taskId);
Task.findByIdAndUpdate(taskId);
Task.findByIdAndDelete(taskId);

## .gitignore

Recommended:
node*modules/
*.env
.vscode/
\_.log
.DS_Store
T*umbs*db

## Useful Commands

I\*stall dependencies:

npm i*stall
Start application*

node index.js
Check\*running server:

``powershell netstat -ano | findst :3000

Stop server:

```text
*trl + C

Kill process manually*
taskkill /F /*ID <PID>

```
