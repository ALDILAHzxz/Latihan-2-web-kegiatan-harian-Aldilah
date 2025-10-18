var form = document.getElementById("itemForm");
var inputKegiatan = document.getElementById("itemInput");
var daftarKegiatan = document.getElementById("daftar");
var pesanError = document.getElementById("errorMessage");

form.addEventListener("submit", function (event) {
  
  event.preventDefault();
  console.log("Form berhasil disubmit!");
  var isiInput = inputKegiatan.value;

  if (isiInput.trim() === "") {
    console.log("Inputnya ternyata kosong.");
    pesanError.textContent = "Kegiatan tidak boleh kosong!";
    inputKegiatan.className = "invalid";
} 

  else {
    console.log("Input ada isinya: ", isiInput);
    pesanError.textContent = "";
    inputKegiatan.className = "valid";
    var itemBaru = document.createElement("li");
    itemBaru.textContent = isiInput;
    daftarKegiatan.appendChild(itemBaru);
    inputKegiatan.value = "";

    setTimeout(function() {
      inputKegiatan.className = "";
    }, 500); 
  }
});