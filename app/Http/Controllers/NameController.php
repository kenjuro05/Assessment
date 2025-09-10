<?php

namespace App\Http\Controllers;
use App\Models\Names;
use Illuminate\Http\Request;

class NameController extends Controller
{
    public function index(){
        $names = Names::all();
        return response()->json(['success' => true,'message'=>'Fetch all Names','data'=>$names],200);
    }

    public function store(Request $request){
        $validatedData = $request->validate([
            'first_name'=> 'required|string',
            'last_name'=> 'required|string'
        ]);

        $name = Names::create($validatedData);

        return response()->json(['success' => true,'message'=>'Created Successfuly','data'=>$name],200);
    }
}
