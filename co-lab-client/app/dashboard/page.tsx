"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { apiFetch } from "@/utils/api";

export default function DashboardPage() {
    const [user, setUser] = useState<any>(null);
    const [teams, setTeams] = useState<any[]>([]);
    const [allUsers, setAllUsers] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        const loadDashboard = async () => {
            const userData = await apiFetch("/me");
            if (!userData.success) {
                router.push("/login");
                return;
            }
            setUser(userData.user);

            const [teamsData, usersData] = await Promise.all([
                apiFetch("/teams"),
                apiFetch("/all-users")
            ]);

            setTeams(Array.isArray(teamsData) ? teamsData : []);
            setAllUsers(Array.isArray(usersData) ? usersData : []);
            setLoading(false);
        };

        loadDashboard();
    }, []);

    const handleLogout = async () => {
        await apiFetch("/logout", { method: "POST" });
        router.push("/login");
    };

    if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

    return (
        <div className="min-h-screen bg-base-200">
            {/* Navbar */}
            <div className="navbar bg-base-100 shadow-md px-8">
                <div className="flex-1">
                    <a className="text-xl font-bold font-mono">DEADSEC // CO-LAB</a>
                </div>
                <div className="flex-none gap-4">
                    <span className="text-sm opacity-70">Welcome, <strong>{user?.name}</strong></span>
                    <button onClick={handleLogout} className="btn btn-ghost btn-sm">Logout</button>
                </div>
            </div>

            <main className="max-w-6xl mx-auto p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Teams List */}
                <div className="md:col-span-2 space-y-6">
                    <div className="flex justify-between items-center">
                        <h2 className="text-2xl font-bold">Your Teams</h2>
                        <button className="btn btn-primary btn-sm">+ New Team</button>
                    </div>

                    {teams.length === 0 ? (
                        <div className="bg-base-100 p-12 rounded-2xl text-center opacity-50 border-2 border-dashed border-base-content/10">
                            No teams joined yet.
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 gap-4">
                            {teams.map((team: any) => (
                                <div key={team.id} className="card bg-base-100 shadow-sm hover:shadow-md transition-shadow">
                                    <div className="card-body p-6 flex-row items-center justify-between">
                                        <div>
                                            <h3 className="text-lg font-bold">{team.name}</h3>
                                            <p className="text-sm opacity-60">{team.members?.length || 0} members</p>
                                        </div>
                                        <button className="btn btn-outline btn-sm">Open Workspace</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Users List */}
                <div className="space-y-6">
                    <h2 className="text-2xl font-bold">Available Freelancers</h2>
                    <div className="card bg-base-100 shadow-sm overflow-hidden">
                        <div className="divide-y divide-base-content/5">
                            {allUsers.length === 0 ? (
                                <div className="p-4 text-center opacity-50">No other users found.</div>
                            ) : (
                                allUsers.map((u: any) => (
                                    <div key={u.id} className="p-4 flex items-center justify-between hover:bg-base-content/5 transition-colors">
                                        <div>
                                            <div className="font-semibold text-sm">{u.name}</div>
                                            <div className="text-xs opacity-50">{u.email}</div>
                                        </div>
                                        <button className="btn btn-circle btn-ghost btn-xs">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
                                        </button>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
