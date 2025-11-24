document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('delivery_form');

    const book_select = document.getElementById('book');
    const quantity_input = document.getElementById('quantity');
    const name_input = document.getElementById('name');
    const address_input = document.getElementById('address');
    const date_input = document.getElementById('date');
    const comment_input = document.getElementById('comment');

    const book_error = document.getElementById('book_error');
    const quantity_error = document.getElementById('quantity_error');
    const name_error = document.getElementById('name_error');
    const address_error = document.getElementById('address_error');
    const date_error = document.getElementById('date_error');


    book_select.addEventListener('change', () => book_error.style.display = 'none');
    quantity_input.addEventListener('input', () => quantity_error.style.display = 'none');
    name_input.addEventListener('input', () => name_error.style.display = 'none');
    address_input.addEventListener('input', () => address_error.style.display = 'none');
    date_input.addEventListener('change', () => date_error.style.display = 'none');

    const add_buttons = document.querySelectorAll('.button');
    add_buttons.forEach(button => {
        button.addEventListener('click', (event) => {
            event.preventDefault();
            const book_card = button.closest('.product-card');
            const book_title = book_card.querySelector('b').textContent;

            const option = document.createElement('option');
            option.textContent = book_title;
            book_select.appendChild(option);
            book_select.value = book_title;
        });
    });

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        let is_valid = true;

        if (book_select.value === '') {
            is_valid = false;
            book_error.style.display = 'block';
        }

        if (quantity_input.value === '' || quantity_input.value < 1 || quantity_input.value > 10) {
            is_valid = false;
            quantity_error.style.display = 'block';
        }

        const name_regex = /^[a-zA-Zа-яА-Я\s]{3,}$/;
        if (!name_regex.test(name_input.value.trim())) {
            is_valid = false;
            name_error.style.display = 'block';
        }

        if (address_input.value.trim() === '') {
            is_valid = false;
            address_error.style.display = 'block';
        }

        if (!date_input.value) {
            is_valid = false;
            date_error.style.display = 'block';
        }

        if (is_valid) {
            console.log('Форма заполнена корректно');
            const form_data = {
                buyername: name_input.value,
                book: book_select.value,
                quantity: quantity_input.value,
                date: date_input.value,
                address: address_input.value,
                comment: comment_input.value
            };

            const params = new URLSearchParams(form_data);
            window.location.href = `delivery-data.html?${params.toString()}`;
        }
    });
});