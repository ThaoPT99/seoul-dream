const fs=require('fs')
fs.mkdirSync('outputs',{recursive:true})
let html=fs.readFileSync('index.html','utf8').replace(/assets\/[\w-]+\.png/g,p=>'data:image/png;base64,'+fs.readFileSync(p).toString('base64'))
fs.writeFileSync('outputs/Seoul-Dream.html',html)
