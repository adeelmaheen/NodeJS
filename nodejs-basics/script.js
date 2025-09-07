const fs = require('fs');

fs.writeFile('example.txt', 'Hello this is my First File i craete with nodejs. ', (err) => {
  if (err) {
    console.error('Error reading file:', err);
    return;
  }
  console.log('File content" written successfully.');
});

fs.readFile("example.txt", "utf-8", (err,data)=>{
    if (err){
        console.error('Error reading file:', err);
        return;
    }
    else{
        console.log("File content:", data);
    }
    }
)

fs.appendFile("example.txt","\nThis is the appended text.", (err)=>{
    if(err){
        console.error('Error appending file:', err);
        return;
    }
    else{
        console.log("File content appended successfully.");
    }
})

fs.unlink("hello.txt",(err)=>{
    if(err){
        console.error('Error deleting file:', err);
    }
    else{
        console.log("File deleted successfully.");
    }
})

fs.rename("maheen.txt","node.txt", (err)=>{
    if (err){
        console.error('Error renaming file:', err);
    }
    else{
    console.log("File renamed successfully.");
    }
})

fs.copyFile("example.txt", "./copy/node.txt", (err)=>{
    if (err){
        console.error('Error copying file:', err);
    }
    else{
        console.log("File copied successfully.");
    }
})

// If Folder empty then only it will delete
fs.rmdir("./copy1",(err)=>{
    if(err){
        console.error('Error deleting directory:', err);
    }
    else{
        console.log("Directory deleted successfully.");
    }
})

// It will delete folder with all its content
fs.rmdir("./copy",{ recursive: true },(err)=>{
    if(err){
        console.error('Error deleting directory:', err);
    }
    else{
        console.log("Directory deleted successfully.");
    }
})

// It will create folder if not exists
fs.mkdir("./copy1", { recursive: true }, (err)=>{
    if(err){
        console.error('Error creating directory:', err);
    }
    else{
        console.log("Directory created successfully.");
    }
})

// It will read all files and folder inside a directory
fs.readdir("./", (err, files)=>{
    if(err){
        console.error('Error reading directory:', err);
    }
    else{
        console.log("Directory files:", files);
    }
})

// It will give stats of a file
fs.stat("example.txt", (err, stats)=>{
    if(err){
        console.error('Error getting file stats:', err);
    }
    else{
        console.log("File stats:", stats);
        console.log("Is file:", stats.isFile());
        console.log("Is directory:", stats.isDirectory());
    }
})