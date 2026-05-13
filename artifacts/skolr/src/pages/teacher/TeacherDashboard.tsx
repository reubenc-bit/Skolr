import React from 'react';
import { PortalLayout } from '@/components/layout/PortalLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function TeacherDashboard() {
  return (
    <PortalLayout role="teacher">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Teacher Dashboard</h1>
          <p className="text-gray-500 mt-1">Welcome back, manage your classes here.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="col-span-2">
            <CardHeader>
              <CardTitle>Today's Schedule</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-500 text-sm">No classes scheduled for today.</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="text-sm text-emerald-600 font-medium cursor-pointer hover:underline">Message Parents</div>
              <div className="text-sm text-emerald-600 font-medium cursor-pointer hover:underline">New Announcement</div>
            </CardContent>
          </Card>
        </div>
      </div>
    </PortalLayout>
  );
}
