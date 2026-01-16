const fs = require('fs');
fs.writeFile('output.text', 'writing file', (err) => {
if (err) console.log('Error occurred');
else console.log ('File Written Successfully')
})