const express = require('express');
const app = express();
app.use(express.json());

const employee=[
    {id:584, name:"583_CH.Charvi", salary:400000} ,
    {id:586, name:"586_Dhathri", salary:400000}
];
app.get("/employee",(req,res) => {
    res.send(employee);
});
app.post("/employee",(req,res) => {
    employee.push(req.body);
    res.send("employee record is inserted");
});
app.put("/employee/:id", (req, res) => {
    let empCheck = employee.find(s => s.id == req.params.id);
    if (empCheck) {
        empCheck.name = req.body.name;
        empCheck.salary = req.body.salary;
        res.send("Employee record is updated");
    }
    else {
        res.send("Employee updation failed");
    }
});

app.delete("/employee/:id", (req, res) => {
    const id = req.params.id;

    const index = employee.findIndex(emp => emp.id == id);

    if (index === -1) {
        return res.status(404).send("Employee not found");
    }

    employee.splice(index, 1);

    res.send("Employee record is deleted successfully");
});

app.patch("/employee/:id", (req, res) => {
    let empCheck = employee.find(s => s.id == req.params.id);
    if (empCheck) {
        empCheck.name = req.body.name;
        empCheck.salary = req.body.salary;
        res.send("Employee record is patched");
    }
    else {
        res.send("Employee patch failed");
    }
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});