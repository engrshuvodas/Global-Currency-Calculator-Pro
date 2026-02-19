// Global Variables and Constants
const API_URL = "https://api.exchangerate-api.com/v4/latest/"; // Better support for BDT, PKR, SAR, AED than Frankfurter
const FALLBACK_API_URL = "https://api.frankfurter.app/latest"; // Fallback if needed (limited currencies)

// Minimum required currencies + extras
const currencies = [
    { code: "USD", name: "US Dollar", flag: "us" },
    { code: "INR", name: "Indian Rupee", flag: "in" },
    { code: "BDT", name: "Bangladeshi Taka", flag: "bd" },
    { code: "EUR", name: "Euro", flag: "eu" },
    { code: "GBP", name: "British Pound", flag: "gb" },
    { code: "AED", name: "UAE Dirham", flag: "ae" },
    { code: "SAR", name: "Saudi Riyal", flag: "sa" },
    { code: "CAD", name: "Canadian Dollar", flag: "ca" },
    { code: "AUD", name: "Australian Dollar", flag: "au" },
    { code: "SGD", name: "Singapore Dollar", flag: "sg" },
    { code: "PKR", name: "Pakistani Rupee", flag: "pk" },
    { code: "MYR", name: "Malaysian Ringgit", flag: "my" },
    { code: "JPY", name: "Japanese Yen", flag: "jp" },
    { code: "CNY", name: "Chinese Yuan", flag: "cn" }
];

// DOM Elements
const amountInput = document.getElementById("amount");
const fromCurrency = document.getElementById("from-currency");
const toCurrency = document.getElementById("to-currency");
const fromFlag = document.getElementById("from-flag");
const toFlag = document.getElementById("to-flag");
const swapBtn = document.getElementById("swap-btn");
const convertBtn = document.getElementById("convert-btn");
const resultContainer = document.getElementById("result-container");
const resultAmount = document.getElementById("result-amount");
const resultCurrency = document.getElementById("result-currency");
const rateInfo = document.getElementById("rate-info");
const exchangeRateDisplay = document.getElementById("exchange-rate-display");
const lastUpdated = document.getElementById("last-updated");
const modeToggle = document.getElementById("rate-mode-toggle");
const manualRateContainer = document.getElementById("manual-rate-container");
const manualRateInput = document.getElementById("manual-rate");
const manualFromLabel = document.getElementById("manual-from");
const manualToLabel = document.getElementById("manual-to");
const quickConversionsContainer = document.getElementById("quick-conversions");
const yearSpan = document.getElementById("year");

// State
let isManualMode = false;
let currentRate = 0;
let lastFetchTime = null;

// Initialize App
document.addEventListener("DOMContentLoaded", () => {
    yearSpan.textContent = new Date().getFullYear();
    populateCurrencies();
    loadPreferences();
    updateFlags(); // Set initial flags
    
    // Auto-fetch if not in manual mode
    if (!isManualMode) {
        getExchangeRate(); 
    } else {
        updateManualLabels();
    }

    // Auto-refresh every 5 minutes (300,000 ms)
    setInterval(() => {
        if (!isManualMode) getExchangeRate();
    }, 300000);
});

// Populate Dropdowns
function populateCurrencies() {
    currencies.forEach(currency => {
        const optionFrom = document.createElement("option");
        optionFrom.value = currency.code;
        optionFrom.textContent = `${currency.code} - ${currency.name}`;
        
        const optionTo = document.createElement("option");
        optionTo.value = currency.code;
        optionTo.textContent = `${currency.code} - ${currency.name}`;

        fromCurrency.appendChild(optionFrom);
        toCurrency.appendChild(optionTo);
    });

    // Set Defaults (USD to INR)
    fromCurrency.value = "USD";
    toCurrency.value = "INR";
}

// Update Flags
function updateFlags() {
    const fromCode = fromCurrency.value;
    const toCode = toCurrency.value;
    
    const fromCountry = currencies.find(c => c.code === fromCode).flag;
    const toCountry = currencies.find(c => c.code === toCode).flag;

    fromFlag.src = `https://flagcdn.com/w40/${fromCountry}.png`;
    toFlag.src = `https://flagcdn.com/w40/${toCountry}.png`;

    updateManualLabels();
}

// Update Manual Mode Labels
function updateManualLabels() {
    manualFromLabel.textContent = fromCurrency.value;
    manualToLabel.textContent = toCurrency.value;
}

// Save & Load Preferences (LocalStorage)
function savePreferences() {
    localStorage.setItem("fromCurrency", fromCurrency.value);
    localStorage.setItem("toCurrency", toCurrency.value);
}

function loadPreferences() {
    const savedFrom = localStorage.getItem("fromCurrency");
    const savedTo = localStorage.getItem("toCurrency");

    if (savedFrom && currencies.some(c => c.code === savedFrom)) {
        fromCurrency.value = savedFrom;
    }
    if (savedTo && currencies.some(c => c.code === savedTo)) {
        toCurrency.value = savedTo;
    }
}

