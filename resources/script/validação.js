const name = document.querySelector("#name")
const email = document.querySelector("#email")
const senha = document.querySelector("#senha")

function validacao(nome,email,senha){
    if(nome === null || nome === "" || nome === Number){
        alert("O campo não pode ser deixado em branco ou conter números")
    }
    if(email === null || email === "" || !email.includes("@")){
        alert("Seu email não pode estar em branco ou sendo um email inválido")
    }
    if(senha > 8 ){
        alert("A senha não pode ultrapasar 8 digitos")
    }
    
}