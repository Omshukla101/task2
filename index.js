
const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {

  // HOME PAGE
  if (req.url === '/' && req.method === 'GET') {

    fs.readFile('data.txt', 'utf8', (err, data) => {

      if (err && err.code !== 'ENOENT') {
        res.statusCode = 500;
        return res.end('Error reading file');
      }

      const savedData = data || 'No data available';

      res.setHeader('Content-Type', 'text/html');

      res.end(`
        <h1>Saved Data</h1>
        <h2>${savedData}</h2>

        <hr>

        <h1>Enter Your Name</h1>

        <form action="/submit" method="POST">
          <input 
            type="text" 
            name="name" 
            placeholder="Enter your name"
            required
          >

          <button type="submit">Submit</button>
        </form>
      `);

    });

  }

  // POST REQUEST
  else if (req.url === '/submit' && req.method === 'POST') {

    let dataChunk = [];

    req.on('data', (chunk) => {
      dataChunk.push(chunk);
    });

    req.on('end', () => {

      const data = Buffer.concat(dataChunk).toString();

      const params = new URLSearchParams(data);
      const name = params.get('name') || '';

      fs.writeFile('data.txt', name, (err) => {

        if (err) {
          res.statusCode = 500;
          return res.end('File writing error');
        }

        // REDIRECT
        res.writeHead(302, {
          'Location': '/'
        });

        res.end();

      });

    });

  }

  else {
    res.statusCode = 404;
    res.end('Page not found');
  }

});

server.listen(3000, () => {
  console.log('Server running on port 3000');
});
