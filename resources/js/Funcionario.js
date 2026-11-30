$(document).ready(function () {
    $("#cadastrar-usuario").click(function () {
        if (
            $("#nome-usuario").val() == "" ||
            $("#email-usuario").val() == "" ||
            $("#nif-usuario").val() == "" ||
            $("#cpf-usuario").val() == "" ||
            $("#senha-usuario").val() == "" ||
            $("#confirmar-senha-usuario").val() == ""
        ) {
            Swal.fire({
                icon: "error",
                title: "Erro",
                text: "Por favor, preencha todos os campos."
            });
            return false;
        }

        if ($("#senha-usuario").val() !== $("#confirmar-senha-usuario").val()) {
            Swal.fire({
                icon: "error",
                title: "Erro",
                text: "As senhas nao coincidem."
            });
            return false;
        }

        $.ajax({
            type: "POST",
            url: "../api/cadastro_usuario",
            data: {
                nome: $("#nome-usuario").val(),
                email: $("#email-usuario").val(),
                NIF: $("#nif-usuario").val(),
                cpf: $("#cpf-usuario").val(),
                senha: $("#senha-usuario").val()
            },
            headers: {
                Accept: "application/json"
            },
            success: function (response) {
                console.log(response);
                if (response.erro == "n") {
                    Swal.fire({
                        icon: "success",
                        title: "Sucesso",
                        text: "Usuario cadastrado com sucesso."
                    });
                } else {
                    Swal.fire({
                        icon: "error",
                        title: "Erro",
                        text: response.message || "Ocorreu um erro ao cadastrar o usuario."
                    });
                }
            },
            error: function (xhr) {
                Swal.fire({
                    icon: "error",
                    title: "Erro",
                    text: xhr.responseJSON?.message || "Ocorreu um erro ao cadastrar o usuario."
                });
            }
        });
    });
});
