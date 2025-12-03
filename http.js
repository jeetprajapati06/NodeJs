const { log } = require('console');
const fs = require('fs');
const http = require('http');

const server = http.createServer(async(req,res)=>{

    const files = async (filename)=>{
       let read = await fs.readFileSync(`./${filename}.html`,'utf-8',(err,data)=>{
            if(!err){
                return data;
            }
        })
        res.write(read);
        res.end();
    }
    
    if(req.url == '/'){

        let indexx = await files('indexx');
        res.write(indexx);
        res.end();
        
    } else if (req.url == '/b'){

        let j= await files('b');
        res.write(j);
        res.end();
        
    }

});
server.listen(3000,(err)=>{
    if(!err){
        console.log("server run SuccessFully ");
    }
})