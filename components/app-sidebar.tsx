import * as React from "react"
import {Car, ChartColumn, ListIcon, Plus} from "lucide-react"

import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarMenuSub,
    SidebarMenuSubButton,
    SidebarMenuSubItem, SidebarProvider,
    SidebarRail,
} from "@/components/ui/sidebar"
import Link from "next/link";

// This is sample data.
const data = {
  navMain: [
      {
          title: "Dashboard",
          url: "/dashboard",
          icon:<ChartColumn/>

      },
    {
      title: "Vehicles",
      url: "#",
        icon:<Car/>,
      items: [
        {
          title: "List",
          url: "/dashboard/vehicules",
            icon:<ListIcon/>
        },
        {
          title: "Add",
          url: "#",
            icon:<Plus/>
        },
      ],
    },

  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
      <SidebarProvider>
          <Sidebar {...props}>
              <SidebarHeader>
                  <SidebarMenu>
                      <SidebarMenuItem>
                          <Link href="/dashboard"  className="flex items-center justify-center space-x-1">
                              <span><Car/></span>
                              <h1 className="text-2xl font-bold text-primary ">Fleet Tracker</h1>
                          </Link>

                      </SidebarMenuItem>
                  </SidebarMenu>
              </SidebarHeader>
              <SidebarContent className="ml-5">
                  <SidebarGroup>
                      <SidebarMenu>
                          {data.navMain.map((item) => (
                              <SidebarMenuItem key={item.title}>
                                  <SidebarMenuButton asChild>
                                      <Link href={item.url} className="font-medium">
                                          <span className="text-muted-foreground text-sm">{item.icon}</span>
                                          {item.title}
                                      </Link>
                                  </SidebarMenuButton>
                                  {item.items?.length ? (
                                      <SidebarMenuSub>
                                          {item.items.map((item) => (
                                              <SidebarMenuSubItem key={item.title}>
                                                  <SidebarMenuSubButton asChild>
                                                      <Link href={item.url} className="font-medium">
                                                          <span className="text-muted-foreground text-sm">{item.icon}</span>
                                                          {item.title}
                                                      </Link>
                                                  </SidebarMenuSubButton>
                                              </SidebarMenuSubItem>
                                          ))}
                                      </SidebarMenuSub>
                                  ) : null}
                              </SidebarMenuItem>
                          ))}
                      </SidebarMenu>
                  </SidebarGroup>
              </SidebarContent>
              <SidebarRail/>
          </Sidebar>
      </SidebarProvider>


  )
}
