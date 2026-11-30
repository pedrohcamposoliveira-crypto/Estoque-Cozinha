$(document).ready(function () {
    $("#cadastrar-admin").click(function () {
        if (
            $("#nome-admin").val() == "" ||
            $("#email-admin").val() == "" ||
            $("#nif-admin").val() == "" ||
            $("#cpf-admin").val() == "" ||
            $("#senha-admin").val() == "" ||
            $("#confirmar-senha-admin").val() == ""
        ) {
            Swal.fire({
                icon: "error",
                title: "Erro",
                text: "Por favor, preencha todos os campos."
            });
            return false;
        }

        if ($("#senha-admin").val() !== $("#confirmar-senha-admin").val()) {
            Swal.fire({
                icon: "error",
                title: "Erro",
                text: "As senhas nao coincidem."
            });
            return false;
        }

        $.ajax({
            type: "POST",
            url: "../api/cadastro_admin",
            data: {
                nome: $("#nome-admin").val(),
                email: $("#email-admin").val(),
                NIF: $("#nif-admin").val(),
                cpf: $("#cpf-admin").val(),
                senha: $("#senha-admin").val()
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
                        text: "Administrador cadastrado com sucesso."
                    });
                } else {
                    Swal.fire({
                        icon: "error",
                        title: "Erro",
                        text: response.message || "Ocorreu um erro ao cadastrar o administrador."
                    });
                }
            },
            error: function (xhr) {
                Swal.fire({
                    icon: "error",
                    title: "Erro",
                    text: xhr.responseJSON?.message || "Ocorreu um erro ao cadastrar o administrador."
                });
            }
        });
    });
});
