function calculateBMI(){
    let male=document.getElementById('male')
    let female=document.getElementById('female')
    let weight = parseFloat(document.getElementById('weight').value)
    let height = parseFloat(document.getElementById('height').value)
    let age = parseFloat(document.getElementById('age').value)
    let result=document.getElementById('result')
    



    let gender="";
    if(male.checked)gender="male"
    else if(female.checked)gender="female"
    else{
        alert("Please select gender")
    }

    if(isNaN(weight)|| isNaN(height)||isNaN(age)){
        alert("Please select valid height,weight or age")
    }
    if(age<2){
        alert("please enter age above 2 yrs")
    }

  let heightInMeters = height / 100;
  let bmi = weight / (heightInMeters * heightInMeters);
  bmi = bmi.toFixed(1);

  // Category
  let category = "";
  if (bmi < 18.5) {
    category = "Underweight";
    color = "yellow";
    text = "You are below the healthy weight range. Consider a balanced diet and medical advice."
  } else if (bmi < 24.9) {
    category = "Healthy";
    color = "green"
    text ="You are within the normal range. Keep maintaining a balanced lifestyle!"
  } else if (bmi < 29.9) {
    category = "Overweight";
    color = "red"
    text = "You are above the healthy range. Regular exercise and mindful eating can help."
  } else {
    category = "Obese";
    color = "orange"
    text = "Your BMI is high. Professional guidance is recommended for a healthier lifestyle."
  }

  result.innerHTML=`Your BMI is: <br> ${bmi}<br> <span style="color:${color}; font-weight:bold"> ${category} <br> ${text} `
}

function resetForm() {
  document.getElementById("weight").value = "";
  document.getElementById("height").value = "";
  document.getElementById("age").value = "";
  document.getElementById("male").checked = false;
  document.getElementById("female").checked = false;
  document.getElementById("result").innerHTML = "";
}