// Database Code
// Use an enviroment variable to encode the database

import app from "./server.js"
import mongodb from "mongodb"
// import ReviewsDAO from "./dao/reviewsDAO.js" // Data Access Object

const MongoClient = mongodb.MongoClient;
const mongo_username = process.env['MONGO_USERNAME'];
const mongo_password = process.env['MONGO_PASSWORD'];

const uri = `mongodb+srv://${mongo_username}:${mongo_password}@cluster0.ee1crny.mongodb.net/?appName=Cluster0`;

const port = 8000;

MongoClient.connect(
  uri,
  {
    maxPoolSize: 50,
    waitQueueTimeoutMS: 2500,
    useNewUrlParser: true
  }).catch(err => {
    console.error(err.stack)
    process.exit(1)
  }).then(async client => {
    app.listen(port, () => {
      console.log(`listening on port ${port}`)
    })
  });