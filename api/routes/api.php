<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\NameController;

Route::middleware('api')->get('/user', function (Request $request) {
    return $request->user();
});

Route::get('/names', [NameController::class, 'index']);
Route::post('/create-name', [NameController::class, 'store']);
