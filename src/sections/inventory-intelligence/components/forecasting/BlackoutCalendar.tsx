/**
 * Blackout Calendar Component
 *
 * Monthly calendar view showing blackout days with color-coded status.
 * Click to toggle day status, hover for details.
 */

import * as React from 'react'
import type { BlackoutDay, SalesHistoryEntry } from '../../../../../product/sections/inventory-intelligence/types'
import { formatBlackoutReason } from '../../utils/forecasting'

export interface BlackoutCalendarProps {
  salesHistory: SalesHistoryEntry[]
  blackoutDays: BlackoutDay[]
  onDayToggle?: (date: string, blackoutDay?: BlackoutDay) => void
  selectedDate?: string | null
  month?: Date
  onMonthChange?: (month: Date) => void
}

interface CalendarDay {
  date: string
  dayOfMonth: number
  isCurrentMonth: boolean
  salesValue?: number
  blackout?: BlackoutDay
}

export function BlackoutCalendar({
  salesHistory,
  blackoutDays,
  onDayToggle,
  selectedDate,
  month: controlledMonth,
  onMonthChange
}: BlackoutCalendarProps) {
  // Default to the most recent month in the data
  const defaultMonth = React.useMemo(() => {
    if (salesHistory.length === 0) return new Date()
    const lastDate = salesHistory[salesHistory.length - 1].date
    return new Date(lastDate + 'T00:00:00')
  }, [salesHistory])

  const [internalMonth, setInternalMonth] = React.useState(defaultMonth)
  const currentMonth = controlledMonth || internalMonth

  const handleMonthChange = (newMonth: Date) => {
    if (onMonthChange) {
      onMonthChange(newMonth)
    } else {
      setInternalMonth(newMonth)
    }
  }

  // Create lookup maps
  const salesMap = React.useMemo(() =>
    new Map(salesHistory.map(s => [s.date, s.unitsSold])),
    [salesHistory]
  )

  const blackoutMap = React.useMemo(() =>
    new Map(blackoutDays.map(b => [b.date, b])),
    [blackoutDays]
  )

  // Generate calendar days for current month
  const calendarDays: CalendarDay[] = React.useMemo(() => {
    const year = currentMonth.getFullYear()
    const month = currentMonth.getMonth()

    // Get first day of month and how many days
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startDayOfWeek = firstDay.getDay()

    // Get days from previous month to fill first week
    const prevMonthLastDay = new Date(year, month, 0).getDate()
    const prevMonthDays = startDayOfWeek

    const days: CalendarDay[] = []

    // Previous month days
    for (let i = prevMonthDays - 1; i >= 0; i--) {
      const date = new Date(year, month - 1, prevMonthLastDay - i)
      const dateStr = date.toISOString().split('T')[0]
      days.push({
        date: dateStr,
        dayOfMonth: prevMonthLastDay - i,
        isCurrentMonth: false,
        salesValue: salesMap.get(dateStr),
        blackout: blackoutMap.get(dateStr)
      })
    }

    // Current month days
    for (let i = 1; i <= daysInMonth; i++) {
      const date = new Date(year, month, i)
      const dateStr = date.toISOString().split('T')[0]
      days.push({
        date: dateStr,
        dayOfMonth: i,
        isCurrentMonth: true,
        salesValue: salesMap.get(dateStr),
        blackout: blackoutMap.get(dateStr)
      })
    }

    // Next month days to complete the grid (6 rows)
    const remainingDays = 42 - days.length
    for (let i = 1; i <= remainingDays; i++) {
      const date = new Date(year, month + 1, i)
      const dateStr = date.toISOString().split('T')[0]
      days.push({
        date: dateStr,
        dayOfMonth: i,
        isCurrentMonth: false,
        salesValue: salesMap.get(dateStr),
        blackout: blackoutMap.get(dateStr)
      })
    }

    return days
  }, [currentMonth, salesMap, blackoutMap])

  // Navigation handlers
  const goToPrevMonth = () => {
    const newMonth = new Date(currentMonth)
    newMonth.setMonth(newMonth.getMonth() - 1)
    handleMonthChange(newMonth)
  }

  const goToNextMonth = () => {
    const newMonth = new Date(currentMonth)
    newMonth.setMonth(newMonth.getMonth() + 1)
    handleMonthChange(newMonth)
  }

  // Format month header
  const monthLabel = currentMonth.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric'
  })

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  return (
    <div className="space-y-3">
      {/* Month navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={goToPrevMonth}
          className="p-1.5 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
        >
          <svg className="w-5 h-5 text-stone-600 dark:text-stone-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>

        <h3 className="font-medium text-stone-900 dark:text-stone-100">
          {monthLabel}
        </h3>

        <button
          onClick={goToNextMonth}
          className="p-1.5 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
        >
          <svg className="w-5 h-5 text-stone-600 dark:text-stone-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
      </div>

      {/* Calendar grid */}
      <div className="border border-stone-200 dark:border-stone-700 rounded-lg overflow-hidden">
        {/* Week day headers */}
        <div className="grid grid-cols-7 bg-stone-50 dark:bg-stone-800 border-b border-stone-200 dark:border-stone-700">
          {weekDays.map(day => (
            <div
              key={day}
              className="py-2 text-center text-xs font-medium text-stone-500 dark:text-stone-400"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Days grid */}
        <div className="grid grid-cols-7">
          {calendarDays.map((day, index) => {
            const isSelected = day.date === selectedDate
            const hasData = day.salesValue !== undefined

            // Determine background color
            let bgClass = 'bg-white dark:bg-stone-900'
            let borderClass = ''

            if (day.blackout) {
              if (day.blackout.action === 'exclude') {
                bgClass = 'bg-red-50 dark:bg-red-900/20'
                borderClass = 'ring-2 ring-inset ring-red-300 dark:ring-red-700'
              } else if (day.blackout.action === 'flag-for-review') {
                bgClass = 'bg-orange-50 dark:bg-orange-900/20'
                borderClass = 'ring-2 ring-inset ring-orange-300 dark:ring-orange-700'
              } else if (day.blackout.action === 'include-as-is') {
                bgClass = 'bg-green-50 dark:bg-green-900/20'
              }
            }

            return (
              <button
                key={day.date}
                onClick={() => hasData && onDayToggle?.(day.date, day.blackout)}
                disabled={!hasData || !onDayToggle}
                className={`
                  relative p-2 min-h-[60px] border-b border-r border-stone-100 dark:border-stone-800
                  ${!day.isCurrentMonth ? 'opacity-40' : ''}
                  ${bgClass}
                  ${borderClass}
                  ${isSelected ? 'ring-2 ring-lime-500' : ''}
                  ${hasData && onDayToggle ? 'cursor-pointer hover:bg-stone-50 dark:hover:bg-stone-800' : 'cursor-default'}
                  transition-colors
                `}
                title={day.blackout ? `${formatBlackoutReason(day.blackout.reason)}: ${day.blackout.notes}` : undefined}
              >
                {/* Day number */}
                <div className={`
                  text-xs font-medium
                  ${day.isCurrentMonth ? 'text-stone-900 dark:text-stone-100' : 'text-stone-400 dark:text-stone-600'}
                `}>
                  {day.dayOfMonth}
                </div>

                {/* Sales value */}
                {hasData && (
                  <div className="mt-1 text-xs text-stone-500 dark:text-stone-400">
                    {day.salesValue}
                  </div>
                )}

                {/* Status indicator */}
                {day.blackout && (
                  <div className="absolute top-1 right-1">
                    {day.blackout.action === 'exclude' && (
                      <div className="w-2 h-2 rounded-full bg-red-500" />
                    )}
                    {day.blackout.action === 'flag-for-review' && (
                      <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
                    )}
                    {day.blackout.action === 'include-as-is' && (
                      <div className="w-2 h-2 rounded-full bg-green-500" />
                    )}
                  </div>
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 text-xs text-stone-500 dark:text-stone-400">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <span>Excluded</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-orange-500" />
          <span>Review needed</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-green-500" />
          <span>Included</span>
        </div>
      </div>
    </div>
  )
}

export default BlackoutCalendar
