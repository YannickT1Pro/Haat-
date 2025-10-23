import { NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"

export async function POST() {
  try {
    const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    })

    console.log("[v0] Starting database setup...")

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
    const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

    // Create tables using Supabase REST API
    const sqlQuery = `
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
      CREATE INDEX IF NOT EXISTS idx_settings_key ON settings(key);
    `

    // Execute SQL via REST API
    const sqlResponse = await fetch(`${supabaseUrl}/rest/v1/rpc/exec_sql`, {
      method: "POST",
      headers: {
        apikey: serviceRoleKey,
        Authorization: `Bearer ${serviceRoleKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ query: sqlQuery }),
    })

    // If exec_sql doesn't exist, try creating tables individually
    if (!sqlResponse.ok) {
      console.log("[v0] Direct SQL execution not available, trying alternative method...")

      // Try to insert a test row to check if tables exist
      const { error: newsTestError } = await supabase.from("news").select("id").limit(1)
      const { error: settingsTestError } = await supabase.from("settings").select("id").limit(1)

      if (newsTestError || settingsTestError) {
        return NextResponse.json(
          {
            success: false,
            error:
              "Database tables need to be created manually. Please run the SQL script from scripts/001_initial_schema.sql in your Supabase SQL Editor.",
            needsManualSetup: true,
          },
          { status: 400 },
        )
      }
    }

    const { error: settingsInsertError } = await supabase
      .from("settings")
      .upsert({ key: "maintenance_mode", value: "false" }, { onConflict: "key" })

    if (settingsInsertError) {
      console.log("[v0] Settings insert error:", settingsInsertError)
    }

    console.log("[v0] Checking if admin user exists...")
    const { data: existingUsers } = await supabase.auth.admin.listUsers()
    const existingUser = existingUsers?.users?.find((user) => user.email === "foundationrp@yannickgroup.org")

    if (existingUser) {
      console.log("[v0] Admin user already exists")

      if (!existingUser.email_confirmed_at) {
        console.log("[v0] Email not confirmed, confirming now...")
        const { error: updateError } = await supabase.auth.admin.updateUserById(existingUser.id, {
          email_confirm: true,
        })

        if (updateError) {
          console.error("[v0] Error confirming email:", updateError)
          return NextResponse.json(
            {
              success: false,
              error: "Failed to confirm admin email: " + updateError.message,
            },
            { status: 500 },
          )
        }

        console.log("[v0] Email confirmed successfully")
        return NextResponse.json({
          success: true,
          message: "Setup completed! Admin email has been confirmed. You can now login.",
          emailConfirmed: true,
        })
      }

      return NextResponse.json({
        success: true,
        message: "Setup completed! Admin user already exists and is confirmed. You can now login.",
        userExists: true,
      })
    }

    console.log("[v0] Creating admin user...")
    const { data: userData, error: userError } = await supabase.auth.admin.createUser({
      email: "foundationrp@yannickgroup.org",
      password: "foundation2205",
      email_confirm: true,
    })

    if (userError) {
      if (userError.message.includes("email_exists") || userError.message.includes("already")) {
        console.log("[v0] Admin user already exists (caught during creation)")
        return NextResponse.json({
          success: true,
          message: "Setup completed! Admin user already exists. You can now login.",
          userExists: true,
        })
      }
      throw userError
    }

    console.log("[v0] Setup completed successfully")

    return NextResponse.json({
      success: true,
      message: "Setup completed successfully! You can now login.",
      user: userData?.user?.email,
    })
  } catch (error: any) {
    console.error("[v0] Setup error:", error)
    return NextResponse.json({ success: false, error: error.message }, { status: 500 })
  }
}
