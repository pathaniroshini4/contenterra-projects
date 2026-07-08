// 1. CATEGORY & UNIT CONFIGURATION
// Holds all conversion rates and configurations for the converter
var unitsConfig = {
  currency: {
    title: "Currency",
    defaultFrom: "USD",
    defaultTo: "INR",
    isCurrency: true,
    units: {
      USD: { name: "US Dollar", symbol: "$" },
      EUR: { name: "Euro", symbol: "€" },
      GBP: { name: "UK Pound", symbol: "£" },
      INR: { name: "Indian Rupee", symbol: "₹" },
      JPY: { name: "Japanese Yen", symbol: "¥" },
      AUD: { name: "Australian Dollar", symbol: "A$" },
      CAD: { name: "Canadian Dollar", symbol: "C$" }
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
    // Converts values between Celsius, Fahrenheit, and Kelvin
    convert: function(val, from, to) {
      var c;
      if (from === "C") {
        c = val;
      } else if (from === "F") {
        c = (val - 32) * 5 / 9;
      } else {
        c = val - 273.15;
      }
      
      if (to === "C") {
        return c;
      } else if (to === "F") {
        return c * 9 / 5 + 32;
      } else {
        return c + 273.15;
      }
    },
    // Formula instructions shown in the label
    formula: function(from, to) {
      if (from === to) return "Same units";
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
      km_h: { name: "Kilometers per hour", symbol: "km/h", ratio: 0.2777777778 },
      mph: { name: "Miles per hour", symbol: "mph", ratio: 0.44704 },
      knots: { name: "Knots", symbol: "kt", ratio: 0.514444 }
    }
  }
};

// 2. CONVERTER STATE VARIABLES
var activeCategory = "currency";
var activeRow = "from"; // Which row is active ("from" or "to")
var fromUnit = "USD";
var toUnit = "INR";
var fromValStr = "0"; // Store values as strings for exact keypad typing
var toValStr = "0";

// Standard rates relative to 1 USD
var currencyRates = { USD: 1.0, EUR: 0.92, GBP: 0.79, INR: 83.50, JPY: 157.0, AUD: 1.51, CAD: 1.37 };
var currencyRatesUpdated = false;

// 3. CORE FUNCTIONS

// Formats result numbers, removes extra decimals and removes trailing zeros
function formatNumber(num) {
  if (isNaN(num)) return "0";
  if (Math.abs(num) < 0.000001 && num !== 0) {
    return num.toExponential(4);
  }
  return Number(num.toFixed(6)).toString();
}

// Perform any standard conversion calculation
function convert(value, from, to) {
  var config = unitsConfig[activeCategory];
  if (from === to) {
    return value;
  }
  if (config.customConversion) {
    return config.convert(value, from, to);
  }
  if (config.isCurrency) {
    return (value / currencyRates[from]) * currencyRates[to];
  }
  // Standard conversion using ratio relative to base unit
  return value * (config.units[from].ratio / config.units[to].ratio);
}

// Trigger conversion based on which input row is currently active
function calculateConversion() {
  if (activeRow === "from") {
    var val = parseFloat(fromValStr) || 0;
    toValStr = formatNumber(convert(val, fromUnit, toUnit));
  } else {
    var val = parseFloat(toValStr) || 0;
    fromValStr = formatNumber(convert(val, toUnit, fromUnit));
  }
}

// Populates select dropdown elements with units
function populateSelects() {
  var config = unitsConfig[activeCategory];
  var optionsHTML = "";
  
  // Standard loop to generate options list
  for (var key in config.units) {
    var unit = config.units[key];
    optionsHTML += '<option value="' + key + '">' + unit.name + ' (' + unit.symbol + ')</option>';
  }
  
  document.getElementById("from-select").innerHTML = optionsHTML;
  document.getElementById("to-select").innerHTML = optionsHTML;
  
  document.getElementById("from-select").value = fromUnit;
  document.getElementById("to-select").value = toUnit;
}

// Fetch currency rates relative to USD using standard Fetch API
function fetchCurrencyRates() {
  if (activeCategory !== "currency") return;
  document.getElementById("update-rates").textContent = "Updating...";
  
  fetch("https://open.er-api.com/v6/latest/USD")
    .then(function(response) {
      return response.json();
    })
    .then(function(data) {
      if (data && data.rates) {
        for (var code in currencyRates) {
          if (data.rates[code]) {
            currencyRates[code] = data.rates[code];
          }
        }
        currencyRatesUpdated = true;
        
        var date = new Date(data.time_last_update_utc);
        var timeStr = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        document.getElementById("rate-timestamp").textContent = "Updated: " + date.toLocaleDateString() + " " + timeStr;
        
        calculateConversion();
        updateDisplays();
      }
      document.getElementById("update-rates").textContent = "Update rates";
    })
    .catch(function(error) {
      document.getElementById("rate-timestamp").textContent = "Offline / Preset rates";
      document.getElementById("update-rates").textContent = "Update rates";
    });
}

// Update all DOM elements with active state, numbers, and scale labels
function updateDisplays() {
  var config = unitsConfig[activeCategory];
  
  document.getElementById("from-symbol").textContent = config.units[fromUnit].symbol;
  document.getElementById("to-symbol").textContent = config.units[toUnit].symbol;
  
  document.getElementById("from-value").textContent = fromValStr;
  document.getElementById("to-value").textContent = toValStr;
  
  var fromRow = document.getElementById("from-row");
  var toRow = document.getElementById("to-row");
  
  if (activeRow === "from") {
    fromRow.classList.add("active-row");
    toRow.classList.remove("active-row");
  } else {
    toRow.classList.add("active-row");
    fromRow.classList.remove("active-row");
  }
  
  var rateScale = document.getElementById("rate-scale");
  var rateTimestamp = document.getElementById("rate-timestamp");
  var updateRates = document.getElementById("update-rates");
  
  if (config.customConversion) {
    rateScale.textContent = config.formula(fromUnit, toUnit);
    rateTimestamp.textContent = "";
    updateRates.style.display = "none";
  } else {
    var scale = convert(1, fromUnit, toUnit);
    rateScale.textContent = "1 " + config.units[fromUnit].symbol + " = " + formatNumber(scale) + " " + config.units[toUnit].symbol;
    
    if (config.isCurrency) {
      updateRates.style.display = "inline-block";
    } else {
      updateRates.style.display = "none";
      rateTimestamp.textContent = "";
    }
  }
  
  // Toggle +/- key active display (Temperature only)
  var negBtn = document.getElementById("key-neg");
  if (activeCategory === "temperature") {
    negBtn.disabled = false;
    negBtn.style.opacity = "1";
  } else {
    negBtn.disabled = true;
    negBtn.style.opacity = "0.3";
  }
}

// Handle numeric and control keys pressed
function handleKeyPress(key) {
  var valStr = activeRow === "from" ? fromValStr : toValStr;
  
  if (key === "CE") {
    valStr = "0";
  } else if (key === "Backspace") {
    valStr = valStr.slice(0, -1);
    if (valStr === "" || valStr === "-") {
      valStr = "0";
    }
  } else if (key === ".") {
    if (valStr.indexOf(".") === -1) {
      valStr += ".";
    }
  } else if (key === "+/-") {
    if (activeCategory === "temperature" && valStr !== "0") {
      if (valStr.indexOf("-") === 0) {
        valStr = valStr.substring(1);
      } else {
        valStr = "-" + valStr;
      }
    }
  } else if (/^\d$/.test(key)) {
    // Limit length to 15 digits
    var digits = valStr.replace(/[.-]/g, "");
    if (digits.length < 15) {
      if (valStr === "0") {
        valStr = key;
      } else {
        valStr += key;
      }
    }
  }
  
  if (activeRow === "from") {
    fromValStr = valStr;
  } else {
    toValStr = valStr;
  }
  
  calculateConversion();
  updateDisplays();
}

// Switches categories and sets defaults
function selectCategory(catKey) {
  activeCategory = catKey;
  var config = unitsConfig[catKey];
  
  fromUnit = config.defaultFrom;
  toUnit = config.defaultTo;
  fromValStr = "0";
  toValStr = "0";
  activeRow = "from";
  
  // Update categories visual active tab class
  var tabButtons = document.querySelectorAll(".tab-btn");
  for (var i = 0; i < tabButtons.length; i++) {
    if (tabButtons[i].getAttribute("data-cat") === catKey) {
      tabButtons[i].classList.add("active");
    } else {
      tabButtons[i].classList.remove("active");
    }
  }
  
  populateSelects();
  
  if (config.isCurrency && !currencyRatesUpdated) {
    fetchCurrencyRates();
  }
  calculateConversion();
  updateDisplays();
}

// Toggle light vs dark themes
function toggleTheme() {
  var html = document.documentElement;
  var isDark = html.getAttribute("data-theme") === "dark";
  
  if (isDark) {
    html.setAttribute("data-theme", "light");
    document.getElementById("theme-toggle").innerHTML = '<i class="fa-solid fa-moon"></i>';
  } else {
    html.setAttribute("data-theme", "dark");
    document.getElementById("theme-toggle").innerHTML = '<i class="fa-solid fa-sun"></i>';
  }
}

// 4. EVENT BINDING SYSTEM
function bindEvents() {
  // Category switching tabs
  var tabContainer = document.querySelector(".category-tabs");
  tabContainer.addEventListener("click", function(event) {
    var btn = event.target.closest(".tab-btn");
    if (btn) {
      selectCategory(btn.getAttribute("data-cat"));
    }
  });
  
  // Selection change listeners
  document.getElementById("from-select").addEventListener("change", function(event) {
    fromUnit = event.target.value;
    calculateConversion();
    updateDisplays();
  });
  
  document.getElementById("to-select").addEventListener("change", function(event) {
    toUnit = event.target.value;
    calculateConversion();
    updateDisplays();
  });
  
  // Row focus switching
  document.getElementById("from-row").addEventListener("click", function() {
    activeRow = "from";
    updateDisplays();
  });
  
  document.getElementById("to-row").addEventListener("click", function() {
    activeRow = "to";
    updateDisplays();
  });
  
  // Header controls
  document.getElementById("theme-toggle").addEventListener("click", toggleTheme);
  document.getElementById("update-rates").addEventListener("click", fetchCurrencyRates);
  
  // Keypad click handlers using querySelector loops (No complex delegation target checks)
  var numKeys = document.querySelectorAll(".num-btn");
  for (var i = 0; i < numKeys.length; i++) {
    numKeys[i].addEventListener("click", function(event) {
      var val = event.target.getAttribute("data-val");
      handleKeyPress(val);
    });
  }
  
  document.getElementById("key-ce").addEventListener("click", function() {
    handleKeyPress("CE");
  });
  
  document.getElementById("key-backspace").addEventListener("click", function() {
    handleKeyPress("Backspace");
  });
  
  document.getElementById("key-neg").addEventListener("click", function() {
    handleKeyPress("+/-");
  });
  
  // Physical keyboard support
  window.addEventListener("keydown", function(event) {
    if (event.key === "Backspace") {
      event.preventDefault();
      handleKeyPress("Backspace");
    } else if (event.key === "Escape" || event.key === "Delete") {
      handleKeyPress("CE");
    } else if (event.key === ".") {
      handleKeyPress(".");
    } else if (/^\d$/.test(event.key)) {
      handleKeyPress(event.key);
    } else if (event.key === "-" || event.key === "+") {
      handleKeyPress("+/-");
    }
  });
}

// Start application
document.addEventListener("DOMContentLoaded", function() {
  bindEvents();
  selectCategory("currency");
  fetchCurrencyRates();
});