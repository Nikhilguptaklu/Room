import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export const AuthTest = () => {
  const [email, setEmail] = useState('test@example.com')
  const [password, setPassword] = useState('testpassword123')
  const [fullName, setFullName] = useState('Test User')
  const [phoneNumber, setPhoneNumber] = useState('1234567890')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<string>('')

  const testSignup = async () => {
    setLoading(true)
    setResult('')
    
    try {
      console.log('=== TESTING SIGNUP ===')
      
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName,
            phone_number: phoneNumber,
          },
        },
      })

      if (error) {
        setResult(`❌ Signup Error: ${error.message}`)
        console.error('Signup error:', error)
        return
      }

      if (data.user) {
        setResult(`✅ User created: ${data.user.id}`)
        console.log('User created:', data.user)
        
        // Test profile creation
        const { error: profileError } = await supabase
          .from('users')
          .insert([
            {
              id: data.user.id,
              email,
              full_name: fullName,
              phone_number: phoneNumber,
            },
          ])

        if (profileError) {
          setResult(prev => prev + `\n❌ Profile Error: ${profileError.message}`)
          console.error('Profile error:', profileError)
        } else {
          setResult(prev => prev + `\n✅ Profile created successfully`)
          console.log('Profile created successfully')
        }
      }
    } catch (err) {
      setResult(`❌ Unexpected error: ${err}`)
      console.error('Unexpected error:', err)
    } finally {
      setLoading(false)
    }
  }

  const testSignin = async () => {
    setLoading(true)
    setResult('')
    
    try {
      console.log('=== TESTING SIGNIN ===')
      
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (error) {
        setResult(`❌ Signin Error: ${error.message}`)
        console.error('Signin error:', error)
        return
      }

      if (data.user) {
        setResult(`✅ Signin successful: ${data.user.id}`)
        console.log('Signin successful:', data.user)
      }
    } catch (err) {
      setResult(`❌ Unexpected error: ${err}`)
      console.error('Unexpected error:', err)
    } finally {
      setLoading(false)
    }
  }

  const testConnection = async () => {
    setLoading(true)
    setResult('')
    
    try {
      console.log('=== TESTING CONNECTION ===')
      
      // Test basic connection
      const { data, error } = await supabase
        .from('users')
        .select('count')
        .limit(1)

      if (error) {
        setResult(`❌ Connection Error: ${error.message}`)
        console.error('Connection error:', error)
        return
      }

      setResult(`✅ Connection successful`)
      console.log('Connection successful:', data)
    } catch (err) {
      setResult(`❌ Unexpected error: ${err}`)
      console.error('Unexpected error:', err)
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
        <CardTitle>🔐 Authentication Test Panel</CardTitle>
        <CardDescription>
          Test your Supabase authentication setup step by step
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="test@example.com"
            />
          </div>
          <div>
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="testpassword123"
            />
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="fullName">Full Name</Label>
            <Input
              id="fullName"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Test User"
            />
          </div>
          <div>
            <Label htmlFor="phoneNumber">Phone Number</Label>
            <Input
              id="phoneNumber"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              placeholder="1234567890"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button onClick={testConnection} disabled={loading} variant="outline">
            🔌 Test Connection
          </Button>
          <Button onClick={testSignup} disabled={loading} className="bg-green-600 hover:bg-green-700">
            📝 Test Signup
          </Button>
          <Button onClick={testSignin} disabled={loading} className="bg-blue-600 hover:bg-blue-700">
            🔑 Test Signin
          </Button>
          <Button onClick={clearResult} disabled={loading} variant="ghost">
            🗑️ Clear
          </Button>
        </div>

        {result && (
          <div className="mt-4 p-4 bg-muted rounded-lg">
            <Label className="text-sm font-medium">Test Results:</Label>
            <pre className="mt-2 text-sm whitespace-pre-wrap font-mono">{result}</pre>
          </div>
        )}

        <div className="text-xs text-muted-foreground">
          <p>💡 <strong>Testing Order:</strong></p>
          <ol className="list-decimal list-inside mt-1 space-y-1">
            <li>First test connection to verify Supabase is working</li>
            <li>Then test signup to create a new user</li>
            <li>Finally test signin with the created user</li>
          </ol>
        </div>
      </CardContent>
    </Card>
  )
}
