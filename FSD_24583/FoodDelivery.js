const express=require('express');
const app=express();
app.use(express.json());
const Menu=[
    { id: 1, name: "Chicken Biryani", price: 300},
    { id: 2, name: "Mutton Biryani", price: 400},
    {id: 3, name: "Veg Biryani", price: 200},
    {id: 4, name: "Paneer Biryani", price: 250},
    {id: 5, name: "Fish Biryani", price: 350},
 ];
const order=[];

app.get('/menu',(req,res)=>{
    res.send(Menu);
});

/*app.post('/order',(req,res)=>{
    const {id, quantity}=req.body;
    const item=Menu.find(item=>item.id===id);
    if(item){
        order.push({item, quantity});
        res.send({message: "Order placed successfully!", order});
    }else{
        res.status(404).send({message: "Item not found!"});
    }
});*/
app.post('/order', (req, res) => {
    const items = req.body;
    const newOrder = [];

    for (const {id, quantity} of items) {
        const item = Menu.find(item => item.id === id);

        if (item) {
            newOrder.push({item, quantity});
        } else {
            return res.status(404).send({message: "Item not found!"});
        }
    }

    order.push(...newOrder);
    res.send({message: "Order placed successfully!", order});
});
app.get('/bill',(req,res)=>{
    // Calculate total price by comparing with menu items
    let totalPrice=0;
    order.forEach(orderItem=>{
        const menuItem=Menu.find(item=>item.id===orderItem.item.id);
        if(menuItem){
            totalPrice+=menuItem.price*orderItem.quantity;
        }
    });
    res.send({order, totalPrice});
});

app.listen(3000,()=>{
    console.log("Server is running on port 3000");
});