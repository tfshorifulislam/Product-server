const dns = require("node:dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

require('dotenv').config()
const cors = require('cors')
const express = require('express')
const app = express()
app.use(cors());
app.use(express.json());

const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const uri = process.env.MONGODB
const port = process.env.PORT

const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});

async function run() {
    try {
        await client.connect();

        const db = client.db("product");
        const collection = db.collection("product-items");


        app.get('/products', async (req, res) => {
            const result = await collection.find().toArray();
            res.send(result);
        })


        app.get('/products/:productId', async (req, res) => {
            const id = req.params.productId;
            const result = await collection.findOne({_id: new ObjectId(id)});
            console.log(result);
            res.send(result);
        })




        await client.db("admin").command({ ping: 1 });
        console.log("Pinged your deployment. You successfully connected to MongoDB!");
    } finally {
        // await client.close();
    }
}
run().catch(console.dir);





app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
