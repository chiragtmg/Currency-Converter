const Base_URL =
	"https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";
const dropdown = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");
const icon = document.querySelector(".fa-solid fa-right-left");
let i = 0;

for (let select of dropdown) {
	for (currCode in countryList) {
		let newOption = document.createElement("option");
		newOption.innerText = currCode;
		newOption.value = currCode;
		if (select.name === "from" && currCode === "USD") {
			newOption.selected = "selected";
		}

		if (select.name === "to" && currCode === "NPR") {
			newOption.selected = "selected";
		}
		select.append(newOption);
	}

	select.addEventListener("change", (evt) => {
		updateFlag(evt.target);
	});
}

const updateFlag = (element) => {
	console.log(element); //viewing the element(select)
	let currCode = element.value; // storing the element value into currCode
	console.log(currCode);
	let countryCode = countryList[currCode]; //extracting the code of the country from the list
	console.log(countryCode);
	let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
	let img = element.parentElement.querySelector("img");
	img.src = newSrc;
};

btn.addEventListener("click", async (evt) => {
	evt.preventDefault();
	let amount = document.querySelector("input");
	let amtVal = amount.value; // .value is used to get value of the input
	if (amtVal === "" || amtVal < 1) {
		amtVal = 1;
		amount.value = "1";
	}
	console.log(amtVal);

	console.log(fromCurr.value, toCurr.value);

	const URL = `${Base_URL}/${fromCurr.value.toLowerCase()}.json`;
	let response = await fetch(URL);
	console.log(response);

	let data = await response.json();
	console.log(data);

	let rate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()]; // dictionary format so e.g: data["usd"]['npr];
	let finalAmount = (amtVal * rate).toFixed(2); //tofixed is used to give decimal value with 2 digits

	console.log(`${amtVal} ${fromCurr.value} = ${rate} ${toCurr.value}`);
	console.log(`Converted Amount: ${finalAmount}`);

	msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
});

icon.addEventListener("click", (evt) => {
	let temp = fromSelect.value;
	fromSelect.value = toSelect.value;
	toSelect.value = temp;

	updateFlag(fromSelect);
	updateFlag(toSelect);
});
