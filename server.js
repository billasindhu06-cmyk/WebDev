var express = require("express");
var app = express();
var port = process.env.PORT || 6700;

app.use(express.static("frontend"));
app.listen(port, function(){
    console.log("App running on local host: http://localhost:" + port);
})

