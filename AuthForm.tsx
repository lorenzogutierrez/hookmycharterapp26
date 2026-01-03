'use client';
import { useState } from 'react';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "@firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import RoleSelector from './RoleSelector';
import {ValidationError} from "ajv";

type Props = { mode: 'signup' | 'login' };

export default function AuthForm({ mode }: Props) {
    const [email, setEmail] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [role, setRole] = useState<'angler' | 'guide' | ''>('');
    const [error] = useState<Error | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if (mode === 'signup') {
                const userCred = await createUserWithEmailAndPassword(auth, email, password);
                await setDoc(doc(db, 'users', userCred.user.uid), {
                    email,
                    role
                });
            } else {
                await signInWithEmailAndPassword(auth, email, password);
            }
        } catch (error: unknown) {
            if(!(error instanceof ValidationError)) { throw error; }
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4 w-full max-w-sm">
            <h1 className="text-xl font-semibold">{mode === 'signup' ? 'Sign Up' : 'Login'}</h1>
            <input
                className="w-full px-3 py-2 border rounded"
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
            />
            <input
                className="w-full px-3 py-2 border rounded"
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
            />
            {mode === 'signup' && <RoleSelector role={role} setRole={setRole} />}
            {error && <p className="text-red-500 text-sm">{error.message}</p>}
            <button className="bg-blue-600 text-white px-4 py-2 rounded w-full">
                {mode === 'signup' ? 'Create Account' : 'Log In'}
            </button>
        </form>
    );
}