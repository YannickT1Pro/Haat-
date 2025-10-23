import { createClient } from "@supabase/supabase-js"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
})

async function createAdminUser() {
  const email = "foundationrp@yannickgroup.org"
  const password = "foundation2205"

  console.log("[v0] Creating admin user...")

  // Create the user using Supabase Admin API
  const { data, error } = await supabase.auth.admin.createUser({
    email,
    password,
    email_confirm: true, // Auto-confirm the email
  })

  if (error) {
    console.error("[v0] Error creating admin user:", error.message)
    return
  }

  console.log("[v0] Admin user created successfully!")
  console.log("[v0] Email:", email)
  console.log("[v0] User ID:", data.user.id)
  console.log("[v0] You can now log in at /admin/login")
}

createAdminUser()
