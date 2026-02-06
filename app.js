function showInfo() {
  let ism = document.getElementById("ism").value;
  let familiya = document.getElementById("familiya").value;
  let otasi = document.getElementById("otasi").value;

  document.getElementById("result").innerText =
    ism + " " + familiya + " " + otasi;
}