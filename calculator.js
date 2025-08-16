// Static HTML Calorie Calculator JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize the calculator
    initializeCalculator();
    
    // Set up event listeners
    setupEventListeners();
    
    // Initialize energy converter
    initializeEnergyConverter();
});

function initializeCalculator() {
    // Set default values and sync across tabs
    syncFormValues();
    syncBmiFormValues();
    
    // Show/hide body fat input based on BMR formula selection
    toggleBodyFatInput();
}

function setupEventListeners() {
    // Calorie calculator form submission
    const calorieForm = document.getElementById('calorieForm');
    if (calorieForm) {
        calorieForm.addEventListener('submit', handleCalorieCalculation);
    }
    
    // BMI calculator form submission
    const bmiForm = document.getElementById('bmiForm');
    if (bmiForm) {
        bmiForm.addEventListener('submit', handleBMICalculation);
    }
    
    // Energy converter form submission
    const energyForm = document.getElementById('energyForm');
    if (energyForm) {
        energyForm.addEventListener('submit', handleEnergyConversion);
        
        // Real-time energy conversion updates
        const energyValue = document.getElementById('energy_value');
        const energyUnit = document.getElementById('energy_unit');
        
        energyValue.addEventListener('input', handleEnergyConversion);
        energyUnit.addEventListener('change', handleEnergyConversion);
    }
    
    // BMR formula selection
    const formulaSelects = document.querySelectorAll('select[name="formula"]');
    formulaSelects.forEach(select => {
        select.addEventListener('change', toggleBodyFatInput);
    });
    
    // Tab synchronization
    const unitTabs = document.querySelectorAll('#unitTabs button, #bmiUnitTabs button');
    unitTabs.forEach(tab => {
        tab.addEventListener('shown.bs.tab', function() {
            syncFormValues();
            syncBmiFormValues();
        });
    });
    
    // Form input synchronization between tabs
    setupFormSync();
}

function setupFormSync() {
    // Sync age between calorie calculator tabs
    const ageInputs = document.querySelectorAll('input[name="age"]');
    ageInputs.forEach(input => {
        input.addEventListener('input', function() {
            ageInputs.forEach(other => {
                if (other !== input) {
                    other.value = input.value;
                }
            });
        });
    });
    
    // Sync gender between calorie calculator tabs
    const genderInputs = document.querySelectorAll('input[name="gender"]');
    genderInputs.forEach(input => {
        input.addEventListener('change', function() {
            genderInputs.forEach(other => {
                if (other !== input && other.value === input.value) {
                    other.checked = input.checked;
                }
            });
        });
    });
    
    // Sync BMI age between tabs
    const bmiAgeInputs = document.querySelectorAll('input[name="bmi_age"]');
    bmiAgeInputs.forEach(input => {
        input.addEventListener('input', function() {
            bmiAgeInputs.forEach(other => {
                if (other !== input) {
                    other.value = input.value;
                }
            });
        });
    });
    
    // Sync BMI gender between tabs
    const bmiGenderInputs = document.querySelectorAll('input[name="bmi_gender"]');
    bmiGenderInputs.forEach(input => {
        input.addEventListener('change', function() {
            bmiGenderInputs.forEach(other => {
                if (other !== input && other.value === input.value) {
                    other.checked = input.checked;
                }
            });
        });
    });
}

function toggleBodyFatInput() {
    const formulaSelects = document.querySelectorAll('select[name="formula"]');
    const bodyFatGroups = document.querySelectorAll('#bodyFatGroup, #bodyFatGroupMetric');
    
    formulaSelects.forEach(select => {
        if (select.value === 'katch') {
            bodyFatGroups.forEach(group => group.style.display = 'block');
        } else {
            bodyFatGroups.forEach(group => group.style.display = 'none');
        }
    });
}

