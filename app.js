
function fee() {

    var a1 = (Math.random() * 17).toFixed(0)
    var a2 = (Math.random() * 17).toFixed(0)
    var a3 = (Math.random() * 17).toFixed(0)
    var a4 = (Math.random() * 17).toFixed(0)
    var a5 = (Math.random() * 17).toFixed(0)
    var a6 = (Math.random() * 17).toFixed(0)
    var a = ['a', 'b', 'c', 'd', 'e', 'f', 0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
    var b = "#" + a[a1] + a[a2] + a[a3] + a[a4] + a[a5] + a[a6]
    var d = [...b]
    var c = [1, 1, 1, 1, 1, 1, 1]

    if (c.length == b.length) {

        console.log(b)

        document.body.style.backgroundColor = b;
        var h1 = document.querySelector("#one");
        h1.textContent = "HexCode = " + " " + b;

        rgb()
        function rgb() {
            var xyz
            var e = ['']
            d.forEach(function (value) {
                if (value >= 0) {
                    xyz = value
                    e.push(xyz)
                }
                else if (value == 'a') {
                    xyz = 10
                    e.push(xyz)
                }
                else if (value == 'b') {
                    xyz = 11
                    e.push(xyz)
                }
                else if (value == 'c') {
                    xyz = 12
                    e.push(xyz)
                }
                else if (value == 'd') {
                    xyz = 13
                    e.push(xyz)
                }
                else if (value == 'e') {
                    xyz = 14
                    e.push(xyz)
                }
                else if (value == 'f') {
                    xyz = 15
                    e.push(xyz)
                }
            })
            e.shift()
            var red1 = Number(e.slice(0, 1).join('')) * 16
            var red2 = Number(e.slice(1, 2).join(''))
            var red3 = red1 + red2

            var green1 = Number(e.slice(2, 3).join('')) * 16
            var green2 = Number(e.slice(3, 4).join(''))
            var green3 = green1 + green2

            var blue1 = Number(e.slice(4, 5).join('')) * 16
            var blue2 = Number(e.slice(5, 6).join(''))
            var blue3 = blue1 + blue2

            console.log('rgb(' + red3 + ',' + green3 + ',' + blue3 + ')')

            h3 = document.querySelector('#two')
            h3.textContent ='rgb(' + red3 + ',' + green3 + ',' + blue3 + ')'
            var checker = red3 + green3 + blue3 / 3
            console.log(checker)
            if (checker >= 180) {
                document.querySelector("p").style.color = "black";
                document.querySelector('h1').style.color = "black";
                document.querySelector('#one').style.color = 'black'
                document.querySelector('#two').style.color = 'black'
            }
            else {
                document.querySelector("p").style.color = "white";
                document.querySelector('h1').style.color = 'white'
                document.querySelector('#one').style.color = 'white'
                document.querySelector('#two').style.color = 'white'
            }
        }
    }
    else {
        fee()
    }
}
