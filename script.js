function login(){

let user=document.getElementById("username").value;
let pass=document.getElementById("password").value;

if(user==="admin" && pass==="1234"){

document.getElementById("loginPage").style.display="none";
document.getElementById("mainSystem").style.display="block";
document.getElementById("historySection").style.display="block";

}
else{

document.getElementById("loginMsg").innerText="Invalid Username or Password";

}

}

let historyData=[];

function calculateResult(){

let name=document.getElementById("name").value;

let telugu=Number(document.getElementById("telugu").value);
let hindi=Number(document.getElementById("hindi").value);
let english=Number(document.getElementById("english").value);
let maths=Number(document.getElementById("maths").value);
let science=Number(document.getElementById("science").value);
let social=Number(document.getElementById("social").value);

let total=telugu+hindi+english+maths+science+social;

let percentage=total/6;

let grade="";
let status="";

if(percentage>=90) grade="A+";
else if(percentage>=80) grade="A";
else if(percentage>=70) grade="B";
else if(percentage>=60) grade="C";
else if(percentage>=50) grade="D";
else grade="F";

if(telugu>=35 && hindi>=35 && english>=35 && maths>=35 && science>=35 && social>=35)
status="PASS";
else
status="FAIL";

let resultBox=document.getElementById("result");

resultBox.innerHTML=`
<strong>Student Name:</strong> ${name}<br>
<strong>Total Marks:</strong> ${total}/600<br>
<strong>Percentage:</strong> ${percentage.toFixed(2)}%<br>
<strong>Grade:</strong> ${grade}<br>
<strong>Status:</strong>
<span class="${status==='PASS'?'pass':'fail'}">${status}</span>
`;

let student={
name:name,
total:total,
percentage:percentage.toFixed(2),
grade:grade,
status:status
};

historyData.push(student);

updateHistory();

}

function updateHistory(){

let table=document.getElementById("historyTable");

table.innerHTML=`
<tr>
<th>Name</th>
<th>Total</th>
<th>Percentage</th>
<th>Grade</th>
<th>Status</th>
</tr>
`;

historyData.forEach(function(s){

let row=`
<tr>
<td>${s.name}</td>
<td>${s.total}</td>
<td>${s.percentage}%</td>
<td>${s.grade}</td>
<td>${s.status}</td>
</tr>
`;

table.innerHTML+=row;

});

}