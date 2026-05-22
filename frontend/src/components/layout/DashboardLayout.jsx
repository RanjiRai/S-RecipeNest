import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger } from
'../ui/dropdown-menu';
import { Badge } from '../ui/badge';
import { useApp } from '../../context/AppContext';
import {
  Bell,
  Moon,
  Sun,
  Menu,
  X,
  LogOut,
  Settings,
  User } from

'lucide-react';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '../ui/breadcrumb';




















export function DashboardLayout({ children, sidebarItems, breadcrumbs, mobileNavItems }) {
  const { user, logout, darkMode, toggleDarkMode, notifications } = useApp();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Desktop Sidebar */}
      <aside className="hidden md:fixed md:inset-y-0 md:flex md:w-64 md:flex-col">
        <div className="flex flex-col flex-grow border-r border-border bg-card overflow-y-auto">
          {/* Logo */}
          <div className="flex items-center flex-shrink-0 px-6 py-5 border-b border-border">
            <Link to="/" className="flex items-center space-x-2">
              <div className="rounded-xl bg-primary p-2">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  className="text-primary-foreground"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round">
                  
                  <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
                  <path d="M7 2v20" />
                  <path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
                </svg>
              </div>
              <span className="text-lg font-semibold">RecipeNest</span>
            </Link>
          </div>

          {/* Navigation */}
          <div className="flex-1 flex flex-col px-3 py-4">
            <nav className="space-y-1">
              {sidebarItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={`${item.label}-${item.href}`}
                    to={item.href}
                    className={`flex items-center px-3 py-2.5 text-sm rounded-xl transition-colors ${
                    item.active ?
                    'bg-primary text-primary-foreground' :
                    'text-foreground hover:bg-muted'}`
                    }>
                    
                    <Icon className="mr-3 h-5 w-5" />
                    {item.label}
                  </Link>);

              })}
            </nav>
          </div>
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen &&
      <div className="fixed inset-0 z-50 md:hidden">
          <div className="fixed inset-0 bg-background/80 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
          <div className="fixed inset-y-0 left-0 w-64 bg-card border-r border-border">
            <div className="flex items-center justify-between px-6 py-5 border-b border-border">
              <Link to="/" className="flex items-center space-x-2">
                <div className="rounded-xl bg-primary p-2">
                  <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  className="text-primary-foreground"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round">
                  
                    <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
                    <path d="M7 2v20" />
                    <path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
                  </svg>
                </div>
                <span className="text-lg font-semibold">RecipeNest</span>
              </Link>
              <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(false)}>
                <X className="h-5 w-5" />
              </Button>
            </div>
            <div className="px-3 py-4">
              <nav className="space-y-1">
                {sidebarItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={`${item.label}-${item.href}`}
                    to={item.href}
                    onClick={() => setSidebarOpen(false)}
                    className={`flex items-center px-3 py-2.5 text-sm rounded-xl transition-colors ${
                    item.active ?
                    'bg-primary text-primary-foreground' :
                    'text-foreground hover:bg-muted'}`
                    }>
                    
                      <Icon className="mr-3 h-5 w-5" />
                      {item.label}
                    </Link>);

              })}
              </nav>
            </div>
          </div>
        </div>
      }

      {/* Main Content */}
      <div className="md:pl-64 flex flex-col flex-1">
        {/* Top Header */}
        <header className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-4 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-4 md:px-6">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="md:hidden rounded-xl"
            onClick={() => setSidebarOpen(true)}>
            
            <Menu className="h-5 w-5" />
          </Button>

          {/* Breadcrumbs */}
          {breadcrumbs && breadcrumbs.length > 0 &&
          <Breadcrumb className="hidden md:flex">
              <BreadcrumbList>
                {breadcrumbs.map((crumb, index) =>
              <div key={`${crumb.label}-${index}`} className="flex items-center">
                    {index > 0 && <BreadcrumbSeparator />}
                    <BreadcrumbItem>
                      {crumb.href ?
                  <BreadcrumbLink asChild><Link to={crumb.href}>{crumb.label}</Link></BreadcrumbLink> :

                  <BreadcrumbPage>{crumb.label}</BreadcrumbPage>
                  }
                    </BreadcrumbItem>
                  </div>
              )}
              </BreadcrumbList>
            </Breadcrumb>
          }

          <div className="flex-1" />

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            {/* Dark Mode Toggle */}
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={toggleDarkMode}
              className="rounded-xl">
              
              {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>

            {/* Notifications */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button type="button" variant="ghost" size="icon" className="rounded-xl relative">
                  <Bell className="h-5 w-5" />
                  {notifications.length > 0 &&
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs rounded-full">
                      {notifications.length}
                    </Badge>
                  }
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-80 rounded-xl">
                <DropdownMenuLabel>Notifications</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {notifications.length === 0 ?
                <div className="p-4 text-center text-sm text-muted-foreground">
                    No new notifications
                  </div> :

                notifications.map((notif) =>
                <DropdownMenuItem key={notif.id} className="p-3">
                      <div>
                        <p className="text-sm">{notif.message}</p>
                        <p className="text-xs text-muted-foreground mt-1">Just now</p>
                      </div>
                    </DropdownMenuItem>
                )
                }
              </DropdownMenuContent>
            </DropdownMenu>

            {/* User Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button type="button" variant="ghost" className="rounded-xl gap-2 pl-2">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={user?.profileImage || user?.avatar} alt={user?.fullName || user?.name} />
                    <AvatarFallback>{(user?.fullName || user?.name || "U").charAt(0)}</AvatarFallback>
                  </Avatar>
                  <span className="hidden md:inline-block text-sm font-medium">{user?.fullName || user?.name || user?.username || "User"}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 rounded-xl">
                <DropdownMenuLabel>
                  <div className="flex flex-col">
                    <p className="font-semibold">{user?.fullName || user?.name || user?.username || "User"}</p>
                    <p className="text-xs text-muted-foreground font-normal">{user?.email || "No email"}</p>
                    <Badge variant="secondary" className="mt-1 w-fit rounded-full text-[10px] py-0 px-2 h-4">
                      {user?.role || "User"}
                    </Badge>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="rounded-lg" onClick={() => navigate(`/${user?.role?.toLowerCase() || 'user'}/profile`)}>
                  <User className="mr-2 h-4 w-4" />
                  Profile
                </DropdownMenuItem>
                <DropdownMenuItem className="rounded-lg" onClick={() => navigate(`/${user?.role?.toLowerCase() || 'user'}/settings`)}>
                  <Settings className="mr-2 h-4 w-4" />
                  Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} className="rounded-lg text-destructive">
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 md:p-6 pb-20 md:pb-6">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      {mobileNavItems &&
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border">
          <div className="grid grid-cols-4 gap-1 p-2">
            {mobileNavItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={`${item.label}-${item.href}`}
                to={item.href}
                className="flex flex-col items-center justify-center p-2 rounded-xl hover:bg-muted transition-colors">
                
                  <Icon className="h-5 w-5 mb-1" />
                  <span className="text-xs">{item.label}</span>
                </Link>);

          })}
          </div>
        </nav>
      }
    </div>);

}