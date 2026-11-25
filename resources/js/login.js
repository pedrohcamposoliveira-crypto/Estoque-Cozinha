$(document).ready(function () {
    $("#btnentrar").click(function () {
        if ($("#email").val() == "" || $("#senha").val() == "") {
            Swal.fire({
                icon: "error",
                title: "Oops...",
                text: "Preencha todos os campos!",
            });
            return;
        }

        var letras = $("#senha").val().length;
        console.log(letras);
        if (letras < 8) {
            Swal.fire({
                icon: "error",
                title: "Oops...",
                text: "A senha deve ter pelo menos 8 caracteres!",
            });
            return;
        }
        $.ajax({
            url: "./api/login_usuario",
            type: "POST",
            data: {
                email: $("#email").val(),
                senha: $("#senha").val(),
            },
            success: function (response) {
                console.log(response);
                if (response.erro == "n") {

                    $.cookie("token", response.token, {
                        expires: 7,
                        path: "/",
                    });
                    $.cookie("usuario_id", response.usuario_id, {
                        expires: 7,
                        path: "/",
                    });
                    setTimeout(function () {
                        window.location.href = "../estoque";
                    }, 2500);
                } else {    
                    Swal.fire({
                        icon: "error",
                        title: "Oops...",
                        text: "Email ou senha incorretos!",
                    });
                }
            },
            error: function () {
                Swal.fire({
                    icon: "error",
                    title: "Oops...",
                    text: "Ocorreu um erro ao processar a solicitação!",
                });
            },
        });   
     });
});