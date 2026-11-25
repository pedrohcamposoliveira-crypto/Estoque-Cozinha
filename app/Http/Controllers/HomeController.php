<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class HomeController extends Controller{
    public function mostrarHome(Request $request){
    $usuario = $request->usuario;
    return view('Home')->with('usuario', $usuario);
    }
}
