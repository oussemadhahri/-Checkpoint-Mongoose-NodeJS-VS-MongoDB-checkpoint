const express = require('express')
require('dotenv').config()
const app = express()
//middlewares
app.use(express.json())
///connect to DataBase
const connectDB = require('./config/connectDB')
const Person = require('./models/person')
connectDB()

const insertPerson = async(newperson)=>{
    try {

        const PersonToadd =new Person(newperson);
       await PersonToadd.save();
       console.log('Person inserted successfully:', PersonToadd);
    } catch (error) {
        console.log('Error inserting person:', error);
    }
};
let person1 = {
    name: "oussema",
    age:23,
    favoriteFoods: ["machwi 7out", "couscous bel 3allouch","machwi l7am"]
    
};
//insertPerson(person1);
//---------------------------------------------------------------------------------
let person2 = {
 name: "oussema",
    age:23,
    favoriteFoods: ["machwi 7out", "couscous bel 3allouch","machwi l7am"]
    
};
    let person3 = {
 name: "ahmed",
    age:30,
    favoriteFoods: ["kafteji", "couscous bel 3allouch","tajine l7am"]
};
let person4 = {
 name: "sara",
    age:27,    
    favoriteFoods: ["salade mechouia", "couscous bel 3allouch","grilled chicken"]
};
let person5 = {
 name: "mohamed",       
    age:35,
    favoriteFoods: ["brik", "couscous bel 3allouch","lablebi"]
}; 

//insertPerson(person1);
//---------------------------------------------------------------------------------
const insertpeaple = async(arr)=>{
    try {
        const peapleToInsert = await Person.insertMany(arr);
        console.log('People inserted successfully:');
    } catch (error) {
        console.log('Error inserting people:', error);
    }
};






const port = process.env.PORT 

app.listen(port, (err) => {
err
    ?console.log( err)
    :console.log(`Server is on http://localhost:${port}`);
  });