function syncFormValues() {
    // Sync form values between US and Metric tabs for calorie calculator
    const activeTab = document.querySelector('#unitTabs .nav-link.active');
    if (!activeTab) return;
    
    const isUSActive = activeTab.id === 'us-units-tab';
    
    // Get values from active tab
    if (isUSActive) {
        const age = document.querySelector('#us-units input[name="age"]').value;
        const gender = document.querySelector('#us-units input[name="gender"]:checked')?.value;
        const feet = document.querySelector('#us-units input[name="feet"]').value;
        const inches = document.querySelector('#us-units input[name="inches"]').value;
        const weightLbs = document.querySelector('#us-units input[name="weight_lbs"]').value;
        const activity = document.querySelector('#us-units select[name="activity"]').value;
        const formula = document.querySelector('#us-units select[name="formula"]').value;
        const bodyFat = document.querySelector('#us-units input[name="body_fat"]').value;
        
        // Convert and set metric values
        const heightCm = Math.round((parseInt(feet) * 12 + parseInt(inches)) * 2.54);
        const weightKg = Math.round(parseFloat(weightLbs) * 0.453592 * 10) / 10;
        
        document.querySelector('#metric-units input[name="age"]').value = age;
        if (gender) {
            document.querySelector(`#metric-units input[name="gender"][value="${gender}"]`).checked = true;
        }
        document.querySelector('#metric-units input[name="height_cm"]').value = heightCm;
        document.querySelector('#metric-units input[name="weight_kg"]').value = weightKg;
        document.querySelector('#metric-units select[name="activity"]').value = activity;
        document.querySelector('#metric-units select[name="formula"]').value = formula;
        document.querySelector('#metric-units input[name="body_fat"]').value = bodyFat;
    } else {
        const age = document.querySelector('#metric-units input[name="age"]').value;
        const gender = document.querySelector('#metric-units input[name="gender"]:checked')?.value;
        const heightCm = document.querySelector('#metric-units input[name="height_cm"]').value;
        const weightKg = document.querySelector('#metric-units input[name="weight_kg"]').value;
        const activity = document.querySelector('#metric-units select[name="activity"]').value;
        const formula = document.querySelector('#metric-units select[name="formula"]').value;
        const bodyFat = document.querySelector('#metric-units input[name="body_fat"]').value;
        
        // Convert and set US values
        const totalInches = Math.round(parseFloat(heightCm) / 2.54);
        const feet = Math.floor(totalInches / 12);
        const inches = totalInches % 12;
        const weightLbs = Math.round(parseFloat(weightKg) * 2.20462 * 10) / 10;
        
        document.querySelector('#us-units input[name="age"]').value = age;
        if (gender) {
            document.querySelector(`#us-units input[name="gender"][value="${gender}"]`).checked = true;
        }
        document.querySelector('#us-units input[name="feet"]').value = feet;
        document.querySelector('#us-units input[name="inches"]').value = inches;
        document.querySelector('#us-units input[name="weight_lbs"]').value = weightLbs;
        document.querySelector('#us-units select[name="activity"]').value = activity;
        document.querySelector('#us-units select[name="formula"]').value = formula;
        document.querySelector('#us-units input[name="body_fat"]').value = bodyFat;
    }
    
    console.log('Form values synced');
}

function syncBmiFormValues() {
    // Sync form values between US and Metric tabs for BMI calculator
    const activeTab = document.querySelector('#bmiUnitTabs .nav-link.active');
    if (!activeTab) return;
    
    const isUSActive = activeTab.id === 'bmi-us-units-tab';
    
    if (isUSActive) {
        const age = document.querySelector('#bmi-us-units input[name="bmi_age"]').value;
        const gender = document.querySelector('#bmi-us-units input[name="bmi_gender"]:checked')?.value;
        const feet = document.querySelector('#bmi-us-units input[name="bmi_feet"]').value;
        const inches = document.querySelector('#bmi-us-units input[name="bmi_inches"]').value;
        const weightLbs = document.querySelector('#bmi-us-units input[name="bmi_weight_lbs"]').value;
        
        // Convert and set metric values
        const heightCm = Math.round((parseInt(feet) * 12 + parseInt(inches)) * 2.54);
        const weightKg = Math.round(parseFloat(weightLbs) * 0.453592 * 10) / 10;
        
        document.querySelector('#bmi-metric-units input[name="bmi_age"]').value = age;
        if (gender) {
            document.querySelector(`#bmi-metric-units input[name="bmi_gender"][value="${gender}"]`).checked = true;
        }
        document.querySelector('#bmi-metric-units input[name="bmi_height_cm"]').value = heightCm;
        document.querySelector('#bmi-metric-units input[name="bmi_weight_kg"]').value = weightKg;
    } else {
        const age = document.querySelector('#bmi-metric-units input[name="bmi_age"]').value;
        const gender = document.querySelector('#bmi-metric-units input[name="bmi_gender"]:checked')?.value;
        const heightCm = document.querySelector('#bmi-metric-units input[name="bmi_height_cm"]').value;
        const weightKg = document.querySelector('#bmi-metric-units input[name="bmi_weight_kg"]').value;
        
        // Convert and set US values
        const totalInches = Math.round(parseFloat(heightCm) / 2.54);
        const feet = Math.floor(totalInches / 12);
        const inches = totalInches % 12;
        const weightLbs = Math.round(parseFloat(weightKg) * 2.20462 * 10) / 10;
        
        document.querySelector('#bmi-us-units input[name="bmi_age"]').value = age;
        if (gender) {
            document.querySelector(`#bmi-us-units input[name="bmi_gender"][value="${gender}"]`).checked = true;
        }
        document.querySelector('#bmi-us-units input[name="bmi_feet"]').value = feet;
        document.querySelector('#bmi-us-units input[name="bmi_inches"]').value = inches;
        document.querySelector('#bmi-us-units input[name="bmi_weight_lbs"]').value = weightLbs;
    }
}

