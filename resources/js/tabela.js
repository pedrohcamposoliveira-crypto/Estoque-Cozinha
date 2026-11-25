$(document).ready(function() {

});

function deleta_Usuario(id_usuario) {
let_usuario_id = $.cookie('usuario_id');
let_token = $.cookie('token');
$.ajax({
    type: "DELETE",
    url: "/api/delete_usuario/",
    data: {
        'usuario_id': id_usuario,
        'token': let_token,
    },
    DataType: "json",
    success: function(response) {
        if (response.error == 'n') {
            Swal.fire({
                icon: 'success',
                title: 'Sucesso!',
                text: 'Usuário deletado com sucesso!'
            )
}