// side bar

let navButton = document.querySelector("#iconNav");
let navMenu = document.querySelector("#navMenu");
navButton.addEventListener("click", function () {
  if (navMenu.style.display === "block") {
    navMenu.style.display = "none";
  } else {
    navMenu.style.display = "block";
  }
});

function logout() {
  document.getElementById("logIn").style.display = "block";
  document.getElementById("logOut").style.display = "none";
  localStorage.removeItem("signEmail");
  localStorage.removeItem("signPassword");
  localStorage.removeItem("loggedInUser");
  window.location.href = "index.html";
}

// booking

let doctorsBySpecialty = {
  neurology: ["Dr. Sarah Collins", "Dr. Adam Foster", "Dr. Helen Brooks"],
  cardiology: ["Dr. John Smith", "Dr. Emily Clark", "Dr. Noah Davis"],
  pulmonology: ["Dr. Michael Lee", "Dr. Ava Moore", "Dr. Ryan White"],
  ophthalmology: ["Dr. Laura King", "Dr. Kevin Young", "Dr. Zoe Harris"],
  otolaryngology: ["Dr. Daniel Scott", "Dr. Mia Adams", "Dr. Blake Turner"],
  hepatology: ["Dr. Sophia Miller", "Dr. Liam Walker", "Dr. Grace Evans"],
  nephrology: ["Dr. James Hall", "Dr. Ella Green", "Dr. Ethan Price"],
  gastroenterology: ["Dr. Olivia Hill", "Dr. Lucas Allen", "Dr. Chloe Baker"],
};

function updateDoctors() {
  let specialtySelect = document.getElementById("specialty");
  let doctorSelect = document.getElementById("doctor");
  let selected = specialtySelect.value;

  doctorSelect.innerHTML = "<option disabled selected>Select Doctor</option>";
  (doctorsBySpecialty[selected] || []).forEach((doctor) => {
    let opt = document.createElement("option");
    opt.value = doctor;
    opt.textContent = doctor;
    doctorSelect.appendChild(opt);
  });
}
let form = document.getElementById("bookingForm");
let submitButton = document.getElementById("SubmitForm");

form.addEventListener("submit", function (event) {
  console.log(form,event);
  event.preventDefault();
  if (localStorage.getItem("loggedInUser") !== null) {
    let fullName = form.querySelectorAll('input[type="text"]')[0].value;
    let phoneNumber = form.querySelectorAll('input[type="text"]')[1].value;
    let specialty = document.getElementById("specialty").value;
    let doctor = document.getElementById("doctor").value;
    let day = document.getElementById("day").value;
    let time = document.getElementById("time").value;
    if (
      fullName !== "" &&
      phoneNumber !== "" &&
      specialty !== "Select Specialty" &&
      doctor !== "Select Doctor" &&
      day !== "Select Day" &&
      time !== "Select Time"
    ) {
      alert("Appointment booked successfully!");
      form.reset();
    } else {
      alert("Please fill in all fields.");
    }
  } else {
    event.preventDefault();
    alert("Please login to book an appointment.");
    window.location.href = "signup.html";
  }
});

// search 
// Get the search input
  const searchInput = document.getElementById("doctorSearch");

  // Get all doctor sections
  const doctors = document.querySelectorAll(".doctor-card");

  // Search function
  searchInput.addEventListener("blur", function () {

    // Get the search value and convert it to lowercase
    const searchValue = searchInput.value.toLowerCase().trim();

    // Loop through all doctors
    doctors.forEach(function (doctor) {

      // Get doctor name
      const doctorName = doctor.querySelector("h2").textContent.toLowerCase();

      // Get doctor specialty
      const doctorSpecialty = doctor.querySelector("h4").textContent.toLowerCase();

      // Check if the name or specialty matches
      if (
        doctorName.includes(searchValue) ||
        doctorSpecialty.includes(searchValue)
      ) {
        doctor.style.display = "block";
      } else {
        doctor.style.display = "none";
      }

    });

  });