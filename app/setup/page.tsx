"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function SetupPage() {
  const [status, setStatus] = useState<string>("Ready to setup")
  const [isLoading, setIsLoading] = useState(false)
  const [isComplete, setIsComplete] = useState(false)
  const [error, setError] = useState<string>("")
  const [needsManualSetup, setNeedsManualSetup] = useState(false)

  const sqlScript = `-- Run this in your Supabase SQL Editor
-- Create news table
CREATE TABLE IF NOT EXISTS news (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  author TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  published BOOLEAN DEFAULT true
);

-- Create settings table
CREATE TABLE IF NOT EXISTS settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  key TEXT UNIQUE NOT NULL,
  value TEXT NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert default maintenance mode setting
INSERT INTO settings (key, value) 
VALUES ('maintenance_mode', 'false')
ON CONFLICT (key) DO NOTHING;

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_news_created_at ON news(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_settings_key ON settings(key);`

  const runSetup = async () => {
    setIsLoading(true)
    setStatus("Starting setup...")
    setError("")
    setNeedsManualSetup(false)

    try {
      const response = await fetch("/api/setup", {
        method: "POST",
      })

      const data = await response.json()

      if (!response.ok || !data.success) {
        if (data.needsManualSetup) {
          setNeedsManualSetup(true)
        }
        throw new Error(data.error || "Setup failed")
      }

      setStatus("Setup complete! Admin user created.")
      setIsComplete(true)
    } catch (err: any) {
      console.error("[v0] Setup error:", err)
      setError(err.message)
      setStatus("Setup failed. See instructions below.")
    } finally {
      setIsLoading(false)
    }
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(sqlScript)
    alert("SQL script copied to clipboard!")
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <Card className="max-w-2xl w-full p-8 bg-gray-800/50 backdrop-blur-sm border-cyan-500/20">
        <div className="space-y-6">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-white mb-2">FoundationRP Setup</h1>
            <p className="text-gray-400">Initialize your database and admin account</p>
          </div>

          <div className="p-4 bg-gray-900/50 rounded-lg border border-gray-700">
            <p className="text-sm text-gray-300">{status}</p>
          </div>

          {error && (
            <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg space-y-3">
              <p className="text-red-400 text-sm">{error}</p>
              {needsManualSetup && (
                <div className="space-y-3">
                  <p className="text-xs text-gray-400">Please follow these steps to complete setup manually:</p>
                  <ol className="text-xs text-gray-400 space-y-2 list-decimal list-inside">
                    <li>Go to your Supabase Dashboard</li>
                    <li>Navigate to SQL Editor</li>
                    <li>Copy the SQL script below and run it</li>
                    <li>Come back here and click "Run Setup" again</li>
                  </ol>
                  <div className="relative">
                    <pre className="text-xs bg-gray-950 p-4 rounded overflow-x-auto text-gray-300 max-h-64">
                      {sqlScript}
                    </pre>
                    <Button
                      onClick={copyToClipboard}
                      size="sm"
                      className="absolute top-2 right-2 bg-cyan-500 hover:bg-cyan-600"
                    >
                      Copy SQL
                    </Button>
                  </div>
                </div>
              )}
            </div>
          )}

          {!isComplete ? (
            <Button onClick={runSetup} disabled={isLoading} className="w-full bg-cyan-500 hover:bg-cyan-600 text-white">
              {isLoading ? "Setting up..." : "Run Setup"}
            </Button>
          ) : (
            <div className="space-y-3">
              <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                <p className="text-green-400 text-sm font-medium">✓ Setup Complete!</p>
              </div>
              <div className="text-left space-y-2 text-sm text-gray-300 p-4 bg-gray-900/50 rounded-lg">
                <p>
                  <strong className="text-white">Admin Email:</strong> foundationrp@yannickgroup.org
                </p>
                <p>
                  <strong className="text-white">Admin Password:</strong> foundation2205
                </p>
              </div>
              <Button
                onClick={() => (window.location.href = "/admin/login")}
                className="w-full bg-cyan-500 hover:bg-cyan-600 text-white"
              >
                Go to Admin Login →
              </Button>
            </div>
          )}

          <div className="text-xs text-gray-500 pt-4 border-t border-gray-700">
            <p>This will create the database tables and your admin account.</p>
          </div>
        </div>
      </Card>
    </div>
  )
}
