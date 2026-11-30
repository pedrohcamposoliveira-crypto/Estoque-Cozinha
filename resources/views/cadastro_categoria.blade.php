<div>
    <!-- Simplicity is the essence of happiness. - Cedric Bledsoe -->
</div>
@extends('Layout.cadastros')

@section('title', 'Cadastro de Categoria')

@section('content')
    <header class="estoque-navbar">
        <h1 class="estoque-navbar-title">
            <span>Cadastro</span> de Categoria
        </h1>
    </header>

    <main class="container-fluid py-4 py-md-5">
        <div class="row justify-content-center">
            <section class="col-12 col-md-8 col-lg-6" aria-label="Formulário de cadastro de categoria">
                <div class="card border-0 rounded-3 shadow-lg p-3 p-md-4">
                    <div class="card-body">
                        <div class="row g-3">
                            <div class="col-12">
                                <label for="nome-categoria" class="form-label small fw-semibold">Nome da categoria</label>
                                <input id="nome-categoria" class="form-control" type="text"
                                    placeholder="Insira o nome da categoria" maxlength="255">
                            </div>

                            <div class="col-12">
                                <label for="descricao-categoria" class="form-label small fw-semibold">Descrição</label>
                                <textarea id="descricao-categoria" class="form-control" rows="3"
                                    placeholder="Descreva a categoria" maxlength="255"></textarea>
                            </div>

                            <div class="col-12 pt-2">
                                <button id="cadastrar-categoria" class="btn btn-danger w-100 fw-semibold py-3" type="button"
                                    style="background-color: #E40520; border-color: #E40520;">
                                    Cadastrar categoria <i class="bi bi-arrow-right ms-1" aria-hidden="true"></i>
                                </button>
                            </div>

                            <div class="col-12 text-center">
                                <a href="{{ route('tela_produto') }}">Voltar ao cadastro de produto</a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    </main>
    @vite('resources/js/cadastro_categoria.js')
@endsection
