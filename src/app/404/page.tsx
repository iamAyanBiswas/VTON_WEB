'use client'
import { useSearchParams } from "next/navigation"
export default function Page404(){
    const searchParams=useSearchParams()
    const errorMessage=searchParams.get('message')
    return (
        <div className="h-screen flex justify-center items-center">
            <div className="text-lg">{errorMessage}</div>
        </div>
    )
}