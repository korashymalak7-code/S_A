//search 

let searchInput = document.getElementById("doctorSearch"),
 doctors = document.querySelectorAll(".doctor-card");

searchInput.addEventListener("blur", function () {
   
  let searchValue = searchInput.value.toLowerCase().trim();

  doctors.forEach(function (doctor) {
     
    let doctorName = doctor.querySelector("h2").textContent.toLowerCase();

    let doctorSpecialty = doctor.querySelector("h4").textContent.toLowerCase();
    if (doctorName.includes(searchValue) || doctorSpecialty.includes(searchValue)) {
      doctor.style.display = "block";
    } else {
      doctor.style.display = "none";
    }
  });
});

//Animation od doctor card

document.addEventListener("DOMContentLoaded", function () {
    const sections = document.querySelectorAll("section");

    function scroll() {
    sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
        section.classList.add("visible");
        }
    });
    }
    window.addEventListener("scroll", scroll);
    scroll();
});
