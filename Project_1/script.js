const decideBtn = document.getElementById('decideBtn');
const displayBudget = document.getElementById('displayBudget');
const displayPrice = document.getElementById('displayPrice');
const displaySavings = document.getElementById('displaySavings');
const resultMsg = document.getElementById('resultMessage');

let currentBudget = null;
let currentPrice = null;
let currentSavings = null;

function formatCurrency(value) {
    if (value === null || value === undefined || isNaN(value)) return '—';
    return `${Number(value).toFixed(2)}`;
}

function refreshDisplay() {
    displayBudget.textContent = formatCurrency(currentBudget);
    displayPrice.textContent = formatCurrency(currentPrice);
    if (currentSavings !== null && !isNaN(currentSavings) && currentSavings !== '') {
    displaySavings.innerHTML = `${Number(currentSavings).toFixed(2)} <small>extra</small>`;
    } else {
    displaySavings.innerHTML = '— <small>(extra)</small>';
    }
}


function askAndDecide() {

    let budgetInput = prompt(' What is your total budget? (enter amount)');

    if (budgetInput === null) {
    alert(' cancelled – no decision made.');
    return; 
    }
    budgetInput = budgetInput.trim();
    if (budgetInput === '') {
    alert(' budget cannot be empty. using last known or 0.');
    budgetInput = '0';
    }
    
    const budgetNum = parseFloat(budgetInput);
    if (isNaN(budgetNum)) {
    alert(' invalid number. set budget to 0.');
    currentBudget = 0;
    } else {
    currentBudget = budgetNum;
    }

    // 2. ASK FOR ITEM PRICE
    let priceInput = prompt(' What is the item price? (enter number)');
    if (priceInput === null) {
    alert('cancelled – price not set.');
    return;
    }
    priceInput = priceInput.trim();
    if (priceInput === '') {
    alert(' price empty. set to 0.');
    priceInput = '0';
    }
    const priceNum = parseFloat(priceInput);
    if (isNaN(priceNum)) {
    alert('invalid price. set to 0.');
    currentPrice = 0;
    } else {
    currentPrice = priceNum;
    }

    let savingsInput = prompt(' Additional savings (optional – enter amount or leave empty)');
    if (savingsInput === null) {
    currentSavings = 0;
    } else {
    savingsInput = savingsInput.trim();
    if (savingsInput === '') {
        currentSavings = 0;   
    } else {
        const savingsNum = parseFloat(savingsInput);
        if (isNaN(savingsNum)) {
        alert(' savings not a number, set to 0.');
        currentSavings = 0;
        } else {
        currentSavings = savingsNum;
        }
    }
    }

    refreshDisplay();

    const totalAvailable = currentBudget + currentSavings;
    const remainingAfterPurchase = totalAvailable - currentPrice;

    let decisionText = '';

    if (remainingAfterPurchase >= 0) {

    if (remainingAfterPurchase === 0) {
        decisionText = ` you can afford it, but you'll have exactly 0 left.`;

    } else {
        decisionText = ` YES! after buying, you'll have ${remainingAfterPurchase.toFixed(2)} left.`;
    
    }
    } else {
    // cannot afford: remaining negative = shortfall
    const shortfall = Math.abs(remainingAfterPurchase).toFixed(2);
    decisionText = `not enough funds. you need ${shortfall} more.`;
    }

    if (currentSavings > 0) {
    decisionText += ` (including $${currentSavings.toFixed(2)} savings)`;
    } else if (currentSavings === 0 && savingsInput !== null && savingsInput !== '') {
    }


    resultMsg.innerHTML = ` ${decisionText}`;

    console.log(` Budget: ${currentBudget}, price: ${currentPrice}, savings: ${currentSavings} → total available: ${totalAvailable}`);
}

decideBtn.addEventListener('click', askAndDecide);


refreshDisplay();


currentBudget = 0;
currentPrice = 0;
currentSavings = 0;
refreshDisplay();  
resultMsg.innerHTML = ` click button to test with YOUR numbers`;
