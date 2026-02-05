import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Check } from 'lucide-react'
import { cn } from '@/lib/utils'

interface DropdownOption {
    value: string
    label: string
}

interface DropdownProps {
    options: DropdownOption[]
    value: string
    onChange: (value: string) => void
    label?: string
    placeholder?: string
    className?: string
}

export function Dropdown({
    options,
    value,
    onChange,
    label,
    placeholder = 'Select option',
    className,
}: DropdownProps) {
    const [isOpen, setIsOpen] = useState(false)
    const ref = useRef<HTMLDivElement>(null)

    const selectedOption = options.find((opt) => opt.value === value)

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (ref.current && !ref.current.contains(event.target as Node)) {
                setIsOpen(false)
            }
        }

        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    return (
        <div ref={ref} className={cn('relative', className)}>
            {label && (
                <label className="block text-xs font-medium text-(--color-muted-foreground) mb-1.5 ml-1">
                    {label}
                </label>
            )}

            <button
                onClick={() => setIsOpen(!isOpen)}
                className={cn(
                    'w-full flex items-center justify-between px-4 py-2.5 rounded-xl border transition-all duration-200',
                    'bg-card/30 backdrop-blur-md text-sm font-medium',
                    isOpen
                        ? 'border-(--color-primary) ring-2 ring-(--color-primary)/20'
                        : 'border-white/10 hover:border-white/20 hover:bg-card/40'
                )}
            >
                <span className={selectedOption ? 'text-(--color-foreground)' : 'text-(--color-muted-foreground)'}>
                    {selectedOption ? selectedOption.label : placeholder}
                </span>
                <ChevronDown
                    className={cn(
                        'w-4 h-4 text-(--color-muted-foreground) transition-transform duration-200',
                        isOpen && 'rotate-180'
                    )}
                />
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="absolute z-50 w-full mt-2 overflow-hidden rounded-xl border border-white/10 bg-card/80 backdrop-blur-xl shadow-xl ring-1 ring-black/5"
                    >
                        <div className="p-1 max-h-60 overflow-y-auto custom-scrollbar">
                            {options.map((option) => (
                                <button
                                    key={option.value}
                                    onClick={() => {
                                        onChange(option.value)
                                        setIsOpen(false)
                                    }}
                                    className={cn(
                                        'w-full flex items-center justify-between px-3 py-2 text-sm rounded-lg transition-colors',
                                        option.value === value
                                            ? 'bg-(--color-primary)/10 text-(--color-primary)'
                                            : 'text-(--color-foreground) hover:bg-white/5'
                                    )}
                                >
                                    {option.label}
                                    {option.value === value && <Check className="w-4 h-4" />}
                                </button>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
