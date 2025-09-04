const fromAmount = document.querySelector('.amount')
const convertAmount = document.querySelector('.converted-amount')
const fromCurrency = document.querySelector('.fromCurrency')
const toCurrency = document.querySelector('.toCurrency')
const result = document.querySelector('.result')
const converterContainer = document.querySelector('.converter-container')

const countries = [
    { code: "AFN", name: "Afghanistan" },
    { code: "ALL", name: "Albania" },
    { code: "DZD", name: "Algeria" },
    { code: "EUR", name: "Andorra" },
    { code: "AOA", name: "Angola" },
    { code: "ARS", name: "Argentina" },
    { code: "AMD", name: "Armenia" },
    { code: "AUD", name: "Australia" },
    { code: "EUR", name: "Austria" },
    { code: "AZN", name: "Azerbaijan" },
    { code: "BSD", name: "Bahamas" },
    { code: "BHD", name: "Bahrain" },
    { code: "BDT", name: "Bangladesh" },
    { code: "BYN", name: "Belarus" },
    { code: "EUR", name: "Belgium" },
    { code: "BTN", name: "Bhutan" },
    { code: "BOB", name: "Bolivia" },
    { code: "BAM", name: "Bosnia and Herzegovina" },
    { code: "BWP", name: "Botswana" },
    { code: "BRL", name: "Brazil" },
    { code: "BND", name: "Brunei" },
    { code: "BGN", name: "Bulgaria" },
    { code: "KHR", name: "Cambodia" },
    { code: "XAF", name: "Cameroon" },
    { code: "CAD", name: "Canada" },
    { code: "CLP", name: "Chile" },
    { code: "CNY", name: "China" },
    { code: "COP", name: "Colombia" },
    { code: "CRC", name: "Costa Rica" },
    { code: "EUR", name: "Croatia" },
    { code: "CUP", name: "Cuba" },
    { code: "EUR", name: "Cyprus" },
    { code: "CZK", name: "Czech Republic" },
    { code: "DKK", name: "Denmark" },
    { code: "EGP", name: "Egypt" },
    { code: "ETB", name: "Ethiopia" },
    { code: "FJD", name: "Fiji" },
    { code: "EUR", name: "Finland" },
    { code: "EUR", name: "France" },
    { code: "EUR", name: "Germany" },
    { code: "EUR", name: "Greece" },
    { code: "HKD", name: "Hong Kong" },
    { code: "HUF", name: "Hungary" },
    { code: "ISK", name: "Iceland" },
    { code: "INR", name: "India" },
    { code: "IDR", name: "Indonesia" },
    { code: "IRR", name: "Iran" },
    { code: "IQD", name: "Iraq" },
    { code: "EUR", name: "Ireland" },
    { code: "ILS", name: "Israel" },
    { code: "EUR", name: "Italy" },
    { code: "JMD", name: "Jamaica" },
    { code: "JPY", name: "Japan" },
    { code: "JOD", name: "Jordan" },
    { code: "KZT", name: "Kazakhstan" },
    { code: "KES", name: "Kenya" },
    { code: "KWD", name: "Kuwait" },
    { code: "KGS", name: "Kyrgyzstan" },
    { code: "LAK", name: "Laos" },
    { code: "EUR", name: "Latvia" },
    { code: "LBP", name: "Lebanon" },
    { code: "EUR", name: "Lithuania" },
    { code: "EUR", name: "Luxembourg" },
    { code: "MYR", name: "Malaysia" },
    { code: "MVR", name: "Maldives" },
    { code: "MXN", name: "Mexico" },
    { code: "MNT", name: "Mongolia" },
    { code: "MAD", name: "Morocco" },
    { code: "NPR", name: "Nepal" },
    { code: "EUR", name: "Netherlands" },
    { code: "NZD", name: "New Zealand" },
    { code: "NGN", name: "Nigeria" },
    { code: "NOK", name: "Norway" },
    { code: "OMR", name: "Oman" },
    { code: "PKR", name: "Pakistan" },
    { code: "PHP", name: "Philippines" },
    { code: "PLN", name: "Poland" },
    { code: "EUR", name: "Portugal" },
    { code: "QAR", name: "Qatar" },
    { code: "RON", name: "Romania" },
    { code: "RUB", name: "Russia" },
    { code: "SAR", name: "Saudi Arabia" },
    { code: "SGD", name: "Singapore" },
    { code: "ZAR", name: "South Africa" },
    { code: "KRW", name: "South Korea" },
    { code: "EUR", name: "Spain" },
    { code: "LKR", name: "Sri Lanka" },
    { code: "SEK", name: "Sweden" },
    { code: "CHF", name: "Switzerland" },
    { code: "SYP", name: "Syria" },
    { code: "TWD", name: "Taiwan" },
    { code: "TJS", name: "Tajikistan" },
    { code: "TZS", name: "Tanzania" },
    { code: "THB", name: "Thailand" },
    { code: "TRY", name: "Turkey" },
    { code: "TMT", name: "Turkmenistan" },
    { code: "UGX", name: "Uganda" },
    { code: "UAH", name: "Ukraine" },
    { code: "AED", name: "United Arab Emirates" },
    { code: "GBP", name: "United Kingdom" },
    { code: "USD", name: "United States" },
    { code: "UZS", name: "Uzbekistan" },
    { code: "VND", name: "Vietnam" },
    { code: "YER", name: "Yemen" },
    { code: "ZWL", name: "Zimbabwe" }
  ];
  

countries.forEach(country =>{
    let option1 = document.createElement('option')
    let option2 = document.createElement('option')

    option1.value = option2.value = country.code;
    option1.textContent = option2.textContent = `${country.code} (${country.name})`;

    fromCurrency.appendChild(option1)
    toCurrency.appendChild(option2)

    fromCurrency.value = "USD";
    toCurrency.value = "INR";
})

const getExchange = async () =>{
  const amt = parseFloat(fromAmount.value);
  const fromCurr = fromCurrency.value;
  const toCurr = toCurrency.value;
  result.textContent = "Fetching Exchange Rates..."

  try {
    
  const respones = await fetch(`https://v6.exchangerate-api.com/v6/295de4045d9ac912fe6cd99d/latest/${fromCurr}`)
  const data = await respones.json();
  
  const conversionRate = data.conversion_rates[toCurr];
  const convertAmt = (amt * conversionRate).toFixed(2);
  
  if(typeof conversionRate === 'undefined'){
    result.textContent = "Exchange rate data is not available for selected countries!!!";
    convertAmount = "";
  }
  else{
    convertAmount.value = convertAmt;
    result.textContent = `${amt} ${fromCurr} = ${convertAmt} ${toCurr}`  
  }

  
} catch (error) {
  converterContainer.innerHTML = `<h2> Error while fetching exchange rates!!!</h2>`
}
  
}
fromAmount.addEventListener('input', getExchange);
fromCurrency.addEventListener('change', getExchange);
toCurrency.addEventListener('change', getExchange);
window.addEventListener('load', getExchange);









