const events=require('events');
const ev=new events.EventEmitter();
ev.on('greet',(name)=>{
    console.log(`Hello ${name}`);
});

ev.emit('greet','John');