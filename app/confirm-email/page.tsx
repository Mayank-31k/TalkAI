'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { toast } from 'sonner'
import { CheckCircle, Mail } from 'lucide-react'

export default function ConfirmEmailPage() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const supabase = createClient()

  const handleResendConfirmation = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const { error } = await supabase.auth.resend({
        type: 'signup',
        email: email,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback`,
        },
      })

      if (error) {
        toast.error(error.message)
      } else {
        toast.success('Confirmation email sent! Please check your inbox.')
        setSent(true)
      }
    } catch (error) {
      toast.error('An unexpected error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 via-pink-50 to-white p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4">
            <Mail className="h-12 w-12 text-purple-600" />
          </div>
          <CardTitle className="text-2xl font-bold">Confirm Your Email</CardTitle>
          <CardDescription>
            You need to verify your email before you can log in
          </CardDescription>
        </CardHeader>
        <CardContent>
          {!sent ? (
            <form onSubmit={handleResendConfirmation} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={loading}
                />
              </div>
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? 'Sending...' : 'Resend Confirmation Email'}
              </Button>
            </form>
          ) : (
            <div className="text-center space-y-4">
              <div className="mx-auto">
                <CheckCircle className="h-16 w-16 text-green-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Email Sent!</h3>
                <p className="text-muted-foreground">
                  Check your inbox for the confirmation email. Click the link to verify your account.
                </p>
              </div>
              <Button 
                variant="outline" 
                onClick={() => setSent(false)}
                className="w-full"
              >
                Send Another Email
              </Button>
            </div>
          )}

          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <h4 className="font-semibold text-blue-900 mb-2">Quick Fix:</h4>
            <p className="text-sm text-blue-800">
              For development, you can disable email confirmation in Supabase:
            </p>
            <ol className="text-sm text-blue-800 mt-2 list-decimal list-inside space-y-1">
              <li>Go to Supabase Dashboard</li>
              <li>Authentication → Providers → Email</li>
              <li>Turn OFF "Confirm email"</li>
              <li>Click Save</li>
            </ol>
          </div>

          <div className="text-center">
            <Button variant="ghost" onClick={() => window.location.href = '/login'}>
              Back to Login
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}