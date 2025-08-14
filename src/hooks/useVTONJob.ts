// hooks/useVTONJobFunction.ts
import { useEffect, useCallback } from 'react'
import { supabase, VTONJob } from '@/lib/supabase'
import { RealtimeChannel } from '@supabase/supabase-js'

interface SupabaseRealtimeError {
  success: false
  message: string
  data: null
}

interface SupabaseRealtimeSuccess {
  success: true
  message: string
  data: VTONJob
}

interface VTONJobCallbacks {
  onStatusChange: (response: SupabaseRealtimeSuccess | SupabaseRealtimeError) => void
  onInitialLoad: (response: SupabaseRealtimeSuccess | SupabaseRealtimeError) => void
  onError: (response: SupabaseRealtimeError) => void
}

export function useVTONJobFunction(jobId: string, callbacks: VTONJobCallbacks) {
  if (!jobId) {
    callbacks.onError({
      success: false,
      message: "Job ID is required",
      data: null
    })
    return
  }

  // Fetch job function
  const fetchJob = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('vton_jobs')
        .select('*')
        .eq('id', jobId)
        .single()

      if (error) throw error

      const response: SupabaseRealtimeSuccess = {
        success: true,
        message: `Job status: ${data.status}`,
        data: data as VTONJob
      }

      callbacks.onInitialLoad(response)
      return data

    } catch (err: any) {
      const errorResponse: SupabaseRealtimeError = {
        success: false,
        message: err.message || "Error during status check",
        data: null
      }
      callbacks.onError(errorResponse)
      return null
    }
  }, [jobId, callbacks])

  useEffect(() => {
    let channel: RealtimeChannel

    const setupRealtime = async () => {
      // 1. Get initial job data
      await fetchJob()

      // 2. Subscribe to real-time updates
      channel = supabase
        .channel(`vton_job_${jobId}`)
        .on(
          'postgres_changes',
          {
            event: 'UPDATE',
            schema: 'public',
            table: 'vton_jobs',
            filter: `id=eq.${jobId}`
          },
          (payload) => {
            const response: SupabaseRealtimeSuccess = {
              success: true,
              message: `Job updated: ${payload.new.status}`,
              data: payload.new as VTONJob
            }
            callbacks.onStatusChange(response)
          }
        )
        .subscribe((status) => {
          if (status === 'SUBSCRIBED') {
            console.log('✅ Subscribed to job:', jobId)
          } else if (status === 'CHANNEL_ERROR') {
            callbacks.onError({
              success: false,
              message: 'Real-time connection failed',
              data: null
            })
          }
        })
    }

    setupRealtime()

    return () => {
      if (channel) {
        supabase.removeChannel(channel)
      }
    }
  }, [jobId, fetchJob, callbacks])
}
