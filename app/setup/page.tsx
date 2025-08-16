import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, Mail, Settings } from "lucide-react"
import { ProtectedLayout } from "@/components/protected-layout"
import Link from "next/link"

function SetupPageContent() {
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="flex items-center gap-3 mb-8">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Settings className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Email Service Setup</h1>
            <p className="text-muted-foreground">Configure Resend for sending attendance emails</p>
          </div>
        </div>

        <div className="space-y-6">
          {/* Resend Setup */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="h-5 w-5" />
                Resend Configuration
              </CardTitle>
              <CardDescription>Follow these steps to set up Resend for email sending</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <h3 className="font-semibold">Step 1: Create a Resend Account</h3>
                <p className="text-sm text-muted-foreground">
                  Sign up for a free account at Resend to get your API key.
                </p>
                <Button asChild variant="outline" size="sm">
                  <Link href="https://resend.com/signup" target="_blank">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Sign up for Resend
                  </Link>
                </Button>
              </div>

              <div className="space-y-3">
                <h3 className="font-semibold">Step 2: Get Your API Key</h3>
                <p className="text-sm text-muted-foreground">
                  After creating your account, navigate to the API Keys section and create a new API key.
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="font-semibold">Step 3: Add Domain (Optional)</h3>
                <p className="text-sm text-muted-foreground">
                  For production use, add and verify your domain in Resend. For testing, you can use the default domain.
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="font-semibold">Step 4: Set Environment Variables</h3>
                <p className="text-sm text-muted-foreground">Add these environment variables to your project:</p>
                <div className="bg-muted p-4 rounded-lg">
                  <code className="text-sm">
                    <div>RESEND_API_KEY=re_your_api_key_here</div>
                    <div>FROM_EMAIL=attendance@yourdomain.com</div>
                  </code>
                </div>
                <p className="text-xs text-muted-foreground">
                  Replace "yourdomain.com" with your actual domain, or use "onboarding@resend.dev" for testing.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Alternative: SendGrid */}
          <Card>
            <CardHeader>
              <CardTitle>Alternative: SendGrid Setup</CardTitle>
              <CardDescription>If you prefer SendGrid over Resend, here's how to set it up</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <h3 className="font-semibold">SendGrid Configuration</h3>
                <p className="text-sm text-muted-foreground">
                  To use SendGrid instead, you'll need to modify the server action to use the SendGrid API.
                </p>
                <div className="bg-muted p-4 rounded-lg">
                  <code className="text-sm">
                    <div>SENDGRID_API_KEY=SG.your_api_key_here</div>
                    <div>FROM_EMAIL=attendance@yourdomain.com</div>
                  </code>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Testing */}
          <Card>
            <CardHeader>
              <CardTitle>Testing Your Setup</CardTitle>
              <CardDescription>Verify your email configuration is working correctly</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Once you've configured your environment variables, return to the main app and use the "Test
                  Configuration" button to verify everything is working correctly.
                </p>
                <Button asChild>
                  <Link href="/">
                    <Mail className="h-4 w-4 mr-2" />
                    Go to Main App
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default function SetupPage() {
  return (
    <ProtectedLayout>
      <SetupPageContent />
    </ProtectedLayout>
  )
}
