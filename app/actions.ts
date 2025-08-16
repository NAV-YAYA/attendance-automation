"use server"

interface EmailData {
  to: string
  subject: string
  content: string
}

export async function sendAttendanceEmail(emailData: EmailData) {
  try {
    // Use your Resend API key
    const apiKey = process.env.RESEND_API_KEY || "re_L686PFt3_LqbkfgTmMzJ3YfZvbnYAhKmz"

    if (!apiKey || !apiKey.startsWith("re_")) {
      return {
        success: false,
        error: "Invalid Resend API key format. API key should start with 're_'",
      }
    }

    // Dynamically import Resend
    const { Resend } = await import("resend")
    const resend = new Resend(apiKey)

    // Use a verified sender email or Resend's default
    const fromEmail = process.env.FROM_EMAIL || "onboarding@resend.dev"

    // Send email using Resend
    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: [emailData.to],
      subject: emailData.subject,
      html: `
  <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: linear-gradient(135deg, #eff6ff 0%, #fffbeb 100%);">
    <div style="background-color: white; padding: 30px; border-radius: 16px; box-shadow: 0 4px 20px rgba(37, 99, 235, 0.1); border-left: 6px solid #2563eb;">
      <div style="text-align: center; margin-bottom: 30px; background: linear-gradient(135deg, #2563eb 0%, #fbbf24 100%); padding: 20px; border-radius: 12px; color: white;">
        <h1 style="margin: 0; font-size: 28px; font-weight: bold;">📧 Off-Duty Attendance Certification</h1>
      </div>
      
      <div style="background: linear-gradient(135deg, #dbeafe 0%, #fef3c7 100%); padding: 25px; border-radius: 12px; margin: 20px 0; border: 2px solid #93c5fd;">
        <pre style="white-space: pre-wrap; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; margin: 0; color: #1e40af; line-height: 1.8; font-size: 15px; font-weight: 500;">${emailData.content}</pre>
      </div>
      
      <div style="margin-top: 30px; padding-top: 20px; border-top: 3px solid #fbbf24; text-align: center; background: linear-gradient(135deg, #f0f9ff 0%, #fffbeb 100%); padding: 20px; border-radius: 8px;">
        <p style="margin: 0; font-size: 13px; color: #2563eb; font-weight: 600;">
          📅 Sent on ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}
        </p>
        <p style="margin: 8px 0 0 0; font-size: 12px; color: #f59e0b; font-weight: 500;">
          🤖 This email was sent automatically by the Attendance Email Automation System
        </p>
      </div>
    </div>
  </div>
`,
      text: emailData.content,
    })

    if (error) {
      console.error("Resend error:", error)
      return {
        success: false,
        error: error.message || "Failed to send email",
      }
    }

    console.log("✅ Email sent successfully:", data)
    return {
      success: true,
      messageId: data?.id,
      message: `Email sent successfully to ${emailData.to}`,
    }
  } catch (error) {
    console.error("❌ Error sending email:", error)

    if (error instanceof Error) {
      if (error.message.includes("Missing API key")) {
        return {
          success: false,
          error: "Resend API key is missing or invalid. Please check your configuration.",
        }
      }
      if (error.message.includes("Invalid API key")) {
        return {
          success: false,
          error: "Invalid Resend API key. Please verify your API key is correct.",
        }
      }
    }

    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to send email. Please try again.",
    }
  }
}

// Test email configuration with your API key
export async function testEmailConfiguration() {
  try {
    const apiKey = process.env.RESEND_API_KEY || "re_L686PFt3_LqbkfgTmMzJ3YfZvbnYAhKmz"

    if (!apiKey || !apiKey.startsWith("re_")) {
      return {
        success: false,
        error: "Invalid Resend API key format. API key should start with 're_'",
      }
    }

    const { Resend } = await import("resend")
    const resend = new Resend(apiKey)

    const fromEmail = process.env.FROM_EMAIL || "onboarding@resend.dev"

    // Test with Resend's test email address
    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: ["delivered@resend.dev"], // Resend's test email that always works
      subject: "✅ Email Configuration Test - Attendance System",
      html: `
  <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 500px; margin: 0 auto; padding: 20px; background: linear-gradient(135deg, #eff6ff 0%, #fffbeb 100%);">
    <div style="background: linear-gradient(135deg, #2563eb 0%, #fbbf24 100%); color: white; padding: 25px; border-radius: 16px; text-align: center; box-shadow: 0 4px 20px rgba(37, 99, 235, 0.2);">
      <h2 style="margin: 0; font-size: 28px; font-weight: bold;">🎉 Configuration Test Successful!</h2>
    </div>
    <div style="background-color: white; padding: 25px; border-radius: 12px; margin-top: 20px; border: 2px solid #93c5fd; box-shadow: 0 2px 10px rgba(37, 99, 235, 0.1);">
      <p style="margin: 0 0 15px 0; color: #2563eb; font-weight: 600;"><strong>✅ API Key:</strong> Valid and working</p>
      <p style="margin: 0 0 15px 0; color: #2563eb; font-weight: 600;"><strong>📧 From Email:</strong> ${fromEmail}</p>
      <p style="margin: 0 0 15px 0; color: #2563eb; font-weight: 600;"><strong>🕐 Test Time:</strong> ${new Date().toLocaleString()}</p>
      <p style="margin: 0; color: #f59e0b; font-weight: 600; font-size: 16px;"><strong>🚀 Status:</strong> Ready to send attendance emails!</p>
    </div>
  </div>
`,
      text: `Email Configuration Test Successful!\n\nYour Resend integration is working correctly.\nFrom: ${fromEmail}\nTime: ${new Date().toLocaleString()}`,
    })

    if (error) {
      console.error("Resend test error:", error)
      return {
        success: false,
        error: error.message || "Email configuration test failed",
      }
    }

    return {
      success: true,
      message: "🎉 Email configuration is working perfectly! Ready to send attendance emails.",
      messageId: data?.id,
    }
  } catch (error) {
    console.error("Error testing email configuration:", error)

    if (error instanceof Error) {
      if (error.message.includes("Missing API key")) {
        return {
          success: false,
          error: "Resend API key is missing. Please set the RESEND_API_KEY environment variable.",
        }
      }
      if (error.message.includes("Invalid API key")) {
        return {
          success: false,
          error: "Invalid Resend API key. Please verify your API key is correct.",
        }
      }
    }

    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error occurred during configuration test",
    }
  }
}

// Fallback function for demo purposes when Resend is not configured
export async function sendEmailDemo(emailData: EmailData) {
  // Simulate email sending delay
  await new Promise((resolve) => setTimeout(resolve, 2000))

  console.log("Demo mode - Email would be sent:", {
    to: emailData.to,
    subject: emailData.subject,
    content: emailData.content,
  })

  return {
    success: true,
    demo: true,
    message: "Demo mode: Email logged to console (Resend not configured)",
  }
}