function getCalorieFormData() {
    const activeTab = document.querySelector('#unitTabs .nav-link.active');
    const isUS = activeTab.id === 'us-units-tab';
    
    const prefix = isUS ? '#us-units' : '#metric-units';
    
    const age = parseInt(document.querySelector(`${prefix} input[name="age"]`).value);
    const gender = document.querySelector(`${prefix} input[name="gender"]:checked`).value;
    const activity = document.querySelector(`${prefix} select[name="activity"]`).value;
    const formula = document.querySelector(`${prefix} select[name="formula"]`).value;
    
    let heightCm, weightKg;
    
    if (isUS) {
        const feet = parseInt(document.querySelector(`${prefix} input[name="feet"]`).value);
        const inches = parseInt(document.querySelector(`${prefix} input[name="inches"]`).value);
        const weightLbs = parseFloat(document.querySelector(`${prefix} input[name="weight_lbs"]`).value);
        
        heightCm = (feet * 12 + inches) * 2.54;
        weightKg = weightLbs * 0.453592;
    } else {
        heightCm = parseFloat(document.querySelector(`${prefix} input[name="height_cm"]`).value);
        weightKg = parseFloat(document.querySelector(`${prefix} input[name="weight_kg"]`).value);
    }
    
    let bodyFat = null;
    if (formula === 'katch') {
        bodyFat = parseFloat(document.querySelector(`${prefix} input[name="body_fat"]`).value);
    }
    
    return { age, gender, heightCm, weightKg, activity, formula, bodyFat };
}

function getBmiFormData() {
    const activeTab = document.querySelector('#bmiUnitTabs .nav-link.active');
    const isUS = activeTab.id === 'bmi-us-units-tab';
    
    const prefix = isUS ? '#bmi-us-units' : '#bmi-metric-units';
    
    const age = parseInt(document.querySelector(`${prefix} input[name="bmi_age"]`).value);
    const gender = document.querySelector(`${prefix} input[name="bmi_gender"]:checked`).value;
    
    let heightCm, weightKg;
    
    if (isUS) {
        const feet = parseInt(document.querySelector(`${prefix} input[name="bmi_feet"]`).value);
        const inches = parseInt(document.querySelector(`${prefix} input[name="bmi_inches"]`).value);
        const weightLbs = parseFloat(document.querySelector(`${prefix} input[name="bmi_weight_lbs"]`).value);
        
        heightCm = (feet * 12 + inches) * 2.54;
        weightKg = weightLbs * 0.453592;
    } else {
        heightCm = parseFloat(document.querySelector(`${prefix} input[name="bmi_height_cm"]`).value);
        weightKg = parseFloat(document.querySelector(`${prefix} input[name="bmi_weight_kg"]`).value);
    }
    
    return { age, gender, heightCm, weightKg };
}

function calculateBMR(weight, height, age, gender, formula, bodyFat = null) {
    // Weight in kg, height in cm, age in years
    
    switch (formula) {
        case 'mifflin':
            if (gender === 'male') {
                return 10 * weight + 6.25 * height - 5 * age + 5;
            } else {
                return 10 * weight + 6.25 * height - 5 * age - 161;
            }
        
        case 'harris':
            if (gender === 'male') {
                return 13.397 * weight + 4.799 * height - 5.677 * age + 88.362;
            } else {
                return 9.247 * weight + 3.098 * height - 4.330 * age + 447.593;
            }
        
        case 'katch':
            if (bodyFat === null) {
                throw new Error('Body fat percentage is required for Katch-McArdle formula');
            }
            const leanBodyMass = weight * (1 - bodyFat / 100);
            return 370 + 21.6 * leanBodyMass;
        
        default:
            throw new Error('Invalid BMR formula');
    }
}

function getActivityMultiplier(activity) {
    const multipliers = {
        'sedentary': 1.2,
        'light': 1.375,
        'moderate': 1.55,
        'active': 1.725,
        'very_active': 1.9,
        'extra_active': 2.05
    };
    
    return multipliers[activity] || 1.2;
}

