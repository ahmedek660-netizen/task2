const express = require("express");
const fs = require('fs');
const path = require('path');
const app = express();
const port = 3000;

const usersFilePath = path.join(__dirname, 'users.json');
function readUsers() {
  const data = fs.readFileSync(usersFilePath, 'utf-8');
  return JSON.parse(data);
}
function writeUsers(users) {
  fs.writeFileSync(usersFilePath, JSON.stringify(users, null, 2));
}
app.use(express.json());




app.get("/user",(req,res,next)=>{
  const users = readUsers();
  res.status(201).json({message:"get all users",users:users});
  
})
app.get('/user/getByName', (req, res) => {
  const { name } = req.query; 
  const users = readUsers();

  const user = users.find(u => u.name.toLowerCase() === name.toLowerCase());
  if (!user) {
    return res.json({ message: 'user not found' });
  }

  res.json(user);
});
app.get('/user/filter', (req, res) => {
  const minAge = parseInt(req.query.minAge);
  const users = readUsers();

  const filtered = users.filter(u => u.age >= minAge);
  if (filtered.length === 0) return res.json({ message: 'users not found' });

  res.json(filtered);
});

app.get('/user/:id', (req, res) => {
  const userId = parseInt(req.params.id);
  const users = readUsers();

  const user = users.find(u => u.id === userId);
  if (!user) return res.json({ message: 'user not found' });

  res.json(user);
});

app.post('/user', (req, res) => {
  const { name, age, email } = req.body;
  const users = readUsers();

  if (users.some(u => u.email === email)) {
    return res.json({ message: 'email already exists' });
  }

  const newUser = { id: users.length + 1, name, age, email };
  users.push(newUser);
  writeUsers(users);

  res.json({ message: 'user add done' });
});
app.patch('/user/:id', (req, res) => {
  const userId = parseInt(req.params.id);
  const updates = req.body;
  const users = readUsers();

  const userIndex = users.findIndex(u => u.id === userId);
  if (userIndex === -1) return res.json({ message: 'user not found' });

  users[userIndex] = { ...users[userIndex], ...updates };
  writeUsers(users);

  res.json({ message: 'update user done' });
});
app.delete('/user/:id', (req, res) => {
  const userId = parseInt(req.params.id); 
  const users = readUsers(); 
  const userIndex = users.findIndex(user => user.id === userId);

  if (userIndex === -1) {
    return res.json({ message: 'user not found' });
  }
  users.splice(userIndex, 1);
  writeUsers(users);
  res.json({ message: 'user deleted' });
});



app.use("{/*demo}",(req,res,next)=>{
  res.status(404).json({message:"404 page not found"})
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});