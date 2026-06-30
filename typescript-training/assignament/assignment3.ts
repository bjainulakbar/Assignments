//Create Array for storing student names
let StudentNames:string[]=["Suresh","Mahesh","Naresh"];

//Create Array for storing the marks
let StudentMarks:number[]=[75,80,82];

//Add 10 marks to each student using assignment operators
let UpdatedMarks: number[] =[];
for (let i=0;i<StudentMarks.length; i++) {
    UpdatedMarks[i]= StudentMarks[i] !+10; //using assignment operators
}

console.log(`${StudentNames[i]}: ${UpdatedMarks[i]}`)
