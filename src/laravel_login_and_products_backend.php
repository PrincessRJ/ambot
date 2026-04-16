<?php

// ============================================================
// 1. FORM REQUEST (Validation)
// File: app/Http/Requests/LoginRequest.php
// Generate: php artisan make:request LoginRequest
// ============================================================

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class LoginRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'email'    => ['required', 'string', 'email'],
            'password' => ['required', 'string'],
        ];
    }

    public function messages(): array
    {
        return [
            'email.required'    => 'Email address is required.',
            'email.email'       => 'Please enter a valid email address.',
            'password.required' => 'Password is required.',
        ];
    }
}


// ============================================================
// 2. LOGIN CONTROLLER
// File: app/Http/Controllers/Auth/LoginController.php
// Generate: php artisan make:controller Auth/LoginController
// ============================================================

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\LoginRequest;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\ValidationException;

class LoginController extends Controller
{
    /**
     * Handle a login request.
     *
     * POST /api/login
     */
    public function login(LoginRequest $request): JsonResponse
    {
        // Attempt authentication
        if (!Auth::attempt($request->only('email', 'password'))) {
            throw ValidationException::withMessages([
                'email' => ['The provided credentials are incorrect.'],
            ]);
        }

        $user = Auth::user();

        // --- Option A: Sanctum Token (for SPA / mobile) ---
        // $token = $user->createToken('auth_token')->plainTextToken;
        // return response()->json([
        //     'message' => 'Login successful.',
        //     'token'   => $token,
        //     'user'    => [
        //         'id'     => $user->id,
        //         'name'   => $user->name,
        //         'email'  => $user->email,
        //         'mobile' => $user->mobile,
        //     ],
        // ]);

        // --- Option B: Session-based (default for Inertia/Blade SPA) ---
        $request->session()->regenerate();

        return response()->json([
            'message' => 'Login successful.',
            'user'    => [
                'id'     => $user->id,
                'name'   => $user->name,
                'email'  => $user->email,
                'mobile' => $user->mobile,
            ],
        ]);
    }

    /**
     * Handle a logout request.
     *
     * POST /api/logout
     */
    public function logout(): JsonResponse
    {
        // --- Token logout (Sanctum) ---
        // Auth::user()->currentAccessToken()->delete();

        // --- Session logout ---
        Auth::logout();
        request()->session()->invalidate();
        request()->session()->regenerateToken();

        return response()->json(['message' => 'Logged out successfully.']);
    }
}


// ============================================================
// 3. ROUTES
// File: routes/api.php
// ============================================================

use App\Http\Controllers\Auth\LoginController;
use App\Http\Controllers\Auth\RegisterController;
use Illuminate\Support\Facades\Route;

// Auth routes (public)
Route::post('/register', [RegisterController::class, 'register']);
Route::post('/login',    [LoginController::class,   'login']);
Route::post('/logout',   [LoginController::class,   'logout'])->middleware('auth:sanctum');

// Protected routes example
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/user', fn(\Illuminate\Http\Request $r) => $r->user());
    // Add your protected routes here
});


// ============================================================
// 4. FORGOT PASSWORD (optional but recommended)
// File: app/Http/Controllers/Auth/ForgotPasswordController.php
// Generate: php artisan make:controller Auth/ForgotPasswordController
// ============================================================

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Password;

class ForgotPasswordController extends Controller
{
    /**
     * POST /api/forgot-password
     */
    public function sendResetLink(Request $request): JsonResponse
    {
        $request->validate(['email' => ['required', 'email']]);

        $status = Password::sendResetLink($request->only('email'));

        if ($status === Password::RESET_LINK_SENT) {
            return response()->json(['message' => 'Password reset link sent to your email.']);
        }

        return response()->json(['message' => __($status)], 422);
    }
}

// Add route:
// Route::post('/forgot-password', [ForgotPasswordController::class, 'sendResetLink']);


// ============================================================
// 5. PRODUCTS API (for Homepage)
// File: app/Http/Controllers/ProductController.php
// Generate: php artisan make:controller ProductController
// ============================================================

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ProductController extends Controller
{
    /** GET /api/products?section=featured&limit=4 */
    public function index(Request $request): JsonResponse
    {
        $query = Product::query();

        if ($request->section === 'best_seller') {
            $query->where('is_best_seller', true);
        } elseif ($request->section === 'featured') {
            $query->where('is_featured', true);
        }

        $products = $query
            ->orderBy('created_at', 'desc')
            ->limit($request->get('limit', 12))
            ->get(['id', 'name', 'price', 'image_url', 'slug']);

        return response()->json(['data' => $products]);
    }
}

// Routes to add:
// Route::get('/products', [ProductController::class, 'index']);
// Route::get('/products/hero', [ProductController::class, 'hero']);


// ============================================================
// 6. PRODUCTS MIGRATION (if not yet created)
// File: database/migrations/xxxx_create_products_table.php
// Generate: php artisan make:migration create_products_table
// ============================================================

// Schema::create('products', function (Blueprint $table) {
//     $table->id();
//     $table->string('name');
//     $table->string('slug')->unique();
//     $table->decimal('price', 10, 2);
//     $table->string('image_url')->nullable();
//     $table->boolean('is_featured')->default(false);
//     $table->boolean('is_best_seller')->default(false);
//     $table->boolean('is_hero')->default(false);
//     $table->integer('stock')->default(0);
//     $table->timestamps();
// });

// Run: php artisan migrate