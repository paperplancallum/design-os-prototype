import * as React from 'react'
import * as Popover from '@radix-ui/react-popover'
import { Check, ChevronDown, Search, X } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface MultiSelectOption {
  value: string
  label: string
}

interface MultiSelectComboboxProps {
  options: MultiSelectOption[]
  selected: string[]
  onChange: (selected: string[]) => void
  placeholder?: string
  searchPlaceholder?: string
  className?: string
}

export function MultiSelectCombobox({
  options,
  selected,
  onChange,
  placeholder = 'Select...',
  searchPlaceholder = 'Search...',
  className,
}: MultiSelectComboboxProps) {
  const [open, setOpen] = React.useState(false)
  const [search, setSearch] = React.useState('')

  const filteredOptions = React.useMemo(() => {
    if (!search) return options
    const lower = search.toLowerCase()
    return options.filter(opt => opt.label.toLowerCase().includes(lower))
  }, [options, search])

  const handleToggle = (value: string) => {
    if (selected.includes(value)) {
      onChange(selected.filter(v => v !== value))
    } else {
      onChange([...selected, value])
    }
  }

  const handleSelectAll = () => {
    const visibleValues = filteredOptions.map(opt => opt.value)
    const newSelected = [...new Set([...selected, ...visibleValues])]
    onChange(newSelected)
  }

  const handleDeselectAll = () => {
    const visibleValues = new Set(filteredOptions.map(opt => opt.value))
    onChange(selected.filter(v => !visibleValues.has(v)))
  }

  const visibleSelectedCount = filteredOptions.filter(opt => selected.includes(opt.value)).length
  const allVisibleSelected = visibleSelectedCount === filteredOptions.length && filteredOptions.length > 0

  // Display text for trigger
  const triggerText = selected.length === 0
    ? placeholder
    : selected.length === 1
      ? options.find(opt => opt.value === selected[0])?.label ?? `1 selected`
      : `${selected.length} selected`

  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger asChild>
        <button
          type="button"
          className={cn(
            'inline-flex items-center justify-between gap-2 pl-3 pr-2 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent cursor-pointer min-w-[140px]',
            className
          )}
        >
          <span className={cn(
            'truncate',
            selected.length === 0 && 'text-slate-500 dark:text-slate-400'
          )}>
            {triggerText}
          </span>
          <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
        </button>
      </Popover.Trigger>

      <Popover.Portal>
        <Popover.Content
          align="start"
          sideOffset={4}
          className="z-50 w-[240px] bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-lg shadow-lg overflow-hidden animate-in fade-in-0 zoom-in-95"
        >
          {/* Search Input */}
          <div className="p-2 border-b border-slate-200 dark:border-slate-600">
            <div className="relative">
              <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder={searchPlaceholder}
                className="w-full pl-8 pr-8 py-1.5 text-sm bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-indigo-500"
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

          {/* Select All / Deselect All */}
          <div className="flex items-center gap-1 p-2 border-b border-slate-200 dark:border-slate-600">
            <button
              type="button"
              onClick={handleSelectAll}
              disabled={allVisibleSelected}
              className="flex-1 px-2 py-1 text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 rounded disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Select all
            </button>
            <button
              type="button"
              onClick={handleDeselectAll}
              disabled={visibleSelectedCount === 0}
              className="flex-1 px-2 py-1 text-xs font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Deselect all
            </button>
          </div>

          {/* Options List */}
          <div className="max-h-[200px] overflow-y-auto p-1">
            {filteredOptions.length === 0 ? (
              <div className="px-2 py-3 text-sm text-slate-500 dark:text-slate-400 text-center">
                No results found
              </div>
            ) : (
              filteredOptions.map(option => {
                const isSelected = selected.includes(option.value)
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => handleToggle(option.value)}
                    className="flex items-center gap-2 w-full px-2 py-1.5 text-sm text-left rounded hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-900 dark:text-white"
                  >
                    <div className={cn(
                      'flex items-center justify-center w-4 h-4 border rounded shrink-0',
                      isSelected
                        ? 'bg-indigo-600 border-indigo-600'
                        : 'border-slate-300 dark:border-slate-500'
                    )}>
                      {isSelected && <Check className="w-3 h-3 text-white" />}
                    </div>
                    <span className="truncate">{option.label}</span>
                  </button>
                )
              })
            )}
          </div>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  )
}
