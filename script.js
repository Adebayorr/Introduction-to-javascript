/*
==================
TASK 1
==================
*/ 


let firstName = 'Fatai'
let lastName = 'Raheem'
let age = 24
const studentId = 'STU-39639'
const gpa = 3.9
let isEnrolled = true
let graduationDate = null
 
console.log(`firstName: ${firstName}`);
console.log(`lastName: ${lastName}`);
console.log(`age: ${age}`);
console.log(`studentId: ${studentId}`);
console.log(`gpa: ${gpa}`);
console.log(`isEnrolled: ${isEnrolled}`);
console.log(`graduationDate: ${graduationDate}`);


firstName = "Bayor"
console.log(`firstName: ${firstName}`);

/*
==================
TASK 2
==================
*/ 


let totalScore = 0
console.log("Current score: ", totalScore)

totalScore += 45
console.log('First test score is 45 and Current score is updated to: ', totalScore)

totalScore += 30
console.log('Second test score is 30 and Current score is updated to: ', totalScore)

totalScore -= 5
console.log('5 score penalty Current score is updated to: ', totalScore)

totalScore *= 2
console.log('Current Score doubled:', totalScore)

totalScore++
console.log('Current Score plus 1:',totalScore)

let remainder = totalScore % 7

console.log("Remainder when totalScore is divided by 7:", remainder)


/*
==================
TASK 3
==================
*/ 


let studentAge = "19";
let examScore = "74.5";
let passMark = "50";
let studentName = 101;

// Number() because it's self explanatory and convert values to a whole number
studentAge = Number(studentAge)
console.log(`Data type: ${typeof studentAge}, value: ${studentAge}`);

// Unary (+) converts a numeric string to a floating number and it's readability
examScore = +examScore
console.log(`Data type: ${typeof examScore}, value: ${examScore}`);

// Number() because it's self explanatory and convert values to a whole number
passMark = Number(passMark)
console.log(`Data type: ${typeof passMark}, value: ${passMark}`);

// String() method converts a number value into a string value
studentName = String(studentName)
console.log(`Data type: ${typeof studentName}, value: ${studentName}`);


let successful = examScore > passMark

console.log('examScore > passMark: ', successful)


/*
==================
TASK 4A
==================
*/ 

let score = 73

// score = 34
// score = 67
// score = 82

if (score >= 70 ) {
    console.log(`Score: ${score} | Grade: A - Distinction`)
} else if (score >= 60) {
    console.log(`Score: ${score} | Grade: B - Merit`)
} else if (score >= 50) {
    console.log(`Score: ${score} | Grade: C - Pass`)
} else if (score >= 40) {
    console.log(`Score: ${score} | Grade: D - Near Pass`)
} else {
    console.log(`Score: ${score} | Grade: F - Fail`)
}



/*
==================
TASK 4B
==================
*/ 
let month = 6

// month = 2
// month = 9
// month = 24

switch (month) {
    case 1:
        console.log('January')
        break;

    case 2:
        console.log('February')
        break;
    
    case 3:
        console.log('March')
        break;

    case 4:
        console.log('April')
        break;

    case 5:
        console.log('May')
        break;

    case 6:
        console.log('June')
        break;

    case 7:
        console.log('July')
        break;

    case 8:
        console.log('August')
        break;

    case 9:
        console.log('September')
        break;

    case 10:
        console.log('October')
        break;

    case 11:
        console.log('November')
        break;

    case 12:
        console.log('December')
        break;


    default:
        console.log("Not a valid month index")
        break;
}