
const http = require("http");

const server = http.createServer((req, res) => {
  const url = req.url;

  if (url === "/home") {
    res.end("Welcome home");
  } 
  else if (url === "/about") {
    res.end("Welcome to About Us");
  } 
  else if (url === "/node") {
    res.end("Welcome to my Node Js project");
  } 
  else {
    res.writeHead(404, {
      "Content-Type": "text/plain"
    });
    res.end("Page Not Found");
  }
});

server.listen(3000, () => {
  console.log("Server running on port 3000");
});
