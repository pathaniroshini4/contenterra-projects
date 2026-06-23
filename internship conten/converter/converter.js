// Configuration of all supported units and categories in Windows Calculator format
const unitsConfig = {
  currency: {
    title: "Currency",
    defaultFrom: "USD",
    defaultTo: "INR",
    isCurrency: true,
    units: {
      USD: { name: "United States - Dollar", symbol: "$" },
      EUR: { name: "Europe - Euro", symbol: "€" },
      GBP: { name: "United Kingdom - Pound", symbol: "£" },
      INR: { name: "India - Rupee", symbol: "₹" },
      JPY: { name: "Japan - Yen", symbol: "¥" },
      AUD: { name: "Australia - Dollar", symbol: "A$" },
      CAD: { name: "Canada - Dollar", symbol: "C$" }
    }
  },
  distances: {
    title: "Length",
    defaultFrom: "m",
    defaultTo: "km",
    units: {
      m: { name: "Meters", symbol: "m", ratio: 1 },
      km: { name: "Kilometers", symbol: "km", ratio: 1000 },
      mi: { name: "Miles", symbol: "mi", ratio: 1609.344 },
      yd: { name: "Yards", symbol: "yd", ratio: 0.9144 },
      ft: { name: "Feet", symbol: "ft", ratio: 0.3048 },
      in: { name: "Inches", symbol: "in", ratio: 0.0254 },
      cm: { name: "Centimeters", symbol: "cm", ratio: 0.01 },
      mm: { name: "Millimeters", symbol: "mm", ratio: 0.001 }
    }
  },
  weight: {
    title: "Weight and Mass",
    defaultFrom: "kg",
    defaultTo: "lb",
    units: {
      kg: { name: "Kilograms", symbol: "kg", ratio: 1 },
      g: { name: "Grams", symbol: "g", ratio: 0.001 },
      mg: { name: "Milligrams", symbol: "mg", ratio: 0.000001 },
      lb: { name: "Pounds", symbol: "lb", ratio: 0.45359237 },
      oz: { name: "Ounces", symbol: "oz", ratio: 0.028349523 },
      st: { name: "Stones", symbol: "st", ratio: 6.35029318 }
    }
  },
  temperature: {
    title: "Temperature",
    defaultFrom: "C",
    defaultTo: "F",
    customConversion: true,
    units: {
      C: { name: "Celsius", symbol: "°C" },
      F: { name: "Fahrenheit", symbol: "°F" },
      K: { name: "Kelvin", symbol: "K" }
    },
    convert: (val, from, to) => {
      if (from === to) return val;
      let celsius;
      if (from === "C") celsius = val;
      else if (from === "F") celsius = (val - 32) * 5 / 9;
      else if (from === "K") celsius = val - 273.15;

      if (to === "C") return celsius;
      else if (to === "F") return celsius * 9 / 5 + 32;
      else if (to === "K") return celsius + 273.15;
      return val;
    },
    formula: (from, to) => {
      if (from === to) return "No conversion needed (same units).";
      if (from === "C" && to === "F") return "Formula: (°C × 9/5) + 32 = °F";
      if (from === "C" && to === "K") return "Formula: °C + 273.15 = K";
      if (from === "F" && to === "C") return "Formula: (°F − 32) × 5/9 = °C";
      if (from === "F" && to === "K") return "Formula: (°F − 32) × 5/9 + 273.15 = K";
      if (from === "K" && to === "C") return "Formula: K − 273.15 = °C";
      if (from === "K" && to === "F") return "Formula: (K − 273.15) × 9/5 + 32 = °F";
      return "";
    }
  },
  speed: {
    title: "Speed",
    defaultFrom: "km_h",
    defaultTo: "mph",
    units: {
      m_s: { name: "Meters per second", symbol: "m/s", ratio: 1 },
      km_h: { name: "Kilometers per hour", symbol: "km/h", ratio: 0.27777777778 },
      mph: { name: "Miles per hour", symbol: "mph", ratio: 0.44704 },
      knots: { name: "Knots", symbol: "kt", ratio: 0.514444 }
    }
  }
};

// Global App State
let activeCategory = "currency";
let activeRow = "from"; // 'from' or 'to'
let fromUnit = "USD";
let toUnit = "INR";

// String representations for precise keypad typing
let fromValStr = "0";
let toValStr = "0";

// Fallback currency rates relative to USD
let currencyRates = {
  USD: 1.0,
  EUR: 0.92,
  GBP: 0.79,
  INR: 83.50,
  JPY: 157.0,
  AUD: 1.51,
  CAD: 1.37
};
let currencyRatesUpdated = false;

