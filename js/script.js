const itens_list = document.querySelectorAll(".item");
const prev_button = document.getElementById("prev");
const next_button = document.getElementById("next");

const count_item = itens_list.length;
let active_item = 0;

prev_button.onclick = () => {
    itens_list[active_item].classList.remove("active");

    active_item = active_item <= 0 ? count_item - 1 : active_item - 1;

    itens_list[active_item].classList.add("active");
};

next_button.onclick = () => {
    itens_list[active_item].classList.remove("active");

    active_item = active_item >= count_item - 1 ? 0 : active_item + 1;

    itens_list[active_item].classList.add("active");
};