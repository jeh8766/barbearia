const modalDeLogin= document.querySelector("#modalDeLogin");
const buttonLogin= document.querySelector("#button-Login");
const fecharModal = document.querySelector("#fecharModalLogin");
const abrirCadastro= document.querySelector("#abrirCadastro");
const modalCadastro= document.querySelector("#modalCadastro")
const fecharModalCadastro= document.querySelector("#fecharModalCadastro")
const fazerLogin=document.querySelector("#fazerLogin")

buttonLogin.onclick = function() {
  modalDeLogin.showModal();
}

fecharModal.onclick = () => {
  modalDeLogin.close();
};

modalDeLogin.addEventListener("click", (e) => {
  if (e.target === modalDeLogin) {
    modalDeLogin.close();
  }
});

abrirCadastro.onclick = function() {
    modalDeLogin.close();
    modalCadastro.showModal();
}

modalCadastro.addEventListener("click", (e) => {
  if (e.target === modalCadastro) {
    modalCadastro.close();
  }
});

fecharModalCadastro.onclick= function(){
  modalCadastro.close();
}

fazerLogin.onclick=function(){
  modalCadastro.close();
  modalDeLogin.showModal();
}

