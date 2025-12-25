<?php

namespace App\Http\Controllers;

use App\Models\DrawOption;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DrawController extends Controller
{
    public function show() 
    {

        return Inertia::render('Welcome', [
            'drawOptions' => DrawOption::get()
        ]);
    }
}
