const calculate = document.getElementById('CalculateBtn');

bmi = 0;

calculate.addEventListener('click', function () {
  const weight = document.getElementById('weightInput').value;
  const height = document.getElementById('heightInput').value;

  const result = document.getElementById('resultField');

  bmi = parseFloat((weight/(height * height)).toFixed(1));

  if (bmi < 18.5) {
    result.innerText = bmi + " (BMI)" + " Underweight";
  }
  else if (bmi > 18.5 && bmi < 24.9) {
    result.innerText = bmi + " (BMI)" + " Normal weight";
  }
  else if (bmi > 25.0 && bmi < 29.9) {
    result.innerText = bmi + " (BMI)" + " Overweight";
  }
  else if (bmi > 30.0 && bmi < 34.9) {
    result.innerText = bmi + " (BMI)" + " Obese (Class I)";
  }
  else if (bmi > 35.0 && bmi < 39.9) {
    result.innerText = bmi + " (BMI)" + " Obese (Class II)";
  }
  else {
    result.innerText = bmi + " (BMI)" + " Obese (Class III) (Severe/Morbid)";
  }
});