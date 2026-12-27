import { HeartCrack } from "lucide-react"
import LinkButton from "@/app/ui/primitive/link-button"
 
export default function Page() {
  return (
    <div className="flex flex-col gap-3 w-full h-full text-center items-center py-32">
      <HeartCrack size="80"></HeartCrack>
      <h1>No Launches In Progress</h1>
      <LinkButton href="/" variant="ghost">Return Home</LinkButton>
    </div>
  )
}