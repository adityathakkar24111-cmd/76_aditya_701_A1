const http = require("http");
const fs = require("fs");
const path = require("path");

const server = http.createServer((req, res) => {

    let filePath = "./public";

    if (req.url === "/") {
        filePath += "/index.html";
    } else {
        filePath += req.url;
    }

    const ext = path.extname(filePath);

    let contentType = "text/html";

    if (ext === ".css") {
        contentType = "text/css";
    }
    else if (ext === ".js") {
        contentType = "text/javascript";
    }

    fs.readFile(filePath, (err, content) => {

        if (err) {
            res.writeHead(404, { "Content-Type": "text/plain" });
            res.end("File Not Found");
        }
        else {
            res.writeHead(200, { "Content-Type": contentType });
            res.end(content);
        }

    });

});

server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});