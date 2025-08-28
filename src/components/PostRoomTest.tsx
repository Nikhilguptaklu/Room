import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { roomService } from '@/services/roomService'
import { useAuth } from '@/contexts/AuthContext'

export const PostRoomTest = () => {
  const { user } = useAuth()
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<string>('')

  const testRoomCreation = async () => {
    if (!user) {
      setResult('❌ You must be logged in to test room creation')
      return
    }

    setLoading(true)
    setResult('')

    try {
      console.log('=== TESTING ROOM CREATION ===')
      
      // Test data
      const testRoomData = {
        title: 'Test Room - ' + new Date().toISOString(),
        description: 'This is a test room for debugging purposes',
        price: 10000,
        location: 'Test Location',
        room_type: 'PG' as const,
        amenities: ['WiFi', 'AC'],
        images: [],
        contact_number: '1234567890',
        available_from: new Date().toISOString().split('T')[0],
        area: 'Test Area',
        city: 'Test City',
        state: 'Test State',
        pincode: '123456',
        gender_preference: 'Any' as const,
        deposit_amount: 5000,
        monthly_rent: 10000,
      }

      console.log('Test room data:', testRoomData)
      console.log('User ID:', user.id)

      // Test database connection first
      const connectionOk = await roomService.checkConnection()
      if (!connectionOk) {
        setResult('❌ Database connection failed')
        return
      }

      setResult('✅ Database connection successful\n')

      // Create test room
      const createdRoom = await roomService.createRoom(testRoomData, user.id)
      
      setResult(prev => prev + `✅ Room created successfully!\n`)
      setResult(prev => prev + `Room ID: ${createdRoom.id}\n`)
      setResult(prev => prev + `Title: ${createdRoom.title}\n`)
      setResult(prev => prev + `Price: ₹${createdRoom.monthly_rent}\n`)
      setResult(prev => prev + `Location: ${createdRoom.city}, ${createdRoom.area}`)

      console.log('Room created successfully:', createdRoom)

    } catch (error) {
      console.error('Room creation test failed:', error)
      setResult(`❌ Room creation failed: ${error instanceof Error ? error.message : 'Unknown error'}`)
    } finally {
      setLoading(false)
    }
  }

  const clearResult = () => {
    setResult('')
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>🏠 PostRoom Test Panel</CardTitle>
        <CardDescription>
          Test room creation functionality step by step
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="text-sm text-muted-foreground">
          <p><strong>Current User:</strong> {user ? user.email : 'Not logged in'}</p>
          <p><strong>User ID:</strong> {user ? user.id : 'N/A'}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button 
            onClick={testRoomCreation} 
            disabled={loading || !user} 
            className="bg-green-600 hover:bg-green-700"
          >
            🧪 Test Room Creation
          </Button>
          <Button onClick={clearResult} disabled={loading} variant="ghost">
            🗑️ Clear
          </Button>
        </div>

        {result && (
          <div className="mt-4 p-4 bg-muted rounded-lg">
            <p className="text-sm font-medium mb-2">Test Results:</p>
            <pre className="text-sm whitespace-pre-wrap font-mono">{result}</pre>
          </div>
        )}

        <div className="text-xs text-muted-foreground">
          <p>💡 <strong>What this test does:</strong></p>
          <ol className="list-decimal list-inside mt-1 space-y-1">
            <li>Checks database connection</li>
            <li>Creates a test room with sample data</li>
            <li>Shows the created room details</li>
            <li>Helps identify any issues</li>
          </ol>
        </div>

        {!user && (
          <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-sm text-yellow-800">
              ⚠️ You need to be logged in to test room creation. 
              Please sign up or sign in first.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
