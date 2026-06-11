const dns = require('dns');
dns.setDefaultResultOrder('ipv4first');

const mongoose = require('mongoose');

const uri = "mongodb://admin:admin123@ac-4s8u0ws-shard-00-00.vswnjgg.mongodb.net:27017,ac-4s8u0ws-shard-00-01.vswnjgg.mongodb.net:27017,ac-4s8u0ws-shard-00-02.vswnjgg.mongodb.net:27017/medhikaarts?ssl=true&replicaSet=atlas-4s8u0ws-shard-0&authSource=admin&retryWrites=true&w=majority&appName=medhikaadmin";

mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 })
  .then(() => {
    console.log("SUCCESS WITH IPV4 AND NO SRV!");
    process.exit(0);
  })
  .catch(err => {
    console.error("FAIL", err.message);
    process.exit(1);
  });
