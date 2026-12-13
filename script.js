function checkNumber() {
    const inputValue = document.getElementById("numberInput").value;
    const number = Number(inputValue);
    const remainder = number % 2;
    let message;

    if (inputValue.trim() === "") {
        message = "Please enter a number.";
    } else if (remainder === 0) {
        message = number + " is an even number.";
    } else {
        message = number + " is an odd number.";
    }

    document.getElementById("result").textContent = message;
    console.log(message);
}
