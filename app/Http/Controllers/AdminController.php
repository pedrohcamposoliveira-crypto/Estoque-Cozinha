<?php

namespace App\Http\Controllers;

use App\Models\Admin;
use App\Models\AdminToken;
use Carbon\Carbon;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;
use Illuminate\View\View;

class AdminController extends Controller
{
    public function cadastro(): View
    {
        return view('cadastro_admin');
    }

    public function salvarCadastro(Request $request): RedirectResponse
    {
        $dados = $request->validate([
            'nome' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'email', 'max:255', 'unique:admin,email'],
            'senha' => ['required', 'string', 'min:8', 'confirmed'],
            'cpf' => ['required', 'string', 'max:14', 'unique:admin,cpf'],
            'NIF' => ['required', 'string', 'unique:admin,NIF'],
        ]);

        Admin::create([
            'nome' => $dados['nome'],
            'email' => $dados['email'],
            'senha' => Hash::make($dados['senha']),
            'cpf' => $dados['cpf'],
            'NIF' => $dados['NIF'],
        ]);

        return redirect()
            ->route('tela_cadastro_admin')
            ->with('sucesso', 'Administrador cadastrado com sucesso.');
    }

    public function cadastro_usuario(Request $request)
    {
        $dadosJson = json_decode($request->getContent(), true);
        $dados = is_array($dadosJson) ? $dadosJson : $request->all();

        $dados = Validator::make($dados, [
            'nome' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:admin,email',
            'senha' => 'required|string|min:8',
            'cpf' => 'required|string|max:14|unique:admin,cpf',
            'NIF' => 'required|string|unique:admin,NIF',
        ])->validate();

        try {
            $admin = new Admin;
            $admin->nome = $dados['nome'];
            $admin->email = $dados['email'];
            $admin->senha = Hash::make($dados['senha']);
            $admin->cpf = $dados['cpf'];
            $admin->NIF = $dados['NIF'];
            $admin->save();

            return response()->json(['message' => 'Admin cadastrado com sucesso!', 'erro' => 'n'], 201);
        } catch (\Throwable $th) {
            return response()->json([
                'message' => 'Erro ao cadastrar admin!',
                'erro' => 's',
                'msg_erro' => $th->getMessage(),
            ], 500);
        }
    }

    public function ver_usuario(Request $request)
    {
        $request->validate([
            'id' => 'required|integer|exists:admin,id',
        ]);

        $admin = Admin::select('id', 'nome', 'email', 'cpf', 'NIF')->find($request->input('id'));

        return response()->json(['admin' => $admin, 'erro' => 'n'], 200);
    }

    public function listar_usuarios(Request $request)
    {
        $admins = Admin::select('id', 'nome', 'email', 'cpf', 'NIF')->get();

        return response()->json(['admins' => $admins], 200);
    }

    public function listar_usuarios_simples(Request $request)
    {
        $admins = Admin::select('id', 'nome', 'email')->get();

        return response()->json(['admins' => $admins], 200);
    }

    public function alterar_usuario(Request $request)
    {
        $request->validate([
            'id' => 'required|integer|exists:admin,id',
        ]);

        $admin = Admin::findOrFail($request->input('id'));

        $dados = $request->validate([
            'nome' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:admin,email,'.$admin->id,
            'senha' => 'required|string|min:8',
        ]);

        try {
            $admin->nome = $dados['nome'];
            $admin->email = $dados['email'];
            $admin->senha = Hash::make($dados['senha']);
            $admin->save();

            return response()->json(['message' => 'Admin alterado com sucesso!', 'erro' => 'n'], 200);
        } catch (\Throwable $th) {
            return response()->json([
                'message' => 'Erro ao alterar admin!',
                'erro' => 's',
                'msg_erro' => $th->getMessage(),
            ], 500);
        }
    }

    public function deletar_usuario(Request $request)
    {
        $request->validate([
            'id' => 'required|integer|exists:admin,id',
        ]);

        try {
            $admin = Admin::findOrFail($request->input('id'));
            $admin->delete();

            return response()->json(['message' => 'Admin deletado com sucesso!', 'erro' => 'n'], 200);
        } catch (\Throwable $th) {
            return response()->json([
                'message' => 'Erro ao deletar admin!',
                'erro' => 's',
                'msg_erro' => $th->getMessage(),
            ], 500);
        }
    }

    public function login(Request $request)
    {
        $dados = $request->validate([
            'email' => 'required|string|email',
            'senha' => 'required|string',
        ]);

        $admin = Admin::where('email', $dados['email'])->first();

        if (! $admin || ! Hash::check($dados['senha'], $admin->senha)) {
            return response()->json(['message' => 'Email ou senha incorretos!', 'erro' => 's'], 401);
        }

        $adminToken = new AdminToken;
        $adminToken->admin_id = $admin->id;
        $adminToken->token = Hash::make($admin->id.$admin->email.Carbon::now());
        $adminToken->valido_ate = Carbon::now()->addDays(7);
        $adminToken->save();

        return response()->json([
            'message' => 'Login de admin realizado com sucesso!',
            'erro' => 'n',
            'token' => $adminToken->token,
            'admin_id' => $admin->id,
        ], 200);
    }

    public function logout(Request $request)
    {
        $dados = $request->validate([
            'id' => 'required|integer|exists:admin_token,id',
        ]);

        $adminToken = AdminToken::findOrFail($dados['id']);
        $adminToken->delete();

        return response()->json(['message' => 'Logout de admin realizado com sucesso!', 'erro' => 'n'], 200);
    }
}
