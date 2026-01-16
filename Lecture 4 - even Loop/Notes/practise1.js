console.log('1. Start of script');

// Microtask queue (Promise)-async
Promise.resolve().then(() => console.log('2. Microtask 1'));

// Timer queue-async
setTimeout(() => console.log('3. Timer 1'), 0);

// I/O queue-async
const fs = require('fs');
fs.readFile('user-details.txt', () => console.log('4. I/O operation'));

// Check queue-async
setImmediate(() => console.log('5. Immediate 1'));

// Close queue-async
process.on('exit', (code) => {
  console.log('6. Exit event');
});

console.log('7. End of script');
// 1,7,2,3,5,4,6