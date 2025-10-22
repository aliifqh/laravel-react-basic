import * as React from "react"
import { Check, ChevronsUpDown } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

interface SelectOption {
  value: string
  label: string
}

interface SelectCellProps {
  value: string
  options: SelectOption[]
  onChange: (value: string) => void
  disabled?: boolean
  placeholder?: string
}

export function SelectCell({ 
  value, 
  options, 
  onChange, 
  disabled = false,
  placeholder = "Select option..."
}: SelectCellProps) {
  const [open, setOpen] = React.useState(false)
  
  const selectedOption = options.find(option => option.value === value)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full justify-between"
          disabled={disabled}
        >
          {selectedOption ? selectedOption.label : placeholder}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-full p-0">
        <Command>
          <CommandInput placeholder="Search option..." />
          <CommandList>
            <CommandEmpty>No option found.</CommandEmpty>
            <CommandGroup>
              {options.map((option) => (
                <CommandItem
                  key={option.value}
                  value={option.value}
                  onSelect={(currentValue) => {
                    onChange(currentValue === value ? "" : currentValue)
                    setOpen(false)
                  }}
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      value === option.value ? "opacity-100" : "opacity-0"
                    )}
                  />
                  {option.label}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}

// Column definition helper for select dropdown
export const createSelectColumn = <TData,>(
  accessorKey: keyof TData,
  header: string,
  options: SelectOption[],
  config?: {
    disabled?: boolean
    placeholder?: string
    onChange?: (row: TData, value: string) => void
  }
) => ({
  accessorKey: accessorKey as string,
  header,
  cell: ({ row, table }: any) => {
    const value = row.getValue(accessorKey as string)
    const handleChange = (newValue: string) => {
      if (config?.onChange) {
        config.onChange(row.original, newValue)
      }
      // Update the table data
      table.options.meta?.updateData?.(row.index, accessorKey as string, newValue)
    }
    
    return (
      <SelectCell
        value={value}
        options={options}
        onChange={handleChange}
        disabled={config?.disabled}
        placeholder={config?.placeholder}
      />
    )
  },
})
