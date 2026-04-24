"use client"

import { motion } from "framer-motion"
import { User, Mail, Calendar, Settings, Bell, Shield, LogOut } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { Label } from "@/components/ui/Label"

export default function ProfilePage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Profile Settings</h1>
        <p className="text-muted-foreground mt-1">Manage your account settings and preferences.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1 space-y-1 py-1">
          <Button variant="secondary" className="w-full justify-start">
            <User className="mr-2 h-4 w-4" />
            General
          </Button>
          <Button variant="ghost" className="w-full justify-start" disabled>
            <Bell className="mr-2 h-4 w-4" />
            Notifications
          </Button>
          <Button variant="ghost" className="w-full justify-start" disabled>
            <Shield className="mr-2 h-4 w-4" />
            Security
          </Button>
        </div>

        <div className="md:col-span-3 space-y-6">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
            <Card className="bg-card">
              <CardHeader>
                <CardTitle>Public Profile</CardTitle>
                <CardDescription>This is how others will see you on the platform.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center gap-6">
                  <div className="h-24 w-24 rounded-full bg-primary/10 flex items-center justify-center text-primary text-2xl font-bold">
                    JP
                  </div>
                  <Button variant="outline">Change Avatar</Button>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="first-name">First name</Label>
                    <Input id="first-name" defaultValue="John" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="last-name">Last name</Label>
                    <Input id="last-name" defaultValue="Patrick" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <div className="flex relative">
                    <Mail className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input id="email" defaultValue="john.patrick@example.com" className="pl-10 text-muted-foreground" readOnly />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="target-year">Target GATE Year</Label>
                  <div className="flex relative">
                    <Calendar className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                    <select 
                      id="target-year"
                      defaultValue="2025"
                      className="flex h-10 w-full rounded-md border border-[var(--border)] bg-transparent px-3 py-2 pl-10 text-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--primary)]"
                    >
                      <option value="2025" className="bg-background">2025</option>
                      <option value="2026" className="bg-background">2026</option>
                      <option value="2027" className="bg-background">2027</option>
                    </select>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="justify-end border-t border-border/50 pt-6">
                <Button>Save Changes</Button>
              </CardFooter>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.1 }}>
            <Card className="bg-card border-error/20">
              <CardHeader>
                <CardTitle className="text-error">Danger Zone</CardTitle>
                <CardDescription>Permanent actions regarding your account.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 border border-error/50 rounded-lg bg-error/5 gap-4">
                  <div>
                    <h4 className="font-medium text-error">Delete Account</h4>
                    <p className="text-sm text-muted-foreground mt-1">
                      Permanently remove your personal data and progress.
                    </p>
                  </div>
                  <Button variant="outline" className="border-error text-error hover:bg-error hover:text-white shrink-0">
                    Delete Account
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
