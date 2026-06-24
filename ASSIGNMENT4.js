var jsonString = '[{"name":"Amaka","math":70,"english":55,"science":80},{"name":"Chidi","math":40,"english":45,"science":38},{"name":"Ngozi","math":90,"english":85,"science":92},{"name":"Emeka","math":50,"english":48,"science":55},{"name":"Tunde","math":30,"english":35,"science":28},{"name":"Fatima","math":65,"english":72,"science":68}]';

var students = JSON.parse(jsonString);

var tableBody = document.getElementById("results-body");

for (var i = 0; i < students.length; i++) {
  var student = students[i];

  var average = (student.math + student.english + student.science) / 3;
  var roundedAverage = Math.round(average);

  var status = "";
  if (roundedAverage >= 50) {
    status = '<span class="pass">Pass</span>';
  } else {
    status = '<span class="fail">Fail</span>';
  }

  var row = document.createElement("tr");

  row.innerHTML =
    "<td>" + student.name + "</td>" +
    "<td>" + student.math + "</td>" +
    "<td>" + student.english + "</td>" +
    "<td>" + student.science + "</td>" +
    "<td>" + roundedAverage + "</td>" +
    "<td>" + status + "</td>";

  tableBody.appendChild(row);
}