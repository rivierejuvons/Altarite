import { useState, useEffect } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import GridLayout from 'react-grid-layout'
import { v4 as uuidv4 } from 'uuid'
import 'react-grid-layout/css/styles.css'
import 'react-resizable-panel/css/styles.css'
import './App.css'

interface DashboardItem {
  id: string
  type: 'stats' | 'preview' | 'schedule' | 'controls'
  title: string
  x: number
  y: number
  w: number
  h: number
}

const initialLayout: DashboardItem[] = [
  { id: uuidv4(), type: 'stats', title: 'Stream Stats', x: 0, y: 0, w: 3, h: 2 },
  { id: uuidv4(), type: 'preview', title: 'Slide Preview', x: 3, y: 0, w: 4, h: 3 },
  { id: uuidv4(), type: 'schedule', title: 'Schedule', x: 7, y: 0, w: 3, h: 3 },
  { id: uuidv4(), type: 'controls', title: 'Quick Controls', x: 0, y: 2, w: 3, h: 2 },
]

function App() {
  const [layout, setLayout] = useState<DashboardItem[]>(initialLayout)
  const [serverIP, setServerIP] = useState<string>('192.168.1.100')
  const [isConnected, setIsConnected] = useState<boolean>(false)

  // Simulate getting local IP address
  useEffect(() => {
    // In production, this would come from Tauri backend
    const getLocalIP = async () => {
      try {
        // Mock IP for now - will be replaced by Tauri command
        setServerIP('192.168.1.100')
      } catch (error) {
        console.error('Failed to get local IP:', error)
      }
    }
    getLocalIP()
  }, [])

  const onLayoutChange = (newLayout: any[]) => {
    setLayout((prev) =>
      prev.map((item, index) => ({
        ...item,
        x: newLayout[index].x,
        y: newLayout[index].y,
        w: newLayout[index].w,
        h: newLayout[index].h,
      }))
    )
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Header */}
      <header className="border-b border-zinc-800 bg-zinc-900/50 backdrop-blur">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-purple-600 flex items-center justify-center">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h1 className="text-xl font-semibold">Altarite</h1>
          </div>
          
          <div className="flex items-center gap-4">
            {/* Connection Status */}
            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm ${
              isConnected ? 'bg-green-900/30 text-green-400' : 'bg-yellow-900/30 text-yellow-400'
            }`}>
              <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-400' : 'bg-yellow-400'}`} />
              {isConnected ? 'Connected' : 'Waiting for devices'}
            </div>
            
            {/* Server Info with QR Code */}
            <div className="relative group">
              <button className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg text-sm font-medium transition-colors">
                Connect Devices
              </button>
              
              {/* QR Code Popup */}
              <div className="absolute right-0 mt-2 p-4 bg-zinc-900 border border-zinc-700 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                <div className="text-center space-y-3">
                  <QRCodeSVG 
                    value={`http://${serverIP}:3000`}
                    size={180}
                    bgColor="#ffffff"
                    fgColor="#000000"
                    level="H"
                  />
                  <div>
                    <p className="text-xs text-zinc-400 mb-1">Scan or visit:</p>
                    <p className="text-sm font-mono bg-zinc-800 px-3 py-1.5 rounded">
                      http://{serverIP}:3000
                    </p>
                  </div>
                  <p className="text-xs text-zinc-500">
                    mDNS: altarite.local (fallback)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Dashboard */}
      <main className="container mx-auto px-4 py-6">
        <GridLayout
          className="layout"
          layout={layout.map(item => ({
            i: item.id,
            x: item.x,
            y: item.y,
            w: item.w,
            h: item.h,
          }))}
          cols={12}
          rowHeight={120}
          width={1200}
          margin={[16, 16]}
          onLayoutChange={onLayoutChange}
          draggableHandle=".drag-handle"
        >
          {layout.map((item) => (
            <div key={item.id} className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
              {/* Card Header */}
              <div className="drag-handle flex items-center justify-between px-4 py-2 bg-zinc-800/50 border-b border-zinc-800 cursor-move">
                <h3 className="font-medium text-sm">{item.title}</h3>
                <button className="text-zinc-500 hover:text-zinc-300">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01" />
                  </svg>
                </button>
              </div>
              
              {/* Card Content */}
              <div className="p-4">
                {item.type === 'stats' && (
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <p className="text-xs text-zinc-500">Viewers</p>
                      <p className="text-2xl font-bold">127</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs text-zinc-500">Latency</p>
                      <p className="text-2xl font-bold text-green-400">23ms</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs text-zinc-500">Bitrate</p>
                      <p className="text-2xl font-bold">4.2 Mbps</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs text-zinc-500">Dropped Frames</p>
                      <p className="text-2xl font-bold text-red-400">0</p>
                    </div>
                  </div>
                )}
                
                {item.type === 'preview' && (
                  <div className="aspect-video bg-zinc-950 rounded-lg flex items-center justify-center border border-zinc-800">
                    <div className="text-center text-zinc-600">
                      <svg className="w-12 h-12 mx-auto mb-2 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <p className="text-sm">No active slide</p>
                    </div>
                  </div>
                )}
                
                {item.type === 'schedule' && (
                  <div className="space-y-2">
                    {[
                      { time: '9:00 AM', title: 'Worship Set', status: 'completed' },
                      { time: '9:45 AM', title: 'Announcements', status: 'current' },
                      { time: '10:00 AM', title: 'Sermon', status: 'upcoming' },
                    ].map((slot, idx) => (
                      <div 
                        key={idx}
                        className={`flex items-center gap-3 p-2 rounded-lg ${
                          slot.status === 'current' ? 'bg-purple-900/20 border border-purple-800' : ''
                        }`}
                      >
                        <span className="text-xs font-mono text-zinc-500 w-16">{slot.time}</span>
                        <span className={`text-sm ${slot.status === 'current' ? 'font-medium' : 'text-zinc-400'}`}>
                          {slot.title}
                        </span>
                        {slot.status === 'current' && (
                          <span className="ml-auto text-xs text-purple-400">Now</span>
                        )}
                      </div>
                    ))}
                  </div>
                )}
                
                {item.type === 'controls' && (
                  <div className="grid grid-cols-2 gap-2">
                    <button className="p-3 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-sm transition-colors">
                      Next Slide
                    </button>
                    <button className="p-3 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-sm transition-colors">
                      Previous
                    </button>
                    <button className="p-3 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-sm transition-colors">
                      Black Screen
                    </button>
                    <button className="p-3 bg-red-900/30 hover:bg-red-900/50 text-red-400 rounded-lg text-sm transition-colors">
                      Emergency Stop
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </GridLayout>
      </main>
    </div>
  )
}

export default App
