const weightInput = document.getElementById('weight');
const heightInput = document.getElementById('height');
const calcBtn = document.getElementById('calc');
const resetBtn = document.getElementById('reset');
const output = document.getElementById('output');
const bmiValueEl = document.getElementById('bmiValue');
const bmiCategoryEl = document.getElementById('bmiCategory');
const adviceEl = document.getElementById('advice');

function calculateBMI() {
    const weight = parseFloat(weightInput.value);
    const heightCm = parseFloat(heightInput.value);

    if (!weight || !heightCm || weight <= 0 || heightCm <= 0) {
        alert('Informe peso e altura válidos.');
        return;
    }

    const heightM = heightCm / 100;
    const bmi = weight / (heightM * heightM);
    const bmiRounded = Math.round(bmi * 10) / 10;

    bmiValueEl.textContent = `IMC: ${bmiRounded}`;
    const category = getCategory(bmi);
    bmiCategoryEl.textContent = category.label;
    adviceEl.textContent = category.advice;
    output.hidden = false;
}

function getCategory(bmi) {
    if (bmi < 18.5) return { label: 'Abaixo do peso', advice: 'Considere consultar um profissional de saúde.' };
    if (bmi < 25) return { label: 'Peso normal', advice: 'Mantenha hábitos saudáveis.' };
    if (bmi < 30) return { label: 'Sobrepeso', advice: 'Atente-se à alimentação e atividade física.' };
    return { label: 'Obesidade', advice: 'Procure orientação médica ou nutricional.' };
}

calcBtn.addEventListener('click', calculateBMI);
resetBtn.addEventListener('click', () => {
    weightInput.value = '';
    heightInput.value = '';
    output.hidden = true;
});

heightInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') calculateBMI();
});