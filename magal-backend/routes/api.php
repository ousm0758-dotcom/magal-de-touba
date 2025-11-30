<?php
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\PilgrimController;
use App\Http\Controllers\ScheduleController;
use App\Http\Controllers\NotificationController;
use App\Http\Controllers\POIController;

Route::get('schedules', [ScheduleController::class, 'index']);
Route::get('notifications', [NotificationController::class, 'index']);
Route::get('pois', [POIController::class, 'index']);
Route::get('pilgrims', [PilgrimController::class, 'index']);
Route::post('pilgrims', [PilgrimController::class, 'store']);
