import { ColumnDef } from "@tanstack/react-table"
import { ArrowUpDown, MoreHorizontal } from "lucide-react"
import { useState, useEffect } from "react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { ServerSideDataTable } from "@/components/ui/server-side-data-table"
import { createDatePickerColumn } from "@/components/ui/data-table-columns/date-picker-column"
import { createSelectColumn } from "@/components/ui/data-table-columns/select-column"

// Sample data type
export type User = {
  id: string
  name: string
  email: string
  status: "active" | "inactive" | "pending"
  role: "admin" | "user" | "moderator"
  createdAt: Date
  lastLogin: Date
  department: "engineering" | "marketing" | "sales" | "support"
}

// Sample data
const sampleData: User[] = [
  {
    id: "1",
    name: "John Doe",
    email: "john@example.com",
    status: "active",
    role: "admin",
    createdAt: new Date("2023-01-15"),
    lastLogin: new Date("2024-01-20"),
    department: "engineering",
  },
  {
    id: "2",
    name: "Jane Smith",
    email: "jane@example.com",
    status: "inactive",
    role: "user",
    createdAt: new Date("2023-02-10"),
    lastLogin: new Date("2023-12-15"),
    department: "marketing",
  },
  {
    id: "3",
    name: "Bob Johnson",
    email: "bob@example.com",
    status: "pending",
    role: "moderator",
    createdAt: new Date("2023-03-05"),
    lastLogin: new Date("2024-01-18"),
    department: "sales",
  },
]

// Status options for select
const statusOptions = [
  { value: "active", label: "Active" },
  { value: "inactive", label: "Inactive" },
  { value: "pending", label: "Pending" },
]

// Role options for select
const roleOptions = [
  { value: "admin", label: "Admin" },
  { value: "user", label: "User" },
  { value: "moderator", label: "Moderator" },
]

// Department options for select
const departmentOptions = [
  { value: "engineering", label: "Engineering" },
  { value: "marketing", label: "Marketing" },
  { value: "sales", label: "Sales" },
  { value: "support", label: "Support" },
]

// Column definitions with custom types
export const userColumns: ColumnDef<User>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "name",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Name
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      )
    },
  },
  {
    accessorKey: "email",
    header: "Email",
  },
  // Custom select column for status
  ...createSelectColumn<User>(
    "status",
    "Status",
    statusOptions,
    {
      onChange: (row, value) => {
        console.log(`Status changed for ${row.name} to ${value}`)
        // Here you would typically make an API call to update the status
      }
    }
  ),
  // Custom select column for role
  ...createSelectColumn<User>(
    "role",
    "Role",
    roleOptions,
    {
      onChange: (row, value) => {
        console.log(`Role changed for ${row.name} to ${value}`)
        // Here you would typically make an API call to update the role
      }
    }
  ),
  // Custom select column for department
  ...createSelectColumn<User>(
    "department",
    "Department",
    departmentOptions,
    {
      onChange: (row, value) => {
        console.log(`Department changed for ${row.name} to ${value}`)
        // Here you would typically make an API call to update the department
      }
    }
  ),
  // Custom date picker column for created date
  ...createDatePickerColumn<User>(
    "createdAt",
    "Created Date",
    {
      onChange: (row, value) => {
        console.log(`Created date changed for ${row.name} to ${value}`)
        // Here you would typically make an API call to update the date
      }
    }
  ),
  // Custom date picker column for last login
  ...createDatePickerColumn<User>(
    "lastLogin",
    "Last Login",
    {
      onChange: (row, value) => {
        console.log(`Last login changed for ${row.name} to ${value}`)
        // Here you would typically make an API call to update the date
      }
    }
  ),
  {
    id: "actions",
    enableHiding: false,
    cell: ({ row }) => {
      const user = row.original

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuItem
              onClick={() => navigator.clipboard.writeText(user.id)}
            >
              Copy user ID
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>View profile</DropdownMenuItem>
            <DropdownMenuItem>Edit user</DropdownMenuItem>
            <DropdownMenuItem className="text-red-600">
              Delete user
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )
    },
  },
]

// Example usage component with server-side pagination
export function AdvancedDataTableExample() {
  const [data, setData] = useState<User[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [totalItems, setTotalItems] = useState(0)
  const [searchValue, setSearchValue] = useState("")
  const [sorting, setSorting] = useState<any[]>([])
  const [filters, setFilters] = useState<any[]>([])

  // Simulate server-side data fetching
  const fetchData = async () => {
    setIsLoading(true)
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Simulate server response
    const startIndex = (currentPage - 1) * pageSize
    const endIndex = startIndex + pageSize
    const filteredData = sampleData.filter(user => 
      user.name.toLowerCase().includes(searchValue.toLowerCase()) ||
      user.email.toLowerCase().includes(searchValue.toLowerCase())
    )
    
    setData(filteredData.slice(startIndex, endIndex))
    setTotalItems(filteredData.length)
    setIsLoading(false)
  }

  useEffect(() => {
    fetchData()
  }, [currentPage, pageSize, searchValue, sorting, filters])

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
  }

  const handlePageSizeChange = (newPageSize: number) => {
    setPageSize(newPageSize)
    setCurrentPage(1) // Reset to first page when changing page size
  }

  const handleSearchChange = (value: string) => {
    setSearchValue(value)
    setCurrentPage(1) // Reset to first page when searching
  }

  const handleSortingChange = (newSorting: any[]) => {
    setSorting(newSorting)
    setCurrentPage(1) // Reset to first page when sorting
  }

  const handleFiltersChange = (newFilters: any[]) => {
    setFilters(newFilters)
    setCurrentPage(1) // Reset to first page when filtering
  }

  const pageCount = Math.ceil(totalItems / pageSize)

  return (
    <div className="container mx-auto py-10">
      <h2 className="text-2xl font-bold mb-6">Advanced Data Table Example</h2>
      <p className="text-muted-foreground mb-6">
        This example demonstrates custom column types (date picker, select dropdown) 
        and server-side pagination with search functionality.
      </p>
      
      <ServerSideDataTable
        columns={userColumns}
        data={data}
        pageCount={pageCount}
        currentPage={currentPage}
        pageSize={pageSize}
        totalItems={totalItems}
        onPageChange={handlePageChange}
        onPageSizeChange={handlePageSizeChange}
        onSortingChange={handleSortingChange}
        onColumnFiltersChange={handleFiltersChange}
        isLoading={isLoading}
        searchValue={searchValue}
        onSearchChange={handleSearchChange}
        searchPlaceholder="Search users..."
      />
    </div>
  )
}
