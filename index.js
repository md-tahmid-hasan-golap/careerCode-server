const express = require('express');
const cors = require('cors');
require('dotenv').config()
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const app = express();
const port = process.env.PORT || 3000;



app.use(cors())
app.use(express.json())




const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.u8prwai.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();

    const jobsCollaction = client.db('careerCode').collection('jobs')
    const applicationCollaction = client.db('careerCode').collection('applications')
     //jobs api

      app.get('/jobs', async(req, res) => {
        const result = await jobsCollaction.find().toArray()
        res.send(result)
      })


      app.get('/jobs/:id', async(req,res) => {
        const id = req.params.id;
        const query = {_id: new ObjectId(id)}
        const result = await jobsCollaction.findOne(query)
        res.send(result)
      })

 // job application related api
app.get('/applications', async(req,res) => {
    const email = req.query.email;
    const query = {
        applications: email
    }
    const result = await applicationCollaction.find(query).toArray()

    // for(const application of result){
    //     const jobId = application.jobId
    //     const jobQuery = {_id: new ObjectId(jobId)}
    //     const job = await jobsCollaction.findOne(jobQuery)
    //     applications.company = job.company
    // }
    res.send(result)
})

 app.post('/applications', async(req,res) => {
    const application = req.body
    console.log(application)
    const result = await applicationCollaction.insertOne(application)
    res.send(result)
 })
    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);




app.get('/', (req, res) => {
  res.send('Career Code is Cooking!')
})

app.listen(port, () => {
  console.log(`Career Code sderver is running on port ${port}`)
})