function calculateCalories(formData) {
    const { age, gender, heightCm, weightKg, activity, formula, bodyFat } = formData;
    
    // Validate inputs
    if (!age || !gender || !heightCm || !weightKg || !activity || !formula) {
        throw new Error('All fields are required');
    }
    
    if (age < 15 || age > 80) {
        throw new Error('Age must be between 15 and 80');
    }
    
    if (formula === 'katch' && (!bodyFat || bodyFat < 5 || bodyFat > 50)) {
        throw new Error('Body fat percentage must be between 5% and 50% for Katch-McArdle formula');
    }
    
    // Calculate BMR
    const bmr = calculateBMR(weightKg, heightCm, age, gender, formula, bodyFat);
    
    // Calculate TDEE
    const activityMultiplier = getActivityMultiplier(activity);
    const tdee = bmr * activityMultiplier;
    
    // Calculate weight management goals
    const results = {
        bmr: Math.round(bmr),
        tdee: Math.round(tdee),
        maintain: Math.round(tdee),
        extremeLoss: Math.round(tdee - 1000),
        moderateLoss: Math.round(tdee - 500),
        mildLoss: Math.round(tdee - 250),
        mildGain: Math.round(tdee + 250),
        moderateGain: Math.round(tdee + 500)
    };
    
    // Ensure extreme loss doesn't go below safe minimum
    const minCalories = gender === 'male' ? 1500 : 1200;
    if (results.extremeLoss < minCalories) {
        results.extremeLoss = minCalories;
    }
    
    return results;
}

function calculateBMI(formData) {
    const { age, gender, heightCm, weightKg } = formData;
    
    // Validate inputs
    if (!age || !gender || !heightCm || !weightKg) {
        throw new Error('All fields are required');
    }
    
    if (age < 2 || age > 120) {
        throw new Error('Age must be between 2 and 120');
    }
    
    // Calculate BMI
    const heightM = heightCm / 100;
    const bmi = weightKg / (heightM * heightM);
    
    // Calculate BMI Prime
    const bmiPrime = bmi / 25;
    
    // Calculate Ponderal Index
    const ponderalIndex = weightKg / Math.pow(heightM, 3);
    
    // Determine BMI category
    let category, categoryClass;
    if (bmi < 18.5) {
        category = 'Underweight';
        categoryClass = 'bg-info';
    } else if (bmi < 25) {
        category = 'Normal weight';
        categoryClass = 'bg-success';
    } else if (bmi < 30) {
        category = 'Overweight';
        categoryClass = 'bg-warning';
    } else if (bmi < 35) {
        category = 'Obesity class I';
        categoryClass = 'bg-danger';
    } else if (bmi < 40) {
        category = 'Obesity class II';
        categoryClass = 'bg-danger';
    } else {
        category = 'Obesity class III';
        categoryClass = 'bg-danger';
    }
    
    // Calculate healthy weight range (BMI 18.5-25)
    const minHealthyWeight = 18.5 * heightM * heightM;
    const maxHealthyWeight = 25 * heightM * heightM;
    
    // Check current unit system for weight display
    const activeTab = document.querySelector('#bmiUnitTabs .nav-link.active');
    const isUS = activeTab.id === 'bmi-us-units-tab';
    
    let healthyWeightRange;
    if (isUS) {
        const minLbs = Math.round(minHealthyWeight * 2.20462);
        const maxLbs = Math.round(maxHealthyWeight * 2.20462);
        healthyWeightRange = `${minLbs} - ${maxLbs} lbs`;
    } else {
        const minKg = Math.round(minHealthyWeight * 10) / 10;
        const maxKg = Math.round(maxHealthyWeight * 10) / 10;
        healthyWeightRange = `${minKg} - ${maxKg} kg`;
    }
    
    return {
        bmi: Math.round(bmi * 10) / 10,
        bmiPrime: Math.round(bmiPrime * 100) / 100,
        ponderalIndex: Math.round(ponderalIndex * 10) / 10,
        category,
        categoryClass,
        healthyWeightRange
    };
}

