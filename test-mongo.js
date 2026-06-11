const mongoose = require('mongoose');

const uri = "mongodb://admin:admin123@ac-4s8u0ws-shard-00-00.vswnjgg.mongodb.net:27017,ac-4s8u0ws-shard-00-01.vswnjgg.mongodb.net:27017,ac-4s8u0ws-shard-00-02.vswnjgg.mongodb.net:27017/?ssl=true&replicaSet=atlas-4s8u0ws-shard-0&authSource=admin&retryWrites=true&w=majority&appName=medhikaadmin";

mongoose.connect(uri)
  .then(() => {
    console.log("SUCCESS!");
    process.exit(0);
  })
  .catch(err => {
    console.error("FAIL", err.message);
    process.exit(1);
  });
