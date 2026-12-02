<?php

namespace App\Http\Controllers;

use App\Models\estoque;
use Illuminate\Http\Request;
use Illuminate\View\View;

class EstoqueController extends Controller
{
    public function estoque(): View
    {
        return view('estoque');
    }

    public function ver_estoque(Request $request): View
    {
        $dados = estoque::select('produto.categoria_id', 'produto.fornecedor_id', 'produto.nome as nome_produto', 'produto.numero_nota as numero_nota', 'produto.quantidade_entrando as quantidade_entrando', 'produto.quantidade_minima as quantidade_minima', 'produto.data_validade as data_validade', 'produto.data_fornecimento as data_fornecimento', 'produto.descricao as descricao')
            ->join('produto', 'estoque.produto_id', '=', 'produto.id')
            ->join('categoria', 'produto.categoria_id', '=', 'categoria.id')
            ->join('fornecedor', 'produto.fornecedor_id', '=', 'fornecedor.id')
            ->get();

        return view('estoque', [
            'dados' => $dados,
        ]);
    }
}
