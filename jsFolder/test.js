console.log("Hello World!");
let me = 0;

function createCounter() {
  let count = 0;

  return function () {
    count++;
    return count;
  };
}

const counter = createCounter();

console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3

function power(base, exponent) {
  if (exponent == 0) {
    return 1;
  } else {
    return base * power(base, exponent - 1);
  }
}
console.log(power(2, 5));
console.log(power(2, 6));
console.log(power(2, 7));
console.log(power(2, 8));



let xx = NaN;
console.log(isNaN(xx));

(function test (){
  let x = "Masoud";
  console.log(this.x);
})();
// ()();





let person = {
  name: "Masoud",
  x : "asds"
};

function greet() {
  console.log(this.name, this.x)
}

greet.call(person, "Dehdar");


function ok (callback){return callback();};

function okk(){return "Dehdar"};



console.log(ok(okk));



let tt = "Masoud";
console.log(tt.length);



const company = {
    name: "TechSolutions",
    founded: 2018,

    location: {
        country: "Sweden",
        city: "Malmo",
        address: {
            street: "Main Street",
            number: 25,
            postalCode: "211 20"
        }
    },

    departments: [
        {
            name: "Development",
            manager: {
                name: "Anders",
                age: 35,
                role: "Senior Developer"
            },
            employees: [
                {
                    id: 1,
                    name: "Alex",
                    skills: ["JavaScript", "React", "Node.js"]
                },
                {
                    id: 2,
                    name: "Sara",
                    skills: ["C#", ".NET", "SQL"]
                }
            ]
        },
        {
            name: "Marketing",
            manager: {
                name: "Maria",
                age: 40,
                role: "Marketing Director"
            },
            employees: [
                {
                    id: 3,
                    name: "John",
                    skills: ["SEO", "Google Ads"]
                }
            ]
        }
    ],

    projects: {
        project1: {
            name: "Website",
            status: "Active",
            technologies: ["HTML", "CSS", "JavaScript"]
        },
        project2: {
            name: "Backend API",
            status: "Completed",
            technologies: ["C#", "SQL", "Docker"]
        }
    }
};

console.log("------------------------------------")
this.xxx = "Kamel";

function kk (){
  this.xxx = "Masoud";
  return console.log(this.xxx); 
}; 
console.log(kk()); //this { xxx: 'Kamel' }  //this.xxx kamel
//console.log(kk.call(this)) //again refers to global
//1. the global gets kamel
//2. function overriders to Masoud
//3. global is used with kk.call(this) gives the object property { xxx: 'Kamel' } 
//4. global is used with kk.call(this.xxx) gives the value of property.

console.log("------------------------------------")
function countDown(number) {
    if (number === 0) {
        return;
    }

    console.log(number);
    countDown(number - 1);
}



let player = {name: "Mkon"};
console.log(player["name"]);
console.log("------------------------------------")
console.log("------------------------------------")




// 1. Initial array
let developers = ["Masoud", "Ahmed", "Sara"];

// 2. Add and remove elements
developers.push("John");       // Add at end
developers.unshift("Ali");    // Add at beginning
developers.pop();             // Remove last
developers.shift();           // Remove first

// 3. Find and check elements
console.log(developers.indexOf("Masoud"));
console.log(developers.includes("Sara"));

// 4. Extract and combine arrays
let senior = developers.slice(0, 2);
let junior = ["David", "Emma"];
let team = senior.concat(junior);

// 5. Spread and rest
let updatedTeam = [...team, "John"];

function addDevelopers(...names) {
    return names;
}

let newMembers = addDevelopers("Lisa", "Peter");

// 6. Destructuring
let [first, second, ...others] = updatedTeam;

// 7. String methods
let name = "  masoud dehdar  ";

let cleanName = name.trim().toUpperCase();
let formattedName = cleanName.replace("DEHDAR", "DEVELOPER");

// 8. JSON
let json = JSON.stringify(updatedTeam);
let restoredTeam = JSON.parse(json);

// 9. Output
console.log({
    first,
    second,
    others,
    formattedName,
    newMembers,
    restoredTeam
});


console.log("------------------------------------")
console.log("------------------------------------")
console.log("------------------------------------")
console.log("------------------------------------")


let personx = {
    name: "Masoud",
    age: 30,
    profession: "Developer"
};

for (let key of Object.values(personx)) {
    console.log(key);
}

for(let asd in personx){console.log(asd)};





















