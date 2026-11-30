$(document).ready(function(){

    $.ajax({
        type: "GET",
        url: "../api/listar_fornecedores_simples",
        success: function (response) {
            for(let i = 0; i < response.fornecedores.length; i++){
                $("#fornecedor-produto").append(
                    $("<option>").val(response.fornecedores[i].id).text(response.fornecedores[i].nome)
                );
            }
        }
    });

    $.ajax({
        type: "GET",
        url: "../api/listar_categorias_simples",
        success: function (response) {
            for(let i = 0; i < response.categorias.length; i++){
                $("#categoria-produto").append(
                    $("<option>").val(response.categorias[i].id).text(response.categorias[i].nome_categoria)
                );
            }
        }
    });

    $("#cadastrar-produto").click(function(){

        if($("#nome-produto").val() == "" || $("#fornecedor-produto").val() == "" ||
        $("#categoria-produto").val() == "" || $("#quantidade-entrando").val() == "" ||
        $("#quantidade-minima").val() == "" || $("#fornecimento-dia").val() == "" ||
        $("#fornecimento-mes").val() == "" || $("#fornecimento-ano").val() == "" ||
        $("#validade-dia").val() == "" || $("#validade-mes").val() == "" ||
        $("#validade-ano").val() == "" || $("#numero-nota").val() == ""){
            Swal.fire({
                icon: 'error',
                title: 'Erro',
                text: 'Preencha todos os campos obrigatorios do produto.'
            });
            return false;
        }

        let data_fornecimento = $("#fornecimento-dia").val() + "-" +
            $("#fornecimento-mes").val() + "-" + $("#fornecimento-ano").val();
        let data_validade = $("#validade-dia").val() + "-" +
            $("#validade-mes").val() + "-" + $("#validade-ano").val();

        let formData = new FormData();
        formData.append("categoria_id", $("#categoria-produto").val());
        formData.append("fornecedor_id", $("#fornecedor-produto").val());
        formData.append("Nome", $("#nome-produto").val());
        formData.append("Numero_Nota", $("#numero-nota").val());
        formData.append("Quantidade_entrando", $("#quantidade-entrando").val());
        formData.append("Quantidade_minima", $("#quantidade-minima").val());
        formData.append("Data_fornecimento", data_fornecimento);
        formData.append("data_validade", data_validade);
        formData.append("descricao", $("#descricao-produto").val());

        $.ajax({
            type: "POST",
            url: "../api/cadastro_produto",
            data: formData,
            processData: false,
            contentType: false,
            success: function (response) {
                console.log(response);
                if(response.erro == 'n'){
                    Swal.fire({
                        icon: 'success',
                        title: 'Sucesso',
                        text: 'Produto cadastrado com sucesso.'
                    });
                }else{
                    Swal.fire({
                        icon: 'error',
                        title: 'Erro',
                        text: response.message || 'Ocorreu um erro ao cadastrar o produto.'
                    });
                }
            },
            error: function () {
                Swal.fire({
                    icon: 'error',
                    title: 'Erro',
                    text: 'Ocorreu um erro ao cadastrar o produto.'
                });
            }
        });
    });
});
