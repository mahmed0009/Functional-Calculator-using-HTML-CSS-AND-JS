let screenValue = ""

let sum = "(2+2)/2"
console.log(eval(sum))

function buttonToText() {
    let button = document.querySelector(".buttons").getElementsByTagName("button")

    Array.from(button).forEach(e => {
        e.addEventListener("click", () => {
            if (e.innerHTML == "C") {
                screenValue = screenValue.split("")
                if (screenValue.length > 0) {
                    screenValue.pop()
                    screenValue = screenValue.join("")    
                }
            } else if (e.innerHTML == "CC") {
                screenValue = ""
                document.querySelector(".output").style.fontSize = "32px"
            } else if (e.innerHTML == "=") {
                screenValue = screenValue.replaceAll("x","*")
                try{
                    screenValue = eval(screenValue)
                }catch(e){
                    screenValue = e.toString()
                    document.querySelector(".output").style.fontSize = "14px";
                }
            } else {
                screenValue += e.innerHTML
            }

            if (screenValue.length == 28){
                document.querySelector(".output").style.fontSize = "24px"
            }else if(screenValue.length == 37){
                document.querySelector(".output").style.fontSize = "18px"
            }else if(screenValue.length == 78){
                document.querySelector(".output").style.fontSize = "12px"
            }

            // this will show the value on the screen
            let screen = document.querySelector(".output")
            screen.innerHTML = screenValue
        })
    });

}

function main() {
    buttonToText()
}

main()