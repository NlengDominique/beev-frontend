import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,

} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import React from "react";

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {


  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>

        <CardContent>
          <form  action="/dashboard" className="space-y-6">
            <div className="grid gap-6">
              <div className="flex flex-col text-center text-2xl font-bold gap-4">
                Login
              </div>

              <div className="grid gap-6">
                <div className="grid gap-3">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="m@example.com"
                    required
                  />
                </div>
                <div className="grid gap-3">
                  <div className="flex items-center">
                    <Label htmlFor="password">Password</Label>

                  </div>
                  <Input id="password" type="password" required />
                </div>
                <Button  type="submit" className="w-full">
                  Login
                </Button>
              </div>

            </div>
          </form>
        </CardContent>
      </Card>

    </div>
  )
}
