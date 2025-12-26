function calculate() {
  var name = document.getElementById("name").value;
  var m1 = Number(document.getElementById("m1").value);
  var m2 = Number(document.getElementById("m2").value);
  var m3 = Number(document.getElementById("m3").value);

  var total = m1 + m2 + m3;
  var avg = total / 3;
  var result;

  if (m1 >= 40 && m2 >= 40 && m3 >= 40) {
    result = "PASS";
  } else {
    result = "FAIL";
  }

  document.getElementById("result").innerHTML =
    "Name: " + name + "<br>" +
    "Total: " + total + "<br>" +
    "Average: " + avg.toFixed(2) + "<br>" +
    "Result: " + result;
}