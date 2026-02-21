const designs = [
  {name:"Floral Silk", category:"Silk", image:"images/1.jpg"},
  {name:"Royal Cotton", category:"Cotton", image:"images/2.jpg"},
  {name:"Luxury Linen", category:"Linen", image:"images/3.jpg"},
  {name:"Designer Silk", category:"Silk", image:"images/4.jpg"},
  {name: "Floral Silk", category: "Silk", image: "images/5.jpg"},
  {name: "Royal Cotton", category: "Cotton", image: "images/6.jpg"},
  {name: "Premium Linen", category: "Linen", image: "images/7.jpg"},
  {name: "Cotton", category: "Cotton", image: "images/8.jpg"},
  {name: "Royal", category: "Cotton", image: "images/9.jpg"},
  {name: "Silk", category: "Silk", image: "images/10.jpg"},
  {name: "Royal ", category: "Cotton", image: "images/11.jpg"},
  {name: "Cotton", category: "Silk", image: "images/12.jpg"},
  {name: "Flower", category: "Cotton", image: "images/13.jpg"},
  {name: "Silk", category: "Cotton", image: "images/14.jpg"},
  {name: "Floral", category: "Silk", image: "images/15.jpg"},
  {name: "Royal", category: "Cotton", image: "images/16.jpg"},
  {name: "Cotton", category: "Silk", image: "images/17.jpg"},
  {name: "Royal Cotton", category: "Cotton", image: "images/18.jpg"},
  {name: "Royal Cotton", category: "Cotton", image: "images/19.jpg"},
  {name: "Royal Cotton", category: "Cotton", image: "images/20.jpg"},
  {name: "Royal Cotton", category: "Linen", image: "images/21.jpg"},
  {name: "Royal Cotton", category: "Cotton", image: "images/22.jpg"}
];

function toggleDropdown(){
  document.querySelector(".dropdown").classList.toggle("active");
}

function loadDesigns(){
  const checked = [...document.querySelectorAll(".category:checked")]
                  .map(c => c.value);

  const container = document.getElementById("designContainer");
  container.innerHTML = "";

  designs.forEach(d=>{
    if(checked.length===0 || checked.includes(d.category)){
      container.innerHTML += `
        <div class="card">
          <img src="${d.image}" onclick="openModal('${d.image}')">
          <div class="card-content">
            <h3>${d.name}</h3>
            <p>${d.category}</p>
            <a class="btn" 
            href="https://wa.me/91704969312?text=I want to buy ${d.name}"
            target="_blank">Buy via WhatsApp</a>
          </div>
        </div>
      `;
    }
  });
}

function openModal(src){
  document.getElementById("modalImg").src = src;
  document.getElementById("modal").style.display="flex";
}

function closeModal(){
  document.getElementById("modal").style.display="none";
}

window.onload = loadDesigns;
