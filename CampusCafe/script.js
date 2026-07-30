document.getElementById('orderForm').addEventListener('submit', function(event) {
    event.preventDefault(); 

    let errors = document.querySelectorAll('span.error');
    errors.forEach(err => err.innerText = '');

    let isValid = true;

    let nameInput = document.getElementById('fullName');
    let name = nameInput.value.trim();
    if (name === '') {
        document.getElementById('nameError').innerText = 'Name cannot be empty.';
        isValid = false;
    }

    let emailInput = document.getElementById('email');
    let email = emailInput.value.trim();
    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.match(emailPattern)) {
        document.getElementById('emailError').innerText = 'Enter a valid email.';
        isValid = false;
    }

    let phoneInput = document.getElementById('phone');
    let phone = phoneInput.value.trim();
    if (phone === '') {
        document.getElementById('phoneError').innerText = 'Phone number cannot be empty.';
        isValid = false;
    }

    let studentIdInput = document.getElementById('studentId');
    let studentId = studentIdInput.value.trim();
    if (studentId === '') {
        document.getElementById('studentIdError').innerText = 'Student ID cannot be empty.';
        isValid = false;
    }

    let genderOption = document.querySelector('input[name="gender"]:checked');
    if (!genderOption) {
        document.getElementById('genderError').innerText = 'Please select a gender.';
        isValid = false;
    }

    let deptInput = document.getElementById('department');
    let dept = deptInput.value;
    if (dept === '') {
        document.getElementById('deptError').innerText = 'Please select a department.';
        isValid = false;
    }

    let selectedFoods = document.querySelectorAll('input[name="food"]:checked');
    if (selectedFoods.length === 0) {
        document.getElementById('foodError').innerText = 'Please select at least one food item.';
        isValid = false;
    }

    let quantityInput = document.getElementById('quantity');
    let quantity = parseInt(quantityInput.value);
    if (isNaN(quantity) || quantity <= 0) {
        document.getElementById('quantityError').innerText = 'Quantity must be greater than 0.';
        isValid = false;
    }

    if (isValid) {
        let foodPriceSum = 0;
        let itemsListHTML = '';

        selectedFoods.forEach(item => {
            let price = parseFloat(item.value);
            let foodName = item.getAttribute('data-name');
            foodPriceSum += price;
            itemsListHTML += `<li>${foodName} - $${price}</li>`;
        });

        let totalBill = foodPriceSum * quantity;

        let confirmationDiv = document.getElementById('confirmation');
        confirmationDiv.style.display = 'block';
        confirmationDiv.innerHTML = `
            <h3>Order Placed Successfully!</h3>
            <div class="receipt-row"><span>Customer Name:</span> <strong>${name}</strong></div>
            <div class="receipt-row"><span>Student ID:</span> <strong>${studentId}</strong></div>
            <div class="receipt-row"><span>Department:</span> <strong>${dept}</strong></div>
            <p style="margin: 10px 0 5px 0;"><strong>Selected Items:</strong></p>
            <ul class="receipt-items">${itemsListHTML}</ul>
            <div class="receipt-row"><span>Quantity:</span> <strong>${quantity}</strong></div>
            <div class="receipt-row receipt-total"><span>Total Bill:</span> <span>$${totalBill}</span></div>
        `;

        this.reset();
    }
});