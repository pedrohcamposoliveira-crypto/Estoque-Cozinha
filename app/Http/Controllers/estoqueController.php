<?php

namespace App\Http\Controllers;

use App\Models\estoque;
use Illuminate\Http\Request;
use Illuminate\View\View;

class estoqueController extends Controller
{
    public function estoque(): View
    {
        return view('estoque');
    }

    public function ver_estoque(Request $request): View
    {
        $dados = estoque::select('estoque.id', 'produto.Nome as nome_produto', 'estoque.quantidade_atual', 'estoque.quantidade_minima', 'estoque.data_ultima_atualização')->join('produto', 'estoque.produto_id', '=', 'produto.id')
            ->get();

        return view('estoque', [
            'dados' => $dados,
        ]);
    }
}
