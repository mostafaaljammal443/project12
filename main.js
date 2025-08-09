const menubtn = document.getElementById("menubtn");
const sideNav = document.getElementById("sideNav");
const menu=document.getElementById("menu");
menubtn.onclick = function () {
    // style hyde bel css enta btte7akam fiha btsir mn hon
    if (sideNav.style.right === "-250px") {
        sideNav.style.right = "0";
        menu.src="Barber_Shop_img/close.png";
    } else {
        sideNav.style.right = "-250px";
          menu.src="Barber_Shop_img/menu.png";
    }
};

