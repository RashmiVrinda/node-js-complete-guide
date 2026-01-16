const sumRequestHandler = (req, res)=> {
console.log ("In Sum Request Handler",req.url);

const body = [];
req.on ('data',chunk =>body.push(chunk));
req.on ('end',()=>{ const bodyStr= Buffer.concat(body).toString();
    const params = new URLSearchParams(bodyStr);
    const bodyObj = Object.fromEntries(params);
    const result = Number(bodyObj.a) + Number(bodyObj.b);
    console.log(result);
 res.setHeader("Content-Type", "text/html");
  res.end(`
    <h1>Your result is ${result}</h1>
    <a href="/">Go to Home</a>
  `);
  return res.end();
});};
exports.sumRequestHandler = sumRequestHandler;