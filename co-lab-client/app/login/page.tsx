"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { apiFetch } from "@/utils/api";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const router = useRouter();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        
        try {
            const data = await apiFetch("/login", {
                method: "POST",
                body: JSON.stringify({ email, password }),
            });

            if (data.success) {
                router.push("/dashboard");
            } else {
                setError(data.msg || "Login failed");
            }
        } catch (err) {
            setError("Something went wrong. Please try again.");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-base-300">
            <div className="card w-96 bg-base-100 shadow-xl border border-primary/20">
                <div className="card-body">
                    <h2 className="card-title text-2xl font-bold justify-center mb-4">Deadsec Login</h2>
                    {error && <div className="alert alert-error text-sm rounded-lg mb-4">{error}</div>}
                    <form onSubmit={handleLogin} className="space-y-4">
                        <div className="form-control">
                            <label className="label"><span className="label-text">Email</span></label>
                            <input 
                                type="email" 
                                placeholder="email@example.com" 
                                className="input input-bordered w-full" 
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required 
                            />
                        </div>
                        <div className="form-control">
                            <label className="label"><span className="label-text">Password</span></label>
                            <input 
                                type="password" 
                                placeholder="••••••••" 
                                className="input input-bordered w-full" 
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required 
                            />
                        </div>
                        <div className="pt-4">
                            <button type="submit" className="btn btn-primary w-full">Sign In</button>
                        </div>
                    </form>
                    <div className="text-center mt-4 text-sm opacity-70">
                        Don't have an account? <a href="/register" className="link link-primary">Register</a>
                    </div>
                </div>
            </div>
        </div>
    );
}
