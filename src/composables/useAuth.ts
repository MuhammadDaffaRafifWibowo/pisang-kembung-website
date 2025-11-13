import { supabase } from './useSupabase'

export const useAuth = () => {
  const testConnection = async () => {
    try {
      const { data, error } = await supabase.from('ms_produk').select('*')
      if (error) throw error
      console.log('✅ Supabase connected!', data)
      return data
    } catch (error) {
      console.error('❌ Supabase connection failed:', error)
    }
  }

  return { testConnection }
}