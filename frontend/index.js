// alert("Hello from JS!");

var users = [
    {
        "name":  "John",
        "gender" : "Male",
        "image" : "john.png"
    },
    {
        "name":  "Jane",
        "gender" : "Female",
        "image" : "jane.png"
    }
];

var curId = 0;
function toggleUser(){

    curId = (curId+1) % users.length;

    var name = document.getElementById("name");
    var gender = document.getElementById("gender");
    var image = document.getElementById("image");

    image.src = users[curId].image;
    gender.innerHTML = users[curId].gender;
    name.innerHTML = users[curId].name;

}

function randomUser(){
    fetch("https://randomuser.me/api")
    .then(function(res){
        return res.json();
    })
    .then(function(data){
        var name = document.getElementById("name");
        var gender = document.getElementById("gender");
        var image = document.getElementById("image");

        image.src = data.results[0].picture.large;
        gender.innerHTML = data.results[0].gender;
        name.innerHTML = data.results[0].name.first + " " + data.results[0].name.last;
    })
    .catch(function(err){
        console.log("Error: " + err);
    })
}