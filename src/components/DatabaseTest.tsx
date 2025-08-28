import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { roomService } from '@/services/roomService'
import { supabase } from '@/lib/supabase'

export const DatabaseTest = () => {
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState<string[]>([])
  const [error, setError] = useState('')

  const addResult = (message: string) => {
    setResults(prev => [...prev, `${new Date().toLocaleTimeString()}: ${message}`])
  }

  const testConnection = async () => {
    setLoading(true)
    setError('')
    setResults([])
    
    try {
      // Test 1: Check Supabase client
      addResult('Testing Supabase client...')
      if (!supabase) {
        throw new Error('Supabase client not initialized')
      }
      addResult('✅ Supabase client OK')

      // Test 2: Check environment variables
      addResult('Testing environment variables...')
      const url = import.meta.env.VITE_SUPABASE_URL
      const key = import.meta.env.VITE_SUPABASE_ANON_KEY
      
      if (!url || !key) {
        throw new Error('Missing environment variables')
      }
      addResult('✅ Environment variables OK')
      addResult(`URL: ${url.substring(0, 30)}...`)
      addResult(`Key: ${key.substring(0, 20)}...`)

      // Test 3: Check database connection
      addResult('Testing database connection...')
      const isConnected = await roomService.checkConnection()
      
      if (isConnected) {
        addResult('✅ Database connection OK')
      } else {
        throw new Error('Database connection failed')
      }

      // Test 4: Try to fetch rooms
      addResult('Testing room fetching...')
      const rooms = await roomService.getRooms()
      addResult(`✅ Fetched ${rooms.length} rooms`)

      addResult('🎉 All tests passed! Database is working correctly.')

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error'
      setError(errorMessage)
      addResult(`❌ Error: ${errorMessage}`)
      
      if (errorMessage.includes('table') || errorMessage.includes('relation')) {
        addResult('💡 This usually means the database tables are not set up yet.')
        addResult('💡 Follow the SUPABASE_SETUP.md guide to create the tables.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Database Connection Test</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button 
          onClick={testConnection} 
          disabled={loading}
          className="w-full"
        >
          {loading ? 'Testing...' : 'Test Database Connection'}
        </Button>

        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {results.length > 0 && (
          <div className="space-y-2">
            <h4 className="font-semibold">Test Results:</h4>
            <div className="bg-muted p-3 rounded-md max-h-60 overflow-y-auto">
              {results.map((result, index) => (
                <div key={index} className="text-sm font-mono">
                  {result}
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="text-sm text-muted-foreground">
          <p>This will test:</p>
          <ul className="list-disc list-inside mt-2 space-y-1">
            <li>Supabase client initialization</li>
            <li>Environment variables</li>
            <li>Database connection</li>
            <li>Table access</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  )
}
