const net = require('net');
const client = new net.Socket();

client.connect(27017, 'ac-4s8u0ws-shard-00-00.vswnjgg.mongodb.net', function() {
	console.log('TCP Connected successfully!');
	client.destroy(); // kill client after server's response
});

client.on('error', function(err) {
	console.log('TCP Connection Error: ' + err.message);
});
