const BASE_URL ="https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";
const dropdowns = document.querySelectorAll(".dropdown select");
const fromcurr = document.querySelector(".from select");
const tocurr = document.querySelector(".to select");
const btn = document.querySelector("form button");
const msg = document.querySelector(".msg");

for (let select of dropdowns){
    for (currcode in countryList){
        let newOption = document.createElement("option");
        newOption.value = currcode;
        newOption.innerText = currcode;
        if ( select.name == "from" && currcode == "USD"){
            newOption.selected = "selected"
        }
        if ( select.name == "to" && currcode == "INR"){
            newOption.selected = "selected"
        }
        select.append(newOption);
    }
    select.addEventListener("change", (evt) =>{
        updateFlag(evt.target);
    });
}

const UpdateExchangeRate = async () =>{
    let amount = document.querySelector(".amount input");
    let amtval = amount.value;
    if(amtval == "" || amtval <1){
        amtval = 1; 
        amount.value = "1";
    }
    const URL = `${BASE_URL}/${fromcurr.value.toLowerCase()}.json`;
    let response = await fetch(URL);
    let data =  await response.json();
    let result = data[fromcurr.value.toLowerCase()][tocurr.value.toLowerCase()];
    let finalAmount = amtval*result;
    msg.innerText =`${amtval} ${fromcurr.value} = ${finalAmount} ${tocurr.value}`;
    console.log(msg)
};

const updateFlag = (element) =>{
    let currcode = element.value;
    let countryCode = countryList[currcode];
    let newsrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src = newsrc;
};

btn.addEventListener("click", (evt) =>{
    evt.preventDefault();
    UpdateExchangeRate();
});
window.addEventListener("load",()=>{
    UpdateExchangeRate();
});