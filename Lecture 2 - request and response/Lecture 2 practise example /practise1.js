const http = require('http');
const server = http.createServer((req,res)=> {console.log(req.url, req.method, req.headers)

if (req.url === '/'){ res.setHeader('Content-Type', 'text/html');

    res.write('<html>');
    res.write('<head><title>Welcome to Myntra</title></head>');
    res.write('<body><h1> Welcome to myntra: </h1>');
    res.write('<nav>');
    res.write('<a href="/Home"><button>Home</button></a>')
res.write ('<a href="/Men"><button>Men</button></a>')
res.write ('<a href="/Women"><button>Women</button></a>')
res.write ('<a href="/Kids"><button>Kids</button></a>')
res.write ('<a href="/Cart"><button>Cart</button></a>')
res.write('</nav>');

 res.write('</body>');
    res.write('</html>');
return res.end();} 

else if (req.url === '/Home'){ res.setHeader('Content-Type','text/html')
 res.write('<a href="https://www.myntra.com/"><button>Home</button></a>')
 res.write('<html>');
    res.write('<head><title>Welcome to Myntra</title></head>');
    res.write('<body><h1> Welcome to Home: </h1>');
    res.write('<nav>');
res.write('</nav>');

 res.write('</body>');
    res.write('</html>');
return res.end();} 
else if (req.url === '/Men'){ res.setHeader('Content-Type','text/html')
res.write('<a href="https://www.myntra.com/men"><button>Home</button></a>')
 res.write('<html>');
    res.write('<head><title>Welcome to Myntra</title></head>');
    res.write('<body><h1> Welcome to Men: </h1>');
    res.write('<nav>');
    
res.write ('<a href="/Men"><button>Men</button></a>')
res.write('</nav>');

 res.write('</body>');
    res.write('</html>');
return res.end();} 

else if (req.url === '/Women'){ res.setHeader('Content-Type','text/html')
res.write('<a href="https://www.myntra.com/women"><button>Home</button></a>')
 res.write('<html>');
    res.write('<head><title>Welcome to Myntra</title></head>');
    res.write('<body><h1> Welcome to Women: </h1>');
    res.write('<nav>');
res.write ('<a href="/Women"><button>Women</button></a>')
res.write('</nav>');

 res.write('</body>');
    res.write('</html>');
return res.end();} 
else if (req.url === '/Kids'){ res.setHeader('Content-Type','text/html')
res.write('<a href="https://www.myntra.com/Kids"><button>Home</button></a>')
 res.write('<html>');
    res.write('<head><title>Welcome to Myntra</title></head>');
    res.write('<body><h1> Welcome to Kids: </h1>');
    res.write('<nav>');
res.write ('<a href="/Kids"><button>Kids</button></a>')
res.write('</nav>');

 res.write('</body>');
    res.write('</html>');
return res.end();}
else if (req.url === '/Cart'){ res.setHeader('Content-Type','text/html')
res.write('<a href="https://www.myntra.com/Checkout"><button>Home</button></a>')
res.end();}
});


const PORT = 3000;
server.listen(PORT,() => {console.log(`server running on address http://localhost:${PORT}`)} )
 