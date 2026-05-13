import React from 'react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpen, Users, UserSquare2, ShieldCheck } from 'lucide-react';

export default function Landing() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="bg-white border-b py-4 px-6 md:px-12 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-slate-900 rounded-md flex items-center justify-center">
            <BookOpen className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900">Skolr</span>
        </div>
        <Link href="/login">
          <Button data-testid="button-login-nav">Log in</Button>
        </Link>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center p-6 md:p-12 text-center">
        <div className="max-w-3xl space-y-6">
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900">
            The school in your pocket.
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            A unified school operations platform used daily by parents, teachers, students, and admins.
            Authoritative, approachable, and never noisy.
          </p>
          <div className="pt-4">
            <Link href="/login">
              <Button size="lg" className="text-lg px-8 py-6" data-testid="button-get-started">
                Sign in to your portal
              </Button>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-20 max-w-6xl w-full">
          <Card className="border-t-4 border-t-purple-600 hover:shadow-md transition-shadow">
            <CardHeader>
              <Users className="h-8 w-8 text-purple-600 mb-2" />
              <CardTitle>Parent Portal</CardTitle>
              <CardDescription>Stay connected with your child's progress, schedule, and teachers.</CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-t-4 border-t-emerald-600 hover:shadow-md transition-shadow">
            <CardHeader>
              <BookOpen className="h-8 w-8 text-emerald-600 mb-2" />
              <CardTitle>Teacher Portal</CardTitle>
              <CardDescription>Manage classes, assignments, and communicate with parents easily.</CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-t-4 border-t-orange-500 hover:shadow-md transition-shadow">
            <CardHeader>
              <UserSquare2 className="h-8 w-8 text-orange-500 mb-2" />
              <CardTitle>Student Portal</CardTitle>
              <CardDescription>Access your timetable, reports, and school announcements.</CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-t-4 border-t-blue-600 hover:shadow-md transition-shadow">
            <CardHeader>
              <ShieldCheck className="h-8 w-8 text-blue-600 mb-2" />
              <CardTitle>Admin Portal</CardTitle>
              <CardDescription>Oversee all school operations from a powerful centralized dashboard.</CardDescription>
            </CardHeader>
          </Card>
        </div>
      </main>

      <footer className="bg-slate-900 text-slate-400 py-8 text-center text-sm">
        <p>© {new Date().getFullYear()} Skolr. All rights reserved.</p>
      </footer>
    </div>
  );
}
