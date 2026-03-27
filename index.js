var fs = require("fs");

// fs.readFile("abc.txt" , "utf8", function (err, data) {

//     if (err) throw err;
//     console.log(data);
// });


// fs.writeFile('abc.txt', "it is night time", 
//     function (err) {
//     if (err) throw err;
//     console.log('Content changed!');
// });

// fs.rename('abc.txt', 'myrenamedfile.txt', function (err) {
//     if (err) throw err;
//     console.log('File Renamed!');
//   });

fs.unlink("abc.txt", function (err) {
    if (err) throw err;
    console.log("File deleted!");

});


    