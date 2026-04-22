import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

async function testJoin() {
  const { data, error } = await supabase
    .from('attendance')
    .select(`
      *,
      students!left(
        name
      )
    `)
    .limit(1);
  console.log('Result with implicit fk:', JSON.stringify({ data, error }, null, 2));

  // Let's also check without explicit relationship if there's an error
}
testJoin();
