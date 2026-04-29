else if (req.url === '/style.css') {
    fs.readFile('style.css', (err, data) => {
        res.writeHead(200, { 'Content-Type': 'text/css' });
        res.end(data);
    });

} else if (req.url === '/script.js') {
    fs.readFile('script.js', (err, data) => {
        res.writeHead(200, { 'Content-Type': 'application/javascript' });
        res.end(data);
    });
}