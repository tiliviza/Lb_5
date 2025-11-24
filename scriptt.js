document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registration_form');

    const name_input = document.getElementById('name');
    const password_input = document.getElementById('password');
    const password_c_input = document.getElementById('password_c');
    const city_select = document.getElementById('city');

    const name_error = document.getElementById('name_error');
    const password_error = document.getElementById('password_error');
    const password_c_error = document.getElementById('password_c_error');
    const city_error = document.getElementById('city_error');

    name_input.addEventListener('change', () => name_error.style.display = 'none');
    password_input.addEventListener('change', () => password_error.style.display = 'none');
    password_c_input.addEventListener('change', () => password_c_error.style.display = 'none');
    city_select.addEventListener('change', () => city_error.style.display = 'none');

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        let is_valid = true;

        const name_Regex = /^[a-zA-Z0-9]{6,20}$/;
        if (!name_Regex.test(name_input.value)) {
            is_valid = false;
            name_error.style.display = 'block';
        }

        const password_Regex = /^(?=.*[A-Z])(?=.*\d).{8,}$/;
        if (!password_Regex.test(password_input.value)) {
            is_valid = false;
            password_error.style.display = 'block';
        }

        if (password_c_input.value !== password_input.value) {
            is_valid = false;
            password_c_error.style.display = 'block';
        }

        if (city_select.value === '') {
            is_valid = false;
            city_error.style.display = 'block';
        }

        if (is_valid) {
            console.log('Форма заполнена корректно');
            const form_data = {
                username: name_input.value,
                city: city_select.value,
                status: "Registered"
            };

            const params = new URLSearchParams(form_data);
            window.location.href = `account-created.html?${params.toString()}`;
        }
    });
});