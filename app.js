const express = require('express')
const app = express()
const PORT = 3000

app.use(express.json());

app.get('/api/names', (req, res) => {
  // Names sample data
  const names = [
    { id: 2, name: 'Eniola', age: 15 },
    { name: 'Tayo', age: 10 },
  ];
  console.log(names);
});

app.post('/api/names/:id', (req, res) => {
  const names = req.params.id; 
  console.log(names);

});
app.get('/', (req, res) => {
  // Server response
  res.send('This is my express assignment.');
});

app.listen(PORT, () => {
  console.log(`Running on localhost:${PORT}`);
});