// DOM Cache
const menuToggle = document.getElementById("menu-toggle");
const menuClose = document.getElementById("menu-close");
const sidebarDrawer = document.getElementById("sidebar-drawer");
const sidebarOverlay = document.getElementById("sidebar-overlay");
const themeToggleBtn = document.getElementById("theme-toggle-btn");
const activeCategoryTitle = document.getElementById("active-category-title");

const fromRow = document.getElementById("from-row");
const toRow = document.getElementById("to-row");
const fromValueEl = document.getElementById("from-value");
const toValueEl = document.getElementById("to-value");
const fromSymbolEl = document.getElementById("from-symbol");
const toSymbolEl = document.getElementById("to-symbol");
const fromUnitNameEl = document.getElementById("from-unit-name");
const toUnitNameEl = document.getElementById("to-unit-name");
const fromPickerTrigger = document.getElementById("from-picker-trigger");
const toPickerTrigger = document.getElementById("to-picker-trigger");

const rateInfoContainer = document.getElementById("rate-info-container");
const rateScaleEl = document.getElementById("rate-scale");
const rateTimestampEl = document.getElementById("rate-timestamp");
const updateRatesBtn = document.getElementById("update-rates-btn");

const unitFlyout = document.getElementById("unit-flyout");
const flyoutClose = document.getElementById("flyout-close");
const flyoutList = document.getElementById("flyout-list");

const sidebarNavItems = document.querySelectorAll(".sidebar-nav-item");
const keypadButtons = document.querySelectorAll(".numeric-btn, #key-ce, #key-backspace, #key-neg");

// Clean format function
function formatNumber(num) {
  if (num === null || num === undefined || isNaN(num)) return "0";
  if (num === 0) return "0";
  
  const abs = Math.abs(num);
  if (abs < 1e-6 || abs > 1e12) {
    return num.toExponential(4);
  }
  
  // Max 6 decimal places, strips trailing zeroes
  return parseFloat(num.toFixed(6)).toString();
}

// Fetch currency rates
async function fetchCurrencyRates() {
  if (activeCategory !== "currency") return;
  updateRatesBtn.textContent = "Updating rates...";
  updateRatesBtn.classList.add("loading");
  
  try {
    const response = await fetch("https://open.er-api.com/v6/latest/USD");
    if (!response.ok) throw new Error("API network failure");
    
    const data = await response.json();
    if (data && data.rates) {
      Object.keys(currencyRates).forEach(code => {
        if (data.rates[code]) {
          currencyRates[code] = data.rates[code];
        }
      });
      currencyRatesUpdated = true;
      
      const date = new Date(data.time_last_update_utc);
      const timeStr = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const dateStr = date.toLocaleDateString();
      rateTimestampEl.textContent = `Updated ${dateStr} ${timeStr}`;
      
      calculateConversion();
      updateDisplays();
    }
  } catch (error) {
    console.warn("Currency rate fetch failed, using fallbacks:", error);
    rateTimestampEl.textContent = "Offline / Using preset exchange rates";
  } finally {
    updateRatesBtn.textContent = "Update rates";
    updateRatesBtn.classList.remove("loading");
  }
}

// Conversion Logic
function calculateConversion() {
  const config = unitsConfig[activeCategory];
  
  if (activeRow === "from") {
    const val = parseFloat(fromValStr);
    if (isNaN(val)) {
      toValStr = "0";
      return;
    }
    
    let result = 0;
    if (config.customConversion) {
      result = config.convert(val, fromUnit, toUnit);
    } else if (config.isCurrency) {
      const fromRate = currencyRates[fromUnit];
      const toRate = currencyRates[toUnit];
      result = (val / fromRate) * toRate;
    } else {
      const fromRatio = config.units[fromUnit].ratio;
      const toRatio = config.units[toUnit].ratio;
      result = val * (fromRatio / toRatio);
    }
    toValStr = formatNumber(result);
  } else {
    // Active row is 'to', converting back to 'from'
    const val = parseFloat(toValStr);
    if (isNaN(val)) {
      fromValStr = "0";
      return;
    }
    
    let result = 0;
    if (config.customConversion) {
      // Inverse convert
      result = config.convert(val, toUnit, fromUnit);
    } else if (config.isCurrency) {
      const fromRate = currencyRates[fromUnit];
      const toRate = currencyRates[toUnit];
      result = (val / toRate) * fromRate;
    } else {
      const fromRatio = config.units[fromUnit].ratio;
      const toRatio = config.units[toUnit].ratio;
      result = val * (toRatio / fromRatio);
    }
    fromValStr = formatNumber(result);
  }
}

