<?php
namespace App\Http\Controllers;
use Illuminate\Http\Request;
use App\Models\Pilgrim;

class PilgrimController extends Controller
{
    public function index() {
        return Pilgrim::all();
    }

    public function store(Request $request) {
        $validated = $request->validate([
            'name'=>'required',
            'email'=>'required|email|unique:pilgrims',
            'phone'=>'nullable'
        ]);
        return Pilgrim::create($validated);
    }
}
