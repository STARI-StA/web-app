import { Wrench } from "lucide-react"
import LinkButton from "@/app/ui/primitive/link-button"
import RocketViewer from "@/app/ui/effects/rocket-viewer"
 
export default function Page() {
  return (
    <div className="flex flex-col w-full h-full text-center items-center">
      <RocketViewer/>
    </div>
  )
}