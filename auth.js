function login(){
  const user = document.getElementById("user").value.trim();
  if(!user) return alert("Pseudo requis");
  localStorage.setItem("user", user);
  location.href="salons.html";
}

function register(){
  const user = document.getElementById("user").value.trim();
  if(!user) return alert("Pseudo requis");
  localStorage.setItem("user", user);
  location.href="salons.html";
}

function logout(){
  localStorage.removeItem("user");
  location.href="login.html";
}

function changeRoom(){
  const room = prompt("Nom du salon") || "general";
  localStorage.setItem("room", room);
  location.reload();
}