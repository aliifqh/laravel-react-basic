import * as React from "react"
import { format } from "date-fns"
import { Calendar as CalendarIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

interface DatePickerCellProps {
  value: Date | string | null
  onChange: (value: Date | undefined) => void
  disabled?: boolean
}

export function DatePickerCell({ 
  value, 
  onChange, 
  disabled = false 
}: DatePickerCellProps) {
  const [open, setOpen] = React.useState(false)
  
  const dateValue = React.useMemo(() => {
    if (!value) return undefined
    if (typeof value === 'string') return new Date(value)
    return value
  }, [value])

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className={cn(
            "w-full justify-start text-left font-normal",
            !dateValue && "text-muted-foreground"
          )}
          disabled={disabled}
        >
          <CalendarIcon className="mr-2 h-4 w-4" />
          {dateValue ? format(dateValue, "PPP") : <span>Pick a date</span>}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="single"
          selected={dateValue}
          onSelect={(date) => {
            onChange(date)
            setOpen(false)
          }}
          disabled={(date) => date < new Date("1900-01-01")}
          initialFocus
        />
      </PopoverContent>
    </Popover>
  )
}

// Column definition helper for date picker
export const createDatePickerColumn = <TData,>(
  accessorKey: keyof TData,
  header: string,
  options?: {
    disabled?: boolean
    onChange?: (row: TData, value: Date | undefined) => void
  }
) => ({
  accessorKey: accessorKey as string,
  header,
  cell: ({ row, table }: any) => {
    const value = row.getValue(accessorKey as string)
    const handleChange = (newValue: Date | undefined) => {
      if (options?.onChange) {
        options.onChange(row.original, newValue)
      }
      // Update the table data
      table.options.meta?.updateData?.(row.index, accessorKey as string, newValue)
    }
    
    return (
      <DatePickerCell
        value={value}
        onChange={handleChange}
        disabled={options?.disabled}
      />
    )
  },
})