// Fetch Exchange Rate (Live)
async function getExchangeRate() {
    if (isManualMode) return;

    const fromVal = fromCurrency.value;
    const toVal = toCurrency.value;
    const amountVal = amountInput.value || 1;

    lastUpdated.textContent = "Updating rates...";
    exchangeRateDisplay.textContent = "...";

    try {
        // Using ExchangeRate-API (Supports BDT, PKR, etc.)
        const response = await fetch(`${API_URL}${fromVal}`);
        const data = await response.json();

        if (data && data.rates && data.rates[toVal]) {
            currentRate = data.rates[toVal];
            const timestamp = new Date().toLocaleTimeString();
            
            lastUpdated.textContent = `Last updated: ${timestamp}`;
            exchangeRateDisplay.textContent = currentRate.toFixed(4);
            
            updateQuickConversions(currentRate, fromVal, toVal);
            
            // Auto convert only if user has already pressed convert once or just loaded
            calculateTotal();
        } else {
            throw new Error("Currency not found");
        }
    } catch (error) {
        console.error("Error fetching rates:", error);
        lastUpdated.textContent = "Error fetching rates. Check connection.";
        // Fallback or Alert?
    }
}

// Calculate Total
function calculateTotal() {
    let amount = parseFloat(amountInput.value);
    
    if (isNaN(amount) || amount < 0) {
        amountInput.value = ""; 
        amount = 1;
    } // Simple validation but allow empty to just show empty result

    if (amountInput.value === "") {
        resultContainer.classList.add("hidden");
        return;
    }

    let finalRate = isManualMode ? parseFloat(manualRateInput.value) : currentRate;

    if (isNaN(finalRate) || finalRate <= 0) {
        if (isManualMode) {
             alert("Please enter a valid custom exchange rate.");
             return;
        }
        // If live mode and rate is 0, it means fetch failed or cleaning up
        return;
    }

    const total = (amount * finalRate).toFixed(2);
    
    resultAmount.textContent = numberWithCommas(total);
    resultCurrency.textContent = toCurrency.value;
    resultContainer.classList.remove("hidden");
}

function numberWithCommas(x) {
    return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

// Update Quick Conversions
function updateQuickConversions(rate, from, to) {
    quickConversionsContainer.innerHTML = "";
    
    // 1 FROM = ? TO
    // 100 FROM = ? TO
    // 1 TO = ? FROM (Reverse)
    
    const reverseRate = (1 / rate).toFixed(4);

    const items = [
        `1 ${from} = ${rate.toFixed(2)} ${to}`,
        `100 ${from} = ${(rate * 100).toFixed(2)} ${to}`,
        `500 ${from} = ${(rate * 500).toFixed(2)} ${to}`,
        `1 ${to} = ${reverseRate} ${from}`,
        `100 ${to} = ${(reverseRate * 100).toFixed(2)} ${from}`
    ];

    items.forEach(text => {
        const div = document.createElement("div");
        div.className = "quick-item";
        div.textContent = text;
        quickConversionsContainer.appendChild(div);
    });
}

// Event Listeners

// Prevent negative inputs
amountInput.addEventListener("input", () => {
    if (amountInput.value < 0) amountInput.value = 0;
});

// Dropdown Changes
fromCurrency.addEventListener("change", () => {
    updateFlags();
    savePreferences();
    if (!isManualMode) getExchangeRate();
    else updateManualLabels();
});

toCurrency.addEventListener("change", () => {
    updateFlags();
    savePreferences();
    if (!isManualMode) getExchangeRate();
    else updateManualLabels();
});

// Swap Button
swapBtn.addEventListener("click", () => {
    const temp = fromCurrency.value;
    fromCurrency.value = toCurrency.value;
    toCurrency.value = temp;
    
    updateFlags();
    savePreferences();
    
    // Animation for swap
    swapBtn.style.transform = "rotate(180deg)";
    setTimeout(() => swapBtn.style.transform = "rotate(0deg)", 300);

    if (!isManualMode) getExchangeRate();
    else updateManualLabels();
});

// Toggle Switch
modeToggle.addEventListener("change", (e) => {
    isManualMode = e.target.checked;
    
    const modeLabel = document.getElementById("mode-label");
    const customLabel = document.getElementById("custom-mode-label");

    if (isManualMode) {
        manualRateContainer.classList.remove("hidden");
        rateInfo.classList.add("hidden"); // Hide live rate info
        modeLabel.classList.add("inactive-mode");
        customLabel.classList.remove("inactive-mode");
        updateManualLabels();
    } else {
        manualRateContainer.classList.add("hidden");
        rateInfo.classList.remove("hidden");
        modeLabel.classList.remove("inactive-mode");
        customLabel.classList.add("inactive-mode");
        getExchangeRate(); // Refresh live rate
    }
});

// Convert Button
document.getElementById("converter-form").addEventListener("submit", (e) => {
    e.preventDefault();
    calculateTotal();
});
