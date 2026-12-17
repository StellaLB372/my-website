const testScores = [88, 94, 76, 100, 82, 91] 

for (let i = 0; i < testScores.length; i++) {
    console.log (testScores[i]) 
}
    let totalPoints = 0
    for(let i = 0; i < testScores.length; i++){
        totalPoints = totalPoints + testScores [i]
    }
    const averageScore = totalPoints / testScores.length
    console.log (averageScore)
//

//String
//console.log("10")
//console.log("Portland High School")

//Numbers
//console.log(10)
//console.log (10.54)

//Booleans
//console.log(true)
//console.log(false)






//Variables are used to store values for later use
//must choose "let" (the value may change)
//"const" (the value will remaine the same)


//let middleSchool = 'king ms'




//schoolName = Deering High School
//middleSchool = Lyman Moore MS




//Interactive User Input

// alert(Message).     -> creates a popup window with message in it
//alert('Welcome to my website')

// input(message).     -> create a popup with message and entry widget
// const response1 = prompt("What is your name")
// ÷onst response2 = promet("What is your favorite food?")





// alert("Thanks " + userName + "Enjoy ypur weekend!")


// Arithmetic Operater
// Basic Operater: +, -, *, 
// Modulus Operater a % b -> remainder after dividing a by b
// Exponents: a ** b -> a raised to the b power
// Increment (++) & Decrement (--): Quick +1 or -1 operations 

//let lives = 3 
// lives = lives - 1 
// console.log(lives) 

// concatenation and template literals
// concatenation: method for combining strings by adding them

//const userName = "Sam" 
//const userAge = 17
//const favoriteSubject = Math

//method 1 concaenation
//const message = Hello my name is " + userName +  "

// console.log(message)
//method 2: template literals
//const messageTwo = `Hello my name is $(userName) and I am $(userAge) years old`
//console.log (messageTwo)

// Multi-Lines String without \n
//const bio = ``
//=== USER PROFILE ===
//Name: ${userName}
//Age:${userAge} 
//console.log(bio) 

// console.log(hello)
//function slope(x1,y1, x2, y2){
    //numerator = y2 - y1;
    //denominator = x2 - x1

    //if( denominator === 0){
        //console.log ('divide by zero')

    // slope = numerator / denomiator

//slope(5,7,3,7) 
// arrow function
// const function_name = (params) => {
//      body of function    
//}

// const slope2 = (x1, y1, x2, y2)
    // numerator = y2 - y1;
    // denominator = x2 - x1
    // if( denominator === 0){
        //console.log ('divide by zero')
    
//const function_name = (params) => code to be executed
// const tipCalculator = (billAmnt, tipPercent) 
// billAmnt * tipPercent/100
//const tip = (100,20)
// console.log(`the tip is ${tip}`) //string litertal 

// arrow function 
// celsius (F-32)*5/9 

//const myPlaylist = ["Song 1", "Song 2", "Song 3", "Song 4"]
//console.log(myPlaylist, myPlaylist.length)
//console.log(myPlaylist[0])
//console.log(myPlaylist[2])
//console.log(myPlaylist[myPlaylist.length-1])
//myPlaylist.push("Song 5")
//myPlaylist.unshift("Song 6")
//const lastsong = myPlaylist.pop()
//console.log(lastsong)
//myPlaylist.splice(1,2,"Replacement Song", "Replacment Song")
//console.log(myPlaylist)

//Standard for Loop
//for(let i = 0; i < 10; i++) {
//console.log(`Lap number ${i}`)
