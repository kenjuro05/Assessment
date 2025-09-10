<?php

use Illuminate\Support\Facades\Route;
use Illuminate\Http\Request;
use App\Http\Controllers\NameController;


Route::get('/', function () {
    return view('welcome'); // or return "Hello World";
});
Route::get('/names',[NameController::class, 'index']);
Route::post('/create-name',[NameController::class, 'store']);