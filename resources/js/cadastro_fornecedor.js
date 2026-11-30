$(document).ready(function(){

    $("#cadastrar-fornecedor").click(function(){

        if($("#nome-fornecedor").val() == "" || $("#email-fornecedor").val() == "" ||
        $("#telefone-fornecedor").val() == "" || $("#cnpj-fornecedor").val() == "" ||
        $("#endereco-fornecedor").val() == ""){
            Swal.fire({
                icon: 'error',
                title: 'Erro',
                text: 'Por favor, preencha todos os campos.'
            });
            return false;
        }

        let formData = new FormData();
        formData.append("nome", $("#nome-fornecedor").val());
        formData.append("email", $("#email-fornecedor").val());
        formData.append("telefone", $("#telefone-fornecedor").val().replace(/\D/g, ""));
        formData.append("CNPJ", $("#cnpj-fornecedor").val().replace(/\D/g, ""));
        formData.append("endere\u00e7o", $("#endereco-fornecedor").val());

        $.ajax({
            type: "POST",
            url: "../api/cadastro_fornecedor",
            data: formData,
            processData: false,
            contentType: false,
            success: function (response) {
                console.log(response);
                if(response.erro == 'n'){
                    Swal.fire({
                        icon: 'success',
                        title: 'Sucesso',
                        text: 'Fornecedor cadastrado com sucesso.'
                    });
                }else{
                    Swal.fire({
                        icon: 'error',
                        title: 'Erro',
                        text: response.message || 'Ocorreu um erro ao cadastrar o fornecedor.'
                    });
                }
            },
            error: function () {
                Swal.fire({
                    icon: 'error',
                    title: 'Erro',
                    text: 'Ocorreu um erro ao cadastrar o fornecedor.'
                });
            }
        });
    });
});
