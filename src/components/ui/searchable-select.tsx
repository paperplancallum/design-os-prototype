import * as React from 'react'
import * as Popover from '@radix-ui/react-popover'
import { Check, ChevronDown, Search, X } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface SelectOption {
  value: string
  label: string
  description?: string
  icon?: React.ReactNode
}

export interface SelectGroup {
  label: string
  options: SelectOption[]
}

interface SearchableSelectProps {
  options: SelectOption[] | SelectGroup[]
  value: string
  onChange: (value: string) => void
  placeholder?: string
  searchPlaceholder?: string
  className?: string
  disabled?: boolean
  /** Show "Add New" option at bottom */
  onAddNew?: () => void
  addNewLabel?: string
}

function isGrouped(options: SelectOption[] | SelectGroup[]): options is SelectGroup[] {
  return options.length > 0 && 'options' in options[0]
}

export function SearchableSelect({
  options,
  value,
  onChange,
  placeholder = 'Select...',
  searchPlaceholder = 'Search...',
  className,
  disabled = false,
  onAddNew,
  addNewLabel = '+ Add New',
}: SearchableSelectProps) {
  const [open, setOpen] = React.useState(false)
  const [search, setSearch] = React.useState('')

  // Flatten options for searching
  const allOptions = React.useMemo(() => {
    if (isGrouped(options)) {
      return options.flatMap(group => group.options)
    }
    return options
  }, [options])

  // Filter options based on search
  const filteredOptions = React.useMemo(() => {
    const lower = search.toLowerCase()

    if (isGrouped(options)) {
      return options
        .map(group => ({
          ...group,
          options: group.options.filter(opt =>
            opt.label.toLowerCase().includes(lower) ||
            opt.description?.toLowerCase().includes(lower)
          ),
        }))
        .filter(group => group.options.length > 0)
    }

    return options.filter(opt =>
      opt.label.toLowerCase().includes(lower) ||
      opt.description?.toLowerCase().includes(lower)
    )
  }, [options, search])

  const selectedOption = allOptions.find(opt => opt.value === value)

  const handleSelect = (optionValue: string) => {
    onChange(optionValue)
    setOpen(false)
    setSearch('')
  }

  const renderOption = (option: SelectOption) => {
    const isSelected = value === option.value
    return (
      <button
        key={option.value}
        type="button"
        onClick={() => handleSelect(option.value)}
        className={cn(
          'flex items-center gap-2 w-full px-3 py-2 text-sm text-left rounded-md',
          'hover:bg-slate-100 dark:hover:bg-slate-700',
          isSelected && 'bg-indigo-50 dark:bg-indigo-900/30'
        )}
      >
        {option.icon && (
          <span className="text-slate-400 shrink-0">{option.icon}</span>
        )}
        <div className="flex-1 min-w-0">
          <p className={cn(
            'truncate',
            isSelected ? 'text-indigo-600 dark:text-indigo-400 font-medium' : 'text-slate-900 dark:text-white'
          )}>
            {option.label}
          </p>
          {option.description && (
            <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
              {option.description}
            </p>
          )}
        </div>
        {isSelected && (
          <Check className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
        )}
      </button>
    )
  }

  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger asChild>
        <button
          type="button"
          disabled={disabled}
          className={cn(
            'flex items-center justify-between gap-2 w-full px-3 py-2',
            'bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg',
            'text-sm text-left',
            'focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent',
            'disabled:opacity-50 disabled:cursor-not-allowed',
            className
          )}
        >
          <span className={cn(
            'truncate flex-1',
            !selectedOption && 'text-slate-500 dark:text-slate-400'
          )}>
            {selectedOption?.label ?? placeholder}
          </span>
          <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
        </button>
      </Popover.Trigger>

      <Popover.Portal>
        <Popover.Content
          align="start"
          sideOffset={4}
          className="z-50 w-[var(--radix-popover-trigger-width)] min-w-[200px] bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-lg shadow-lg overflow-hidden animate-in fade-in-0 zoom-in-95"
        >
          {/* Search Input */}
          <div className="p-2 border-b border-slate-200 dark:border-slate-600">
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder={searchPlaceholder}
                className="w-full pl-9 pr-8 py-2 text-sm bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-md text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                autoFocus
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Options List */}
          <div className="max-h-[280px] overflow-y-auto p-1">
            {isGrouped(filteredOptions) ? (
              filteredOptions.length === 0 ? (
                <div className="px-3 py-4 text-sm text-slate-500 dark:text-slate-400 text-center">
                  No results found
                </div>
              ) : (
                filteredOptions.map((group, index) => (
                  <div key={group.label}>
                    {index > 0 && <div className="my-1 border-t border-slate-200 dark:border-slate-700" />}
                    <div className="px-3 py-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      {group.label}
                    </div>
                    {group.options.map(renderOption)}
                  </div>
                ))
              )
            ) : (
              (filteredOptions as SelectOption[]).length === 0 ? (
                <div className="px-3 py-4 text-sm text-slate-500 dark:text-slate-400 text-center">
                  No results found
                </div>
              ) : (
                (filteredOptions as SelectOption[]).map(renderOption)
              )
            )}
          </div>

          {/* Add New Option */}
          {onAddNew && (
            <>
              <div className="border-t border-slate-200 dark:border-slate-700" />
              <div className="p-1">
                <button
                  type="button"
                  onClick={() => {
                    onAddNew()
                    setOpen(false)
                    setSearch('')
                  }}
                  className="flex items-center gap-2 w-full px-3 py-2 text-sm text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 rounded-md"
                >
                  {addNewLabel}
                </button>
              </div>
            </>
          )}
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  )
}
