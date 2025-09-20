// Assignment 1
const student = [
    {name: "Zaid", marks: 85},
    {name: "Ahmed", marks: 80},
    {name: "Atif", marks: 78},
    {name: "Basit", marks: 60},
];

// const table = document.querySelector('#studentTable');

// for(let i = 0; i < student.length; i++){

//     console.log(student[i])
//     table.innerHTML += `
//     <tbody>
//         <tr>
//             <th>${student[i].name}</th>
//             <th>${student[i].marks}</th>
//         </tr>
//     </tbody>`
// }


// 2
// const topStudent = document.querySelector('#top-score');
// let top = student[0];
// for(let i = 0; i < student.length; i++){
//     if(student[i].marks > top[0].marks){
//         top = student[i];
//     }
// }


let topStudent = student[0]; // Start by assuming the first student is the top

for (let i = 1; i < student.length; i++) {
  if (student[i].marks > topStudent.marks) {
    topStudent = student[i]; // Replace if current student has higher score
  }
}


document.getElementById("topScorer").textContent =
  "Top scorer is " + topStudent.name + " with score " + topStudent.marks;



