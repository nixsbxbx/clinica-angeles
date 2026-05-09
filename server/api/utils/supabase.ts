//cliente supabase servidor
import { createClient } from '@supabase/supabase-js'

export function serverSupabaseClient() {
    const config = useRuntimeConfig()
    return createClient(
        config.public.supabaseUrl,
        config.supabaseServiceKey  // service key — solo en servidor
    )
}