// Database Code
// Use an enviroment variable to encode the database

import dotenv from 'dotenv';
dotenv.config();

import app from "./server.js"
import mongodb from "mongodb"
import ReviewsDAO from "./dao/reviewsDAO.js" // Data Access Object

const MongoClient = mongodb.MongoClient;
const mongo_username = process.env['MONGO_USERNAME'];
const mongo_password = process.env['MONGO_PASSWORD'];
const mongo_cluster = process.env['MONGO_CLUSTER'];
const mongo_db = process.env['MONGO_DB'];
const uri = `mongodb+srv://${mongo_username}:${mongo_password}@${mongo_cluster}/?appName=${mongo_db}`;

const port = 8000;

MongoClient.connect(
  uri,
  {
    maxPoolSize: 50, // poolSize
    waitQueueTimeoutMS: 2500, // wtimeoutMS not needed
    //useNewUrlParser: true // deprecated
  }).catch(err => {
    console.error(err.stack)
    process.exit(1)
  }).then(async client => {
    await ReviewsDAO.injectDB(client)
    app.listen(port, () => {
      console.log(`listening on port ${port}`)
    })
  });