function checkform(el){
let namepet = el.namepet.value;
let nameowner = el.nameowner.value;
let surnameowner = el.surnameowner.value;
let agepet = el.agepet.value;
let typepet = el.typepet.value;
let descriptionpet = el.descriptionpet.value;
let numberowner = el.numberowner.value;
let fail = "";
if(namepet == "" || nameowner == "" || surnameowner == "" || agepet == "" || typepet == "" || descriptionpet == "" || numberowner == ""){
    fail = "Заполните все поля";
}
if(fail !=""){
    document.getElementById('error').innerHTML=fail;
}else {
    alert("Всё ок!");
    window.location = '/veterinarnaya/#about';
}
}