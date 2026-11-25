$(document).ready(function() {

    $("cadastrar").click(function() {

        if($("#nome").val() == "" || $("#email").val() == "" || $("#senha").val() == "") {
            Swal.fire({
                icon: "error",
                title: "Erro",
                text: "Preencha todos os campos!",
            });
            return false;
        }
        
    });
        $.ajax({
            type:"method",
            url:"url",
            data:{
                nome: $("#nome").val(),
                email: $("#email").val(),
                senha: $("#senha").val(),
                NIF: $("#NIF").val(),
                CPF: $("#CPF").val(),
                Cargo: $("#Cargo").val()
            },
            success: function(response) {
                if (response.erro == "n") {
                    Swal.fire({
                        icon: "success",
                        title: "Sucesso",
                        text: "Funcionário cadastrado com sucesso!",
                    });
                } else {
                    Swal.fire({
                        icon: "error",
                        title: "Erro",
                        text: "Erro ao cadastrar funcionário!",
                    });
                }
            }
        });


});