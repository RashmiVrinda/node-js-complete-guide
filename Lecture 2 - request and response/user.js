const http = require('http');
 const fs = require('fs');
const server = http.createServer((req,res)=> {console.log(req.url, req.method, req.headers);

if (req.url === '/'){res.setHeader('content-type','text/html');
    res.write('<html>');
    res.write('<head><title>Complete Coding</title></head>');
    res.write('<body><h1> Enter your details: </h1>');
    res.write('<form action="/submit-details" method="POST">');

  res.write(
    '<input type="text" id="name" name="name" placeholder="Enter your name"><br><br>'
  );

  res.write('<label for="gender">Gender:</label>');

  res.write(
    '<input type="radio" id="male" name="gender" value="male">'
  );
  res.write('<label for="male">Male</label>');

  res.write(
    '<input type="radio" id="female" name="gender" value="female">'
  );
  res.write('<label for="female">Female</label><br><br>');

  res.write('<button type="submit">Submit</button>');
  res.write('</form>');
    res.write('</body>');
    res.write('</html>');
return res.end();} 

else if (req.url === '/products'){res.setHeader('content-type','text/html');
    res.write('<html>');
    res.write('<head><title>Complete Coding</title></head>');
    res.write('<body><h1> Checkout our products </h1></body>');
    res.write('</html>');
return res.end();} 
else if (req.url.toLowerCase() === '/submit-details' && req.method == 'POST'){
fs.writeFileSync('user.txt', 'Rashmi Das');
res.statusCode = 302;
res.setHeader('Location', '/');
return res.end();
}
    res.setHeader('content-type','text/html');
    res.write('<html>');
    res.write('<head><title>Complete Coding</title></head>');
    res.write('<body><h1> Like/ Share/ Subscribe</h1></body>');
    res.write('</html>');
res.end();
});


const PORT = 3000;

server.listen(PORT, ()=> {console.log (`server running on address http://localhost:${PORT}`);

});

