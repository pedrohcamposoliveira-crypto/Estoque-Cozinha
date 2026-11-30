$(document).ready(function () {
    $("#cadastrar-categoria").click(function () {
        const nomeCategoria = $("#nome-categoria").val().trim();
        const descricao = $("#descricao-categoria").val().trim();

        if (!nomeCategoria || !descricao) {
            Swal.fire({
                icon: "error",
                title: "Erro",
                text: "Preencha o nome e a descricao da categoria."
            });
            return false;
        }

        $.ajax({
            type: "POST",
            url: "../api/cadastro_categoria",
            data: {
                nome_categoria: nomeCategoria,
                Descricao: descricao
            },
            headers: {
                Accept: "application/json"
            },
            success: function (response) {
                if (response.erro === "n") {
                    Swal.fire({
                        icon: "success",
                        title: "Sucesso",
                        text: "Categoria cadastrada com sucesso."
                    });
                    $("#nome-categoria").val("");
                    $("#descricao-categoria").val("");
                } else {
                    Swal.fire({
                        icon: "error",
                        title: "Erro",
                        text: response.message || "Ocorreu um erro ao cadastrar a categoria."
                    });
                }
            },
            error: function (xhr) {
                const resposta = xhr.responseJSON;
                const primeiraMensagem = resposta?.errors ? Object.values(resposta.errors).flat()[0] : null;

                Swal.fire({
                    icon: "error",
                    title: "Erro",
                    text: primeiraMensagem || resposta?.message || "Ocorreu um erro ao cadastrar a categoria."
                });
            }
        });
    });
});