function convertEnergy(value, unit) {
    // Convert to base unit (calories)
    let calories;
    
    switch (unit) {
        case 'calories':
            calories = value;
            break;
        case 'kilocalories':
            calories = value * 1000;
            break;
        case 'joules':
            calories = value / 4.184;
            break;
        case 'kilojoules':
            calories = value / 4.184 * 1000;
            break;
        case 'watt_hours':
            calories = value * 860.42;
            break;
        case 'kilowatt_hours':
            calories = value * 860420;
            break;
        case 'btu':
            calories = value * 252.164;
            break;
        default:
            calories = value;
    }
    
    // Convert to all units
    return {
        calories: Math.round(calories * 100) / 100,
        kilocalories: Math.round(calories / 1000 * 100) / 100,
        joules: Math.round(calories * 4.184 * 100) / 100,
        kilojoules: Math.round(calories * 4.184 / 1000 * 100) / 100,
        watt_hours: Math.round(calories / 860.42 * 100) / 100,
        kilowatt_hours: Math.round(calories / 860420 * 1000000) / 1000000,
        btu: Math.round(calories / 252.164 * 100) / 100
    };
}

function handleCalorieCalculation(e) {
    e.preventDefault();
    
    try {
        syncFormValues();
        const formData = getCalorieFormData();
        const results = calculateCalories(formData);
        displayCalorieResults(results);
    } catch (error) {
        console.error('Error:', error);
        alert('Error: ' + error.message);
    }
}

function handleBMICalculation(e) {
    e.preventDefault();
    
    try {
        syncBmiFormValues();
        const formData = getBmiFormData();
        const results = calculateBMI(formData);
        displayBmiResults(results);
    } catch (error) {
        console.error('Error:', error);
        alert('Error: ' + error.message);
    }
}

function handleEnergyConversion(e) {
    if (e && e.preventDefault) e.preventDefault();
    
    const value = parseFloat(document.getElementById('energy_value').value) || 0;
    const unit = document.getElementById('energy_unit').value;
    
    if (value > 0) {
        const results = convertEnergy(value, unit);
        displayEnergyResults(results);
    }
}

function initializeEnergyConverter() {
    // Initialize with default values
    handleEnergyConversion();
}

function displayCalorieResults(data) {
    document.getElementById('bmrValue').textContent = data.bmr;
    document.getElementById('tdeeValue').textContent = data.tdee;
    document.getElementById('extremeLoss').textContent = data.extremeLoss;
    document.getElementById('moderateLoss').textContent = data.moderateLoss;
    document.getElementById('mildLoss').textContent = data.mildLoss;
    document.getElementById('maintain').textContent = data.maintain;
    document.getElementById('mildGain').textContent = data.mildGain;
    document.getElementById('moderateGain').textContent = data.moderateGain;
    
    document.getElementById('calorieResults').style.display = 'block';
}

function displayBmiResults(data) {
    document.getElementById('bmiValue').textContent = data.bmi;
    document.getElementById('bmiPrime').textContent = data.bmiPrime;
    document.getElementById('ponderalIndex').textContent = data.ponderalIndex;
    document.getElementById('healthyWeightRange').textContent = data.healthyWeightRange;
    
    const categoryBadge = document.getElementById('bmiCategory');
    categoryBadge.textContent = data.category;
    categoryBadge.className = `badge ${data.categoryClass}`;
    
    // Highlight the appropriate BMI category in the table
    document.querySelectorAll('[id^="bmiCat"]').forEach(row => {
        row.classList.remove('table-warning');
    });
    
    if (data.bmi < 18.5) {
        document.getElementById('bmiCat1').classList.add('table-warning');
    } else if (data.bmi < 25) {
        document.getElementById('bmiCat2').classList.add('table-warning');
    } else if (data.bmi < 30) {
        document.getElementById('bmiCat3').classList.add('table-warning');
    } else if (data.bmi < 35) {
        document.getElementById('bmiCat4').classList.add('table-warning');
    } else if (data.bmi < 40) {
        document.getElementById('bmiCat5').classList.add('table-warning');
    } else {
        document.getElementById('bmiCat6').classList.add('table-warning');
    }
    
    document.getElementById('bmiResults').style.display = 'block';
}

function displayEnergyResults(data) {
    document.getElementById('result_calories').textContent = data.calories.toLocaleString();
    document.getElementById('result_kilocalories').textContent = data.kilocalories.toLocaleString();
    document.getElementById('result_joules').textContent = data.joules.toLocaleString();
    document.getElementById('result_kilojoules').textContent = data.kilojoules.toLocaleString();
    document.getElementById('result_watt_hours').textContent = data.watt_hours.toLocaleString();
    document.getElementById('result_kilowatt_hours').textContent = data.kilowatt_hours.toLocaleString();
    document.getElementById('result_btu').textContent = data.btu.toLocaleString();
    
    document.getElementById('energyResults').style.display = 'block';
}