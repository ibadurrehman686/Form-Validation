document.getElementById('signupForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const fields = [
        { id: 'firstName', errorId: 'fNameError', msg: 'First Name' },
        { id: 'lastName', errorId: 'lNameError', msg: 'Last Name' },
        { id: 'phone', errorId: 'phoneError', msg: 'Phone' },
        { id: 'age', errorId: 'ageError', msg: 'Age' },
        { id: 'nationality', errorId: 'natError', msg: 'Nationality' },
        { id: 'gender', errorId: 'genderError', msg: 'Gender' },
        { id: 'email', errorId: 'emailError', msg: 'Email' },
        { id: 'password', errorId: 'passError', msg: 'Password' },
        { id: 'address', errorId: 'addrError', msg: 'Address' }
    ];

    let isFormValid = true;

    fields.forEach(field => {
        const input = document.getElementById(field.id);
        const errorDisp = document.getElementById(field.errorId);

        if (input.value.trim() === "") {
            errorDisp.innerText = `${field.msg} is required!`;
            
           
            input.classList.add('shake-error');
            
            
            setTimeout(() => {
                input.classList.remove('shake-error');
            }, 300);

            isFormValid = false;
        } else {
            errorDisp.innerText = "";
            input.style.borderColor = "#cfd8dc";
        }
    });

    if (isFormValid) {
        const name = document.getElementById('firstName').value;
        localStorage.setItem('currentUser', name);
        window.location.href = "dashboard.html";
    }
});