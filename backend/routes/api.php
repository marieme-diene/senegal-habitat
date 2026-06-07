<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\BienController;
use App\Http\Controllers\FavoriController;
use App\Http\Controllers\MessageController;
use App\Http\Controllers\VisiteController;
use App\Http\Controllers\AdminController;

// Publiques
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login',    [AuthController::class, 'login']);
Route::get('/biens',     [BienController::class, 'index']);
Route::get('/biens/{id}',[BienController::class, 'show']);

// Protegees
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me',      [AuthController::class, 'me']);

    // Biens
    Route::post('/biens',        [BienController::class, 'store']);
    Route::put('/biens/{id}',    [BienController::class, 'update']);
    Route::delete('/biens/{id}', [BienController::class, 'destroy']);

    // Favoris
    Route::get('/favoris',       [FavoriController::class, 'index']);
    Route::post('/favoris/{id}', [FavoriController::class, 'add']);
    Route::delete('/favoris/{id}',[FavoriController::class,'remove']);

    // Messages
    Route::get('/messages',          [MessageController::class, 'index']);
    Route::post('/messages',         [MessageController::class, 'store']);
    Route::post('/messages/{id}/reply',[MessageController::class,'reply']);

    // Visites
    Route::get('/visites',      [VisiteController::class, 'index']);
    Route::post('/visites',     [VisiteController::class, 'store']);
    Route::put('/visites/{id}', [VisiteController::class, 'update']);

    // Admin
    Route::middleware('role:admin')->prefix('admin')->group(function () {
        Route::get('/stats',               [AdminController::class, 'stats']);
        Route::get('/users',               [AdminController::class, 'users']);
        Route::put('/users/{id}',          [AdminController::class, 'updateUser']);
        Route::delete('/users/{id}',       [AdminController::class, 'deleteUser']);
        Route::patch('/biens/{id}/valider',[AdminController::class, 'validerBien']);
        Route::patch('/biens/{id}/refuser',[AdminController::class, 'refuserBien']);
    });
});
