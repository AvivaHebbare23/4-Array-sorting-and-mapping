var ch=['y', "word", "apple", "train"]
document.write(ch.sort()+ "<br>")
document.write(ch.reverse() + "<br>")

var points = [40, 100, 1, 5, 25, 10]

document.getElementById("result").innerHTML = points;

function ascending()
{
    points.sort(function(a, b) {
        return a - b
    });
    document.getElementById("result").innerHTML = points;
}

function descending() {
    points.sort(function (a, b) {
        return b - a
    });
    document.getElementById("result").innerHTML = points;
}

document.write("<hr>")

var demo=[7, 6, 5, 1, 2, 3];
function mul(n)
{
    return n*10
}

var newdemo=demo.map(mul);
document.write("Original array: "+demo+"<br>")
document.write("Mapped array: " + newdemo + "<hr>")

var a=5, b = 4;
document.write(a+b+"<br>")
var x = 8, y = 7, z = 6;
document.write(eval("x+y*z")+"<br>")