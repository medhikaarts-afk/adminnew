const dns = require('dns');
dns.setDefaultResultOrder('ipv4first');

const mongoose = require('mongoose');

const uri = "mongodb+srv://admin:admin123@medhikaadmin.vswnjgg.mongodb.net/?appName=medhikaadmin";

mongoose.connect(uri)
  .then(() => {
    console.log("SUCCESS WITH IPV4!");
    process.exit(0);
  })
  .catch(err => {
    console.error("FAIL WITH IPV4", err.message);
    process.exit(1);
  });
