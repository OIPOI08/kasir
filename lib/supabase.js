import 'react-native-url-polyfill/auto'
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://zkytbbheqvypkobgcshi.supabase.co'
const supabaseAnonKey = 'sb_publishable_AhTDYO8-8MaNDBNDKZppRw_klOan4Ke'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)