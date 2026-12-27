import { Wrench } from "lucide-react"
import LinkButton from "@/app/ui/primitive/link-button"
 
export default function Page() {
  return (
    <div className="flex flex-col gap-3 w-full h-full text-center items-center py-32">
      <Wrench size="80"></Wrench>
      <h1>This page is under construction!<br/>In the meantime if you have enquiries please reach out to hhs6@st-andrews.ac.uk.</h1>
      <LinkButton href="/" variant="ghost">Return Home</LinkButton>
    </div>
  )
}