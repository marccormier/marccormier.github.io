const http = require('http');
const fs = require('fs');
const net = require('net');
const WebSocket = require('ws');

// 1. Serve the HTML client
const server = http.createServer((req, res) => {
  fs.readFile('index.html', (err, data) => {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(data);
  });
});

// 2. Attach WebSocket server
const wss = new WebSocket.Server({ server });

wss.on('connection', (ws) => {
  let ircSocket = null;

  ws.on('message', (message) => {
    const data = JSON.parse(message);
    console.log('RAW : '+data);

    // Connect and send mandatory IRC registration commands
    if (data.type === 'connect') {
      let registered = false;

      ircSocket = net.createConnection({ host: data.host, port: data.port }, () => {
        ws.send(JSON.stringify({ line: '*** TCP Connected. Sending NICK and USER...' }));
        ircSocket.write(`NICK ${data.nick}\r\n`);
        ircSocket.write(`USER ${data.nick} 0 * :Web IRC Client\r\n`);
      });

      let buffer = '';
      ircSocket.on('data', (chunk) => {
        buffer += chunk.toString();
        const lines = buffer.split('\r\n');
        buffer = lines.pop();

        lines.forEach((line) => {
          if (!line) return;

          // Log every raw incoming IRC line from Undernet to the Node.js console
          console.log('[RAW IN]:', line);

          if (line.startsWith('PING ')) {
            const payload = line.slice(5);
            ircSocket.write(`PONG ${payload}\r\n`);
            console.log('[RAW OUT]:', `PONG ${payload}`);
          }

          // Wait for 001 (Welcome) before authenticating with X and joining channels
          if (!registered && line.includes(' 001 ')) {
            registered = true;

            if (data.UserName && data.PassWord) {
              ircSocket.write(`PRIVMSG X@channels.undernet.org :LOGIN ${data.UserName} ${data.PassWord}\r\n`);
              ws.send(JSON.stringify({ line: `*** Sent LOGIN request for ${data.UserName} to X` }));
              console.log('[RAW OUT]:', `PRIVMSG X@channels.undernet.org :LOGIN ${data.UserName} ********`);
            }

            // Auto-join #MCBRADY
            ircSocket.write('JOIN #MCBRADY\r\n');
            ws.send(JSON.stringify({ line: '*** Joining #MCBRADY...' }));
            console.log('[RAW OUT]: JOIN #MCBRADY');
          }

          ws.send(JSON.stringify({ line }));
        });
      });

      ircSocket.on('close', () => {
        console.log('*** Disconnected from IRC server.');
        ws.send(JSON.stringify({ line: '*** Disconnected from IRC server.' }));
      });

      ircSocket.on('error', (err) => {
        console.error('*** Socket Error:', err.message);
        ws.send(JSON.stringify({ line: `*** Socket Error: ${err.message}` }));
      });
    }

    // Forward raw IRC commands (e.g., JOIN, PRIVMSG) from HTML to Undernet
    if (data.type === 'raw' && ircSocket) {
      console.log('[RAW OUT]:', data.command);
      ircSocket.write(`${data.command}\r\n`);
    }
  });

  ws.on('close', () => {
    if (ircSocket) ircSocket.destroy();
  });
});

server.listen(8000, () => {
  console.log('Web IRC client running at http://localhost:8000');
});