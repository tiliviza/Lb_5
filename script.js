document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('attendance_form');

    const group_select = document.getElementById('group');
    const discipline_select = document.getElementById('discipline');
    const topic_input = document.getElementById('topic');

    const group_error = document.getElementById('group_error');
    const discipline_error = document.getElementById('discipline_error');
    const topic_error = document.getElementById('topic_error');
    const students_error = document.getElementById('students_error');

    group_select.addEventListener('change', () => group_error.style.display = 'none');
    discipline_select.addEventListener('change', () => discipline_error.style.display = 'none');
    topic_input.addEventListener('change', () => topic_error.style.display = 'none');

    const students_checkboxes = document.querySelectorAll('input[name="students"]');
    students_checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            students_error.style.display = 'none';
        });
    });

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        let is_valid = true;

        if (group_select.value === '') {
            is_valid = false;
            group_error.style.display = 'block';
        }

        if (discipline_select.value === '') {
            is_valid = false;
            discipline_error.style.display = 'block';
        }

        if (topic_input.value.trim() === '' || topic_input.value.length < 7) {
            is_valid = false;
            topic_error.style.display = 'block';
        }

        const students_checkbox = document.querySelectorAll('input[name="students"]:checked');
        if (students_checkbox.length === 0) {
            is_valid = false;
            students_error.style.display = 'block';
        }

        if (is_valid) {
            console.log('Форма заполнена корректно');
            const form_data = {
                group_name: group_select.value,
                discipline: discipline_select.value,
                topic: topic_input.value,
                students_count: students_checkbox.length
            };

            const params = new URLSearchParams(form_data);
            window.location.href = `attendance-log.html?${params.toString()}`;
        }




    });
});