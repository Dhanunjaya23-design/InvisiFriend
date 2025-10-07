import { LoginForm } from "@/components/login-form"
import LOGO from "../public/LOGO.png"
export default function HomePage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <img src={LOGO.src} alt="INVISI FRIEND Logo" className="mx-auto mb-4 h-20 w-20 border-2 rounded-full" />
          <h1 className="text-4xl font-bold text-primary mb-2">INVISI FRIEND</h1>
          <p className="text-muted-foreground">Mental Health Support Platform</p>
        </div>
        <LoginForm />
      </div>
    </div>
  )
}
