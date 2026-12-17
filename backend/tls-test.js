const tls = require("tls");

const options = {
    host: "ac-luiw9kd-shard-00-00.qpg51az.mongodb.net",
    port: 27017,
    servername: "ac-luiw9kd-shard-00-00.qpg51az.mongodb.net",
    minVersion: "TLSv1.2"
};

console.log("Testing Node.js TLS connection...");

const socket = tls.connect(options, () => {
    console.log("✅ TLS CONNECTION SUCCESSFUL");
    console.log("Protocol:", socket.getProtocol());
    socket.end();
});

socket.on("error", (error) => {
    console.log("❌ TLS CONNECTION FAILED");
    console.log(error);
});