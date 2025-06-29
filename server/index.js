const express = require("express")
const app = express()
const cors = require('cors')
require('dotenv').config()
const port = process.env.PORT || 3000
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const { u } = require("framer-motion/m")


const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@webdevwithraseldb.abql54r.mongodb.net/?retryWrites=true&w=majority&appName=WebDevWithRaselDB`;

//middleware
app.use(cors())
app.use(express.json())

app.get("/", (req, res) => {
    res.send("this is server side")
})





// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});


async function run() {
    const database = client.db("portfolio")
    const projectCollection = database.collection("all_project")
    const blogCollection = database.collection("blogs")
    const contactCollection = database.collection("contact")
    try {

        //add project 
        app.post("/add-project", async (req, res) => {
            const projectData = req.body


            const result = await projectCollection.insertOne(projectData)
            console.log(result)
            res.status(201).send(result)
        })

        //get data
        app.get("/all-project", async (req, res) => {
            const allproject = await projectCollection.find().toArray()
            res.status(200).send(allproject)
        })
        app.get("/single_project/:id", async (req, res) => {
            const id = req.params.id
            const filter = {
                _id: new ObjectId(id)
            }
            const singleData = await projectCollection.findOne(filter)
            res.send(singleData)
        })

        //update project
        app.put("/project_update/:id", async (req, res) => {
            const id = req.params.id
            const data = req.body
            const filter = {
                _id: new ObjectId(id)
            }
            const doc = {
                $set: data
            }
            const updateData = await projectCollection.updateOne(filter,doc)
            console.log(updateData)
            res.send(updateData)
        })

        //add blog post
        app.post("/add-blog",async(req,res)=>{
            const data = req.body
            const blogResponse = await blogCollection.insertOne(data)
            res.send(blogResponse)
            console.log(blogResponse)
        })
        app.get('/all-blogs',async(req,res)=>{
            const all_blogs = await blogCollection.find().toArray()
            res.send(all_blogs)
        })
        app.post("/contact",async(req,res)=> {
            const data = req.body
            const response = await contactCollection.insertOne(data)
            res.send(response)
          
        })
        app.get('/all_contact',async(req,res)=>{
            const contact = await contactCollection.find().toArray()
            res.send(contact)
        })
        // // Send a ping to confirm a successful connection
        // await client.db("admin").command({ ping: 1 });
        // console.log("Pinged your deployment. You successfully connected to MongoDB!");
    } finally {
        // Ensures that the client will close when you finish/error
        // await client.close();
    }
}
run().catch(console.dir);




app.listen(port, () => {
    console.log(`this is your port http://localhost:${port}`)
})