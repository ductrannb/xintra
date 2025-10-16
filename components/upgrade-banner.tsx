import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export function UpgradeBanner() {
  return (
    <Card className="p-6 bg-gradient-to-r from-pink-400 to-purple-500 text-white overflow-hidden relative">
      <div className="relative z-10">
        <h3 className="text-xl font-bold mb-2">Upgrade to get more</h3>
        <p className="text-sm mb-4 opacity-90">Unlimited product uploads, advanced customization, features and more</p>
        <Button className="bg-white text-purple-600 hover:bg-gray-100">Upgrade</Button>
      </div>
      <div className="absolute right-0 bottom-0 opacity-20">
        <div className="w-32 h-32 bg-white rounded-full -mr-16 -mb-16"></div>
      </div>
    </Card>
  )
}
