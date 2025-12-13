//1. Write a function that logs the current file path and directory. (0.5 Grade)
const { log } = require('node:console');
const path = require('node:path');
console.log(__dirname);
console.log(__filename);
//2. Write a function that takes a file path and returns its file name. (0.5 Grade)
console.log({__filename});
console.log(path.join(__dirname, "report.pdf"));
console.log(path.basename(path.join(__dirname, "report.pdf")));
//3. Write a function that builds a path from an object (0.5 Grade)
console.log(path.join('/folder','app.js'));
//4. Write a function that returns the file extension from a given file path. (0.5 Grade)
console.log(path.extname(__filename));
//5. Write a function that parses a given path and returns its name and ext. (0.5 Grade)
console.log(path.parse(__filename));
//6. Write a function that checks whether a given path is absolute. (0.5 Grade)
console.log(path.isAbsolute('D:/project/file.txt'));
//7. Write a function that joins multiple segments (0.5 Grade)
console.log(path.join('src', 'components', 'App.js'));
//8. Write a function that resolves a relative path to an absolute one. (0.5 Grade)
console.log(path.resolve('src', 'index.js'));
//9. Write a function that joins two paths. (0.5 Grade)
console.log(path.join('folder1', 'folder2', 'file.txt'));
//10. Write a function that deletes a file asynchronously. (0.5 Grade)
//• Input Example: /path/to/file.txt
//• Output Example: The file.txt is deleted.
//11. Write a function that creates a folder synchronously. (1 Grade)
//• Output Example: “Success”

try {
    fs.mkdirSync("dist/src",{ recursive: true});
    
} catch (Success) {
    console.log("Success");
}


//12. Create an event emitter that listens for a "start" event and logs a welcome message. (0.5 Grade)
//• Output Example: Welcome event triggered!
const { EventEmitter } = require('node:events');
const event = new EventEmitter();
event.on("start", () => {
    console.log("Welcome event triggered!");
}
);
event.emit("start");
//13. Emit a custom "login" event with a username parameter. (0.5 Grade)
//• Input Example:"Ahmed"
//• Output Example: “User logged in: Ahmed”
event.on("login", (username) => {
    console.log(`User logged in: ${username}`);
});
event.emit("login", "Ahmed");
//14. Read a file synchronously and log its contents. (1 Grade)
//• Input Example:"./notes.txt"    const fs = require('node:fs');
//• Output Example: the file content => “This is a note.”

   const fs = require('node:fs');

const absolutePath = path.resolve('./notes.txt');
const data = fs.readFileSync(absolutePath,{ encoding: 'utf8' });
console.log(data);
//15. Write asynchronously to a file. (1 Grade)
//• Input: path:"./async.txt", content:"Async save"
fs.writeFile('./async.txt','async save', (err) => {
    if(err){
        console.log(err);
        
    }
});
//16. Check if a directory exists. (0.5 Grade)
//• Input Example: "./notes.txt"
//• Output Example: true
const exist = fs.existsSync('./notes.txt');
console.log(exist);
//17. Write a function that returns the OS platform and CPU architecture. (0.5 Grade)
//• Output Example: {Platform: “win32”, Arch: “x64”}
const os = require('node:os');
console.log({Platform: os.platform(), Arch: os.arch()});
