const express=require('express');
const user=require('./MOCK_DATA');
const app=express();
const fs=require('fs');

app.use(express.urlencoded({extended:false}))

// USER ROUTES
app.get("/users", (req, res) => {
  res.send("Get all users");
});


app.get('/api/user',(req,res)=>{
    res.json(user);
})

app.get('/api/user/:id',(req,res)=>{
    const id=Number(req.params.id);
    const findUser=user.find((findUser)=>findUser.id===id);
    return res.json(findUser);
})


app.post('/api/user',(req,res)=>{
    const body=req.body;
    user.push({...body,id:user.length+1});
    fs.writeFile('MOCK_DATA.json',JSON.stringify(user),(err,data)=>{
        if(err) throw err;
        return res.json({status:'success',id:user.length  });
    })
})

app.put("/api/user/:id", (req, res) => {
  const id = Number(req.params.id);
  const last_name = req.body.last_name;

  const userIndex = user.findIndex((u) => u.id === id);

  if (userIndex === -1) {
    return res.status(404).json({ error: "User not found" });
  }

  user[userIndex].last_name = last_name;

  fs.writeFile("MOCK_DATA.json", JSON.stringify(user), (err) => {
    if (err) throw err;
    return res.json({ status: "success", data: user[userIndex] });
  });
});

// DELETE user
app.delete("/api/user/:id", (req, res) => {
  const id = Number(req.params.id);

  const userIndex = user.findIndex((u) => u.id === id);

  if (userIndex === -1) {
    return res.status(404).json({ error: "User not found" });
  }

  user.splice(userIndex, 1);

  fs.writeFile("MOCK_DATA.json", JSON.stringify(user), (err) => {
    if (err) throw err;
    return res.json({ status: "success" });
  });
});

app.listen(3000,()=>{
    console.log('Server is running on port 3000');
})