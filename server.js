const http = require('http')
const os = require('os')
const path = require('path')
const fs = require('fs')


const server = http.createServer((req,res) => {
    res.end("This is my first server")
})

console.log(os.freemem())
console.log(os.homedir())
console.log(os.hostname())

console.log(__dirname)

fs.writeFileSync('message.txt', 'we are learning')

const fileData = fs.readFileSync('message.txt', 'utf-8')
console.log(fileData)


const fileManagerpath = path.join(__dirname, 'fileManager')
console.log(fileManagerpath, "fileManagerpath")

const fileReactPath = path.join(fileManagerpath, 'message.txt')
fs.writeFileSync(fileReactPath, "learn HTML, CSS ")


//fs.mkdirSync(fileManagerpath, {recursive:true})

fs.writeFileSync('./fileManager/message.txt', " Learn react")
const fileReact = fs.readFileSync('./fileManager/message.txt', 'utf-8')
console.log(fileReact)


server.listen(5003, ()=>{
    console.log("server started......")
})
