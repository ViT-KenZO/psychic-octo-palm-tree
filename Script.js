// 1. Initial array of student objects

let students = [
    { id: "1", name: "sViT", age: 18, gender: "Male" },
    { id: "2", name: "ssombath", age: 19, gender: "Male" }
];

let editIndex = -1;


// 2. Load data from array to table

function renderTable() {

    const tbody = document.getElementById("studentTableBody");

    tbody.innerHTML = "";

    students.forEach((student, index) => {

        const row = `
            <tr>
                <td>${student.id}</td>
                <td>${student.name}</td>
                <td>${student.age}</td>
                <td>${student.gender}</td>

                <td>
                    

                    <button class="btn-action btn-delete"
                        onclick="deleteStudent(${index})">
                        Delete
                    </button>
                </td>
            </tr>
        `;

        tbody.innerHTML += row;

    });

}


// 3. Add and Update student

function handleFormSubmit() {

    const id = document.getElementById("studentId").value.trim();
    const name = document.getElementById("studentName").value.trim();
    const age = document.getElementById("studentAge").value.trim();
    const gender = document.getElementById("studentGender").value;

    // Validate input

    if (!id || !name || !age || !gender) {

        alert("Please fill in all fields.");

        return;
    }

    if (Number(age) <= 0) {
        alert("Age must be greater than 0.");
        return;
    }

    // Check duplicate ID when adding

    const duplicate = students.some((student, index) =>
        student.id === id && index !== editIndex
    );

    if (duplicate) {
        alert("Student ID already exists.");
        return;
    }

    // Create student object

    const student = {
        id: id,
        name: name,
        age: Number(age),
        gender: gender
    };

    if (editIndex === -1) {

        // Add new student

        students.push(student);

        alert("Student added successfully!");

    } else {

        // Update existing student

        students[editIndex] = student;

        editIndex = -1;

        document.getElementById("submitBtn").innerText = "Add Student";

        alert("Student updated successfully!");

    }

    clearForm();

    renderTable();

}



// 5. Delete student

function deleteStudent(index) {

    const confirmDelete = confirm("Are you sure you want to delete this student?");

    if (!confirmDelete) {
        return;
    }

    students.splice(index, 1);

    if (editIndex === index) {

        editIndex = -1;

        clearForm();

        document.getElementById("submitBtn").innerText = "Add Student";

    } else if (editIndex > index) {

        editIndex--;

    }

    renderTable();

    alert("Student deleted successfully!");

}


// 6. Clear form

function clearForm() {

    document.getElementById("studentId").value = "";

    document.getElementById("studentName").value = "";

    document.getElementById("studentAge").value = "";

    document.getElementById("studentGender").value = "";

}


// 7. Button event

document.getElementById("submitBtn").addEventListener("click", handleFormSubmit);


// 8. Load initial data

renderTable();