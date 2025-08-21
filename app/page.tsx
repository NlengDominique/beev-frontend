import {LoginForm} from "@/components/login-form";

export default function Page(){
    return <div className="bg-muted flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
       <LoginForm className="w-full max-w-sm"/>
    </div>
}