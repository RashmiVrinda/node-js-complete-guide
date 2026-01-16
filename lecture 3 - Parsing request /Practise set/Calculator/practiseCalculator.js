const {sumRequestHandler} = require('./sum')

const url = require("url");

const userRequestHandler = (req, res) => {
  console.log(req.url, req.method);

  // Home page
  if (req.url === "/" && req.method === "GET") {
    res.setHeader("Content-Type", "text/html");
    return res.end(`
      <h1>Welcome to Calculation page</h1>
      <a href="/calculator">Go to Calculator</a>
    `);
  }

  // Calculator page
  else if (req.url === "/calculator" && req.method === "GET") {
    res.setHeader("Content-Type", "text/html");
    return res.end(`
      <form action="/calculate-result" method="POST">
        <input type="number" name="a" required>
        <input type="number" name="b" required>
        <button type="submit">=</button>
      </form>
    `);
  }

  // Result page

  else if (req.url.toLowerCase() === "/calculate-result" && req.method === "POST") {
    return sumRequestHandler(req, res);
   }

  // 404 page (ONLY if nothing matched)
  res.setHeader("Content-Type", "text/html");
  res.end(`
    <h1>404 Error - Page Does Not Exist</h1>
    <a href="/">Go to Home</a>
  `);
};

module.exports = userRequestHandler;
