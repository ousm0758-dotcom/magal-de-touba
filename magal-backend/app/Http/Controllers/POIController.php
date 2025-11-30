<?php
namespace App\Http\Controllers;
use App\Models\POI;

class POIController extends Controller
{
    public function index() {
        return POI::all();
    }
}
