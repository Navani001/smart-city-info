import { Chatbot } from "@/components/chatbot";



export default function Home() {
  return (
     <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">

      <Chatbot />
      </div>
    </div>
  )
}