// Update DOM elements representing the input rows and formulas
function updateDisplays() {
  const config = unitsConfig[activeCategory];
  
  // Set symbols and unit names
  fromSymbolEl.textContent = config.units[fromUnit].symbol;
  toSymbolEl.textContent = config.units[toUnit].symbol;
  fromUnitNameEl.textContent = config.units[fromUnit].name;
  toUnitNameEl.textContent = config.units[toUnit].name;
  
  // Set numeric display values
  fromValueEl.textContent = fromValStr;
  toValueEl.textContent = toValStr;
  
  // Set active/inactive styling
  if (activeRow === "from") {
    fromRow.classList.add("active-row");
    toRow.classList.remove("active-row");
  } else {
    toRow.classList.add("active-row");
    fromRow.classList.remove("active-row");
  }
  
  // Update conversion rate / formula message
  if (config.customConversion) {
    rateScaleEl.textContent = config.formula(fromUnit, toUnit);
    rateTimestampEl.textContent = "";
    updateRatesBtn.style.display = "none";
  } else {
    let baseFactor = 1;
    if (config.isCurrency) {
      const fromRate = currencyRates[fromUnit];
      const toRate = currencyRates[toUnit];
      baseFactor = (1 / fromRate) * toRate;
      updateRatesBtn.style.display = "inline-block";
    } else {
      const fromRatio = config.units[fromUnit].ratio;
      const toRatio = config.units[toUnit].ratio;
      baseFactor = fromRatio / toRatio;
      updateRatesBtn.style.display = "none";
    }
    
    const fromSym = config.units[fromUnit].symbol;
    const toSym = config.units[toUnit].symbol;
    rateScaleEl.textContent = `1 ${fromSym} = ${formatNumber(baseFactor)} ${toSym}`;
    
    if (!config.isCurrency) {
      rateTimestampEl.textContent = "";
    }
  }
  
  // Toggle +/- key state
  updateKeypadState();
}

// Enable/Disable sign change (+/-) key for Temperature
function updateKeypadState() {
  const negBtn = document.getElementById("key-neg");
  if (activeCategory === "temperature") {
    negBtn.removeAttribute("disabled");
    negBtn.textContent = "+/-";
    negBtn.style.visibility = "visible";
    negBtn.style.pointerEvents = "auto";
  } else {
    negBtn.setAttribute("disabled", "true");
    negBtn.textContent = "";
    negBtn.style.visibility = "hidden";
    negBtn.style.pointerEvents = "none";
  }
}

// Handle individual keypad inputs (virtual or physical keys)
function handleKeyPress(key) {
  let activeVal = activeRow === "from" ? fromValStr : toValStr;
  
  if (key === "CE") {
    activeVal = "0";
  } else if (key === "Backspace" || key === "BackspaceIcon") {
    activeVal = activeVal.slice(0, -1);
    if (activeVal === "" || activeVal === "-") {
      activeVal = "0";
    }
  } else if (key === ".") {
    if (!activeVal.includes(".")) {
      activeVal += ".";
    }
  } else if (key === "+/-" || key === "Neg") {
    if (activeCategory === "temperature") {
      if (activeVal.startsWith("-")) {
        activeVal = activeVal.substring(1);
      } else if (activeVal !== "0") {
        activeVal = "-" + activeVal;
      }
    }
  } else if (/^\d$/.test(key)) { // Number keys 0-9
    // Limit digits to 15 to avoid visual overflow
    const digitsOnly = activeVal.replace(/[.-]/g, "");
    if (digitsOnly.length < 15) {
      if (activeVal === "0") {
        activeVal = key;
      } else {
        activeVal += key;
      }
    }
  }
  
  if (activeRow === "from") {
    fromValStr = activeVal;
  } else {
    toValStr = activeVal;
  }
  
  calculateConversion();
  updateDisplays();
}

// Select a new category and reset defaults
function selectCategory(catKey) {
  activeCategory = catKey;
  const config = unitsConfig[catKey];
  
  activeCategoryTitle.textContent = config.title;
  fromUnit = config.defaultFrom;
  toUnit = config.defaultTo;
  
  fromValStr = "0";
  toValStr = "0";
  activeRow = "from";
  
  // Highlight sidebar item
  sidebarNavItems.forEach(item => {
    item.classList.toggle("active", item.dataset.cat === catKey);
  });
  
  toggleSidebar(false);
  
  if (config.isCurrency && !currencyRatesUpdated) {
    fetchCurrencyRates();
  }
  
  calculateConversion();
  updateDisplays();
}

