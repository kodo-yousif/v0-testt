// Custom server for Azure App Service Windows with iisnode
// Works with Next.js standalone output and handles named pipes

const { createServer } = require('http');
const { parse } = require('url');

// Get port - Azure sets this to a named pipe like \\.\pipe\xxx
const port = process.env.PORT || 3000;

// Check if PORT is a Windows named pipe
const isNamedPipe =
  typeof port === 'string' &&
  (port.includes('\\\\.\\pipe\\') || port.includes('//./pipe/'));

console.log('='.repeat(50));
console.log('Server starting...');
console.log(`NODE_ENV: ${process.env.NODE_ENV}`);
console.log(`PORT: ${port}`);
console.log(`Is Named Pipe: ${isNamedPipe}`);
console.log('='.repeat(50));

// Set production mode
process.env.NODE_ENV = 'production';

// Initialize Next.js
const next = require('next');

const app = next({
  dev: false,
  dir: __dirname,
  conf: {
    distDir: '.next',
  },
});

const handle = app.getRequestHandler();

app
  .prepare()
  .then(() => {
    const server = createServer((req, res) => {
      const parsedUrl = parse(req.url, true);
      handle(req, res, parsedUrl);
    });

    // Handle errors
    server.on('error', err => {
      console.error('Server error:', err);
      process.exit(1);
    });

    // Listen on named pipe or port
    if (isNamedPipe) {
      server.listen(port, () => {
        console.log(`> Ready on named pipe: ${port}`);
      });
    } else {
      const numericPort = parseInt(port, 10) || 3000;
      server.listen(numericPort, '0.0.0.0', () => {
        console.log(`> Ready on http://0.0.0.0:${numericPort}`);
      });
    }
  })
  .catch(err => {
    console.error('Failed to start server:', err);
    process.exit(1);
  });
