const fromAmountElement = document.querySelector('.amount');
const toAmountElement = document.querySelector('.converted-amount');
const ConvertedAmountElement = document.querySelector('.converted-amount');
const fromCurrencyElement = document.querySelector('.fromCurrency');
const toCurrencyElement = document.querySelector('.toCurrency');
const resultElement = document.querySelector('.result');
const ConverterContainer = document.querySelector('converter-container');

// array to populate the selected tags with these countries
const countries = [
  { code: "USD", name: "United States Dollar" },
  { code: "INR", name: "Indian Rupee" },
  { code: "EUR", name: "Euro" },
  { code: "GBP", name: "British Pound Sterling" },
  { code: "JPY", name: "Japanese Yen" },
  { code: "CNY", name: "Chinese Yuan" },
  { code: "AUD", name: "Australian Dollar" },
  { code: "CAD", name: "Canadian Dollar" },
  { code: "NZD", name: "New Zealand Dollar" },
  { code: "CHF", name: "Swiss Franc" },
  { code: "SGD", name: "Singapore Dollar" },
  { code: "HKD", name: "Hong Kong Dollar" },
  { code: "AED", name: "United Arab Emirates Dirham" },
  { code: "SAR", name: "Saudi Riyal" },
  { code: "ZAR", name: "South African Rand" },
  { code: "BDT", name: "Bangladeshi Taka" },
  { code: "PKR", name: "Pakistani Rupee" },
  { code: "NPR", name: "Nepalese Rupee" },
  { code: "LKR", name: "Sri Lankan Rupee" },
  { code: "THB", name: "Thai Baht" },
  { code: "MYR", name: "Malaysian Ringgit" },
  { code: "KRW", name: "South Korean Won" },
  { code: "IDR", name: "Indonesian Rupiah" },
  { code: "RUB", name: "Russian Ruble" },
  { code: "BRL", name: "Brazilian Real" },
  { code: "MXN", name: "Mexican Peso" },
  { code: "TRY", name: "Turkish Lira" },
  { code: "SEK", name: "Swedish Krona" },
  { code: "NOK", name: "Norwegian Krone" },
  { code: "DKK", name: "Danish Krone" },
  { code: "PLN", name: "Polish Zloty" },
  { code: "CZK", name: "Czech Koruna" },
  { code: "HUF", name: "Hungarian Forint" },
  { code: "ILS", name: "Israeli New Shekel" },
  { code: "COP", name: "Colombian Peso" },
  { code: "ARS", name: "Argentine Peso" },
  { code: "CLP", name: "Chilean Peso" },
  { code: "VND", name: "Vietnamese Dong" },
  { code: "KWD", name: "Kuwaiti Dinar" },
  { code: "QAR", name: "Qatari Riyal" },
  { code: "OMR", name: "Omani Rial" },
  { code: "TWD", name: "New Taiwan Dollar" },
  { code: "PHP", name: "Philippine Peso" },
  { code: "NGN", name: "Nigerian Naira" },
  { code: "GHS", name: "Ghanaian Cedi" }
];


// Showing countries from array to select tag
countries.forEach(country =>{

    const option1 = document.createElement('option');
    const option2 = document.createElement('option');

    option1.value = option2.value = country.code;
    const label = `${country.code} (${country.name})`;
    option1.textContent = option2.textContent = label;

    fromCurrencyElement.appendChild(option1);
    toCurrencyElement.appendChild(option2);
     
    // setting dafauld value of select tag
    fromCurrencyElement.value ="USD";
    toCurrencyElement.value ="INR";
});

// Function to get exchange rate using API
const getExchangeRate = async() =>{
      const amount = parseFloat(fromAmountElement.value);
      const fromCurrency = fromCurrencyElement.value;
      const toCurrency = toCurrencyElement.value;
      resultElement.textContent ="Fetching Exchange Rates....";

      try {

      //Fetch data from API
      const response =await fetch(`https://api.exchangerate-api.com/v4/latest/${fromCurrency}`);

      const data = await response.json();

      const coversionRate = data.rates[toCurrency];
      const convetedAmount = (amount * coversionRate).toFixed(2);

      if(typeof coversionRate === 'undefined'){
        resultElement.textContent ="Exchange rate date is not availale for selected countries !!!";
        ConvertedAmountElement="";
      }else{
        ConvertedAmountElement.value = convetedAmount;
      resultElement.textContent =`${amount} ${fromCurrency} = ${convetedAmount} ${toCurrency}`
      
    }

    } catch (error) {
        ConverterContainer.innerHTML = `<h1>Error While fetching exchange rates !!!</h1>`
      }
}
// fetching exchange rate when user input the element
fromAmountElement.addEventListener('input' , getExchangeRate);
fromCurrencyElement.addEventListener('change' , getExchangeRate);
toCurrencyElement.addEventListener('change' , getExchangeRate);
window.addEventListener('load' , getExchangeRate);