// Sidebar open/close handlers
function toggleSidebar(isOpen) {
  sidebarDrawer.classList.toggle("open", isOpen);
  sidebarOverlay.classList.toggle("active", isOpen);
}

// Unit Flyout popups
let flyoutDirection = "from"; // 'from' or 'to'

function openUnitFlyout(direction) {
  flyoutDirection = direction;
  const config = unitsConfig[activeCategory];
  const currentUnit = direction === "from" ? fromUnit : toUnit;
  
  flyoutList.innerHTML = "";
  
  Object.keys(config.units).forEach(key => {
    const unit = config.units[key];
    const li = document.createElement("li");
    li.className = `flyout-item ${key === currentUnit ? 'active' : ''}`;
    li.innerHTML = `
      <span>${unit.name}</span>
      <span class="flyout-item-symbol">${unit.symbol}</span>
    `;
    li.addEventListener("click", () => {
      selectUnit(key);
    });
    flyoutList.appendChild(li);
  });
  
  unitFlyout.classList.add("open");
}

function closeUnitFlyout() {
  unitFlyout.classList.remove("open");
}

function selectUnit(unitKey) {
  if (flyoutDirection === "from") {
    fromUnit = unitKey;
  } else {
    toUnit = unitKey;
  }
  
  closeUnitFlyout();
  calculateConversion();
  updateDisplays();
}

// Toggle Theme (Light vs Dark mode)
function toggleTheme() {
  const html = document.documentElement;
  const currentTheme = html.getAttribute("data-theme");
  
  if (currentTheme === "dark") {
    html.setAttribute("data-theme", "light");
    themeToggleBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
  } else {
    html.setAttribute("data-theme", "dark");
    themeToggleBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
  }
}

// Physical Keyboard Event Handler
window.addEventListener("keydown", (e) => {
  // Prevent default scrolling for Spacebar/Arrow keys or standard browser default shortcuts if inputting
  if (e.key === "Backspace") {
    e.preventDefault();
    handleKeyPress("Backspace");
  } else if (e.key === "Escape" || e.key === "Delete") {
    handleKeyPress("CE");
  } else if (e.key === ".") {
    handleKeyPress(".");
  } else if (/^\d$/.test(e.key)) {
    handleKeyPress(e.key);
  } else if (e.key === "-" || e.key === "+") {
    handleKeyPress("+/-");
  }
});

// Event Bindings
menuToggle.addEventListener("click", () => toggleSidebar(true));
menuClose.addEventListener("click", () => toggleSidebar(false));
sidebarOverlay.addEventListener("click", () => toggleSidebar(false));

fromRow.addEventListener("click", () => {
  if (activeRow !== "from") {
    activeRow = "from";
    updateDisplays();
  }
});

toRow.addEventListener("click", () => {
  if (activeRow !== "to") {
    activeRow = "to";
    updateDisplays();
  }
});

fromPickerTrigger.addEventListener("click", (e) => {
  e.stopPropagation();
  openUnitFlyout("from");
});

toPickerTrigger.addEventListener("click", (e) => {
  e.stopPropagation();
  openUnitFlyout("to");
});

flyoutClose.addEventListener("click", closeUnitFlyout);

// Dismiss flyout when clicking outside
document.addEventListener("click", (e) => {
  if (!unitFlyout.contains(e.target) && 
      !fromRow.contains(e.target) && 
      !toRow.contains(e.target)) {
    closeUnitFlyout();
  }
});

sidebarNavItems.forEach(item => {
  item.addEventListener("click", () => {
    selectCategory(item.dataset.cat);
  });
});

// Keypad Button click bindings
keypadButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    if (btn.id === "key-ce") {
      handleKeyPress("CE");
    } else if (btn.id === "key-backspace" || btn.querySelector(".fa-delete-left")) {
      handleKeyPress("Backspace");
    } else if (btn.id === "key-neg") {
      handleKeyPress("+/-");
    } else {
      handleKeyPress(btn.dataset.val);
    }
  });
});

updateRatesBtn.addEventListener("click", fetchCurrencyRates);
themeToggleBtn.addEventListener("click", toggleTheme);



// App Initialization
document.addEventListener("DOMContentLoaded", () => {
  // Select initial category (currency)
  selectCategory("currency");
  
  // Fetch rates
  fetchCurrencyRates();
});

 