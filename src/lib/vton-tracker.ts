// lib/vton-tracker.ts
import { supabase } from './supabase'
import { RealtimeChannel } from '@supabase/supabase-js'

export function trackVTONJob(jobId: string, onUpdate: (job: any) => void): () => void {
  let channel: RealtimeChannel | null = null
  let isCleanedUp = false

  // ✅ Cleanup function
  const cleanup = () => {
    if (channel && !isCleanedUp) {
      console.log('🔌 Closing socket connection for job:', jobId)
      supabase.removeChannel(channel)
      channel = null
      isCleanedUp = true
    }
  }

  // Fetch initial status
  const fetchInitialStatus = async () => {
    try {
      console.log('Fetching initial status for job:', jobId)
      
      const { data, error } = await supabase
        .from('vton_jobs')
        .select('*')
        .eq('id', jobId)
        .maybeSingle()

      if (error) {
        console.error('Database error:', error.message)
        return
      }
      
      if (data) {
        console.log('Initial job status:', data.status)
        onUpdate(data)
        
        // ✅ Auto-close if job is already in terminal state
        if (data.status === 'completed' || data.status === 'failed') {
          console.log('🏁 Job already finished, closing connection')
          setTimeout(cleanup, 1000) // Small delay to ensure callback completes
        }
      } else {
        console.log('No job found with ID:', jobId)
      }
    } catch (err: any) {
      console.error('Failed to fetch job status:', err.message)
    }
  }

  fetchInitialStatus()

  // Setup real-time subscription
  channel = supabase
    .channel(`track_${jobId}`)
    .on('postgres_changes', {
      event: 'UPDATE',
      schema: 'public',
      table: 'vton_jobs',
      filter: `id=eq.${jobId}`
    }, (payload) => {
      console.log('Real-time update received:', payload.new.status)
      onUpdate(payload.new)
      
      // ✅ Auto-close connection when job finishes
      if (payload.new.status === 'completed' || payload.new.status === 'failed') {
        console.log('🏁 Job finished, auto-closing socket connection')
        setTimeout(cleanup, 1000) // Small delay to ensure callback completes
      }
    })
    .subscribe((status) => {
      console.log('Subscription status:', status)
    })

  // Return manual cleanup function (still available if needed)
  return cleanup
}
