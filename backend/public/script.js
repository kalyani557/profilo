function loadCompany() {
  fetch("/api/company")
    .then(res => res.json())
    .then(data => {
      document.getElementById("aboutText").innerText = data.about;
      document.getElementById("emailText").innerText = data.email;
      document.getElementById("locationText").innerText = data.location;

      const services = document.getElementById("servicesList");
      services.innerHTML = "";
      data.services.forEach(service => {
        const li = document.createElement("li");
        li.innerText = service;
        services.appendChild(li);
      });

      const tech = document.getElementById("techList");
      tech.innerHTML = "";
      data.techStack.forEach(t => {
        const li = document.createElement("li");
        li.innerText = t;
        tech.appendChild(li);
      });
    })
    .catch(err => console.error(err));
}
