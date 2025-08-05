import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Settings, Wifi, WifiOff, MessageSquare, FileText, Languages, Wand2, ChevronDown, User } from "lucide-react"

// Outlook Taskpane component for email composition and reply
export default function OutlookTaskpane() {
  return (
    <div className="w-full max-w-sm mx-auto p-4 space-y-4 bg-gray-50 min-h-screen">
      {/* Header Section */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-green-500 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">M</span>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-6 h-6 bg-orange-200 rounded-full flex items-center justify-center">
            <WifiOff className="w-3 h-3 text-orange-600" />
          </div>
          <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center border">
            <ArrowRight className="w-3 h-3 text-gray-600" />
          </div>
          <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center border">
            <Settings className="w-3 h-3 text-gray-600" />
          </div>
        </div>
      </div>

      {/* Email Preview Card */}
      <Card className="border-0 shadow-sm bg-white">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-semibold text-gray-900">
            Erreiche die Welt - mit mehrsprac...
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="flex items-center space-x-2 mb-3">
            <User className="w-4 h-4 text-gray-500" />
            <span className="text-xs text-gray-600">Onepage &lt;news@onepage.io&gt;</span>
          </div>
          <div className="flex items-center space-x-1 text-blue-600 cursor-pointer">
            <ChevronDown className="w-4 h-4" />
            <span className="text-xs font-medium">Zusammenfassung anzeigen</span>
          </div>
        </CardContent>
      </Card>

      {/* Processing Card */}
      <Card className="border-0 shadow-sm bg-white">
        <CardContent className="p-6">
          <div className="relative">
            {/* Loading Spinner */}
            <div className="absolute top-0 right-0">
              <div className="w-4 h-4 border-2 border-blue-200 border-t-blue-500 rounded-full animate-spin"></div>
            </div>
            
            {/* Main Content */}
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Settings className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Optimale Lösung wird erstellt...
              </h3>
              <p className="text-sm text-gray-500 mb-4">
                Kontext wird berücksichtigt
              </p>
              
              {/* Progress Bar */}
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-purple-500 h-2 rounded-full" style={{ width: '60%' }}></div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="grid grid-cols-4 gap-2">
        <Button variant="outline" className="h-12 bg-white border-gray-200 hover:bg-gray-50">
          <MessageSquare className="w-5 h-5 text-gray-600" />
        </Button>
        <Button variant="outline" className="h-12 bg-white border-gray-200 hover:bg-gray-50">
          <FileText className="w-5 h-5 text-gray-600" />
        </Button>
        <Button variant="outline" className="h-12 bg-white border-gray-200 hover:bg-gray-50">
          <Languages className="w-5 h-5 text-gray-600" />
        </Button>
        <Button variant="outline" className="h-12 bg-white border-gray-200 hover:bg-gray-50">
          <Wand2 className="w-5 h-5 text-gray-600" />
        </Button>
      </div>
    </div>
  )
} 