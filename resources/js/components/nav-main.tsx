import {
    SidebarGroup,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarMenuSub,
    SidebarMenuSubButton,
    SidebarMenuSubItem,
} from '@/components/ui/sidebar';
import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from '@/components/ui/collapsible';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { type NavItem } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { useSidebar } from '@/components/ui/sidebar';

export function NavMain({ items = [] }: { items: NavItem[] }) {
    const page = usePage();
    const { state } = useSidebar();
    const [openItems, setOpenItems] = useState<string[]>([]);
    const isCollapsed = state === 'collapsed';

    const toggleItem = (title: string) => {
        setOpenItems(prev => 
            prev.includes(title) 
                ? prev.filter(item => item !== title)
                : [...prev, title]
        );
    };

    const renderNavItem = (item: NavItem) => {
        const hasSubItems = item.items && item.items.length > 0;
        const isOpen = openItems.includes(item.title);
        const isActive = page.url.startsWith(
            typeof item.href === 'string' ? item.href : item.href.url
        );

        if (hasSubItems) {
            // Jika sidebar collapsed, tampilkan sub menu dalam dropdown
            if (isCollapsed) {
                return (
                    <SidebarMenuItem key={item.title}>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <SidebarMenuButton
                                    isActive={isActive}
                                >
                                    {item.icon && <item.icon />}
                                    <span className="sr-only">{item.title}</span>
                                </SidebarMenuButton>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent side="right" align="start" className="w-48">
                                <div className="px-2 py-1.5 text-sm font-medium text-muted-foreground">
                                    {item.title}
                                </div>
                                {item.items?.map((subItem) => (
                                    <DropdownMenuItem key={subItem.title} asChild>
                                        <Link
                                            href={subItem.href}
                                            className="flex items-center gap-2"
                                        >
                                            {subItem.icon && <subItem.icon className="h-4 w-4" />}
                                            {subItem.title}
                                        </Link>
                                    </DropdownMenuItem>
                                ))}
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </SidebarMenuItem>
                );
            }

            // Jika sidebar expanded, tampilkan sub menu normal
            return (
                <SidebarMenuItem key={item.title}>
                    <Collapsible open={isOpen} onOpenChange={() => toggleItem(item.title)}>
                        <CollapsibleTrigger asChild>
                            <SidebarMenuButton
                                isActive={isActive}
                                tooltip={{ children: item.title }}
                            >
                                {item.icon && <item.icon />}
                                <span>{item.title}</span>
                                <ChevronRight 
                                    className={`ml-auto transition-transform duration-200 ${
                                        isOpen ? 'rotate-90' : ''
                                    }`} 
                                />
                            </SidebarMenuButton>
                        </CollapsibleTrigger>
                        <CollapsibleContent>
                            <SidebarMenuSub className="group-data-[collapsible=icon]:!block">
                                {item.items?.map((subItem) => (
                                    <SidebarMenuSubItem key={subItem.title}>
                                        <SidebarMenuSubButton
                                            asChild
                                            isActive={page.url.startsWith(
                                                typeof subItem.href === 'string'
                                                    ? subItem.href
                                                    : subItem.href.url
                                            )}
                                            className="group-data-[collapsible=icon]:!block"
                                        >
                                            <Link href={subItem.href} prefetch>
                                                {subItem.icon && <subItem.icon />}
                                                <span>{subItem.title}</span>
                                            </Link>
                                        </SidebarMenuSubButton>
                                    </SidebarMenuSubItem>
                                ))}
                            </SidebarMenuSub>
                        </CollapsibleContent>
                    </Collapsible>
                </SidebarMenuItem>
            );
        }

        return (
            <SidebarMenuItem key={item.title}>
                <SidebarMenuButton
                    asChild
                    isActive={isActive}
                    tooltip={{ children: item.title }}
                >
                    <Link href={item.href} prefetch>
                        {item.icon && <item.icon />}
                        <span>{item.title}</span>
                    </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
        );
    };

    return (
        <SidebarGroup className="px-2 py-0">
            <SidebarGroupLabel>Platform</SidebarGroupLabel>
            <SidebarMenu>
                {items.map(renderNavItem)}
            </SidebarMenu>
        </SidebarGroup>
    );
}
