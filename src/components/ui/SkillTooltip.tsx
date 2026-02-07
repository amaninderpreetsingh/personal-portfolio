import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Skill } from '@/types'
import { projects } from '@/config'

interface SkillTooltipProps {
    skill: Skill
    children: React.ReactNode
}

export function SkillTooltip({ skill, children }: SkillTooltipProps) {
    const [isHovered, setIsHovered] = useState(false)
    const tooltipRef = useRef<HTMLDivElement>(null)

    // If no proof of work, just render children without tooltip
    if (!skill.proofOfWork) {
        return <>{children}</>
    }

    const { proofOfWork } = skill
    const relatedProjects = projects.filter(p => proofOfWork.projects.includes(p.id))

    return (
        <div
            className="relative inline-block"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            ref={tooltipRef}
        >
            {children}

            <AnimatePresence>
                {isHovered && (
                    <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-50 pointer-events-none"
                        style={{ minWidth: '280px', maxWidth: '320px' }}
                    >
                        <div className="bg-card/95 backdrop-blur-xl border border-white/20 rounded-xl p-4 shadow-2xl">
                            {/* Skill Name Header */}
                            <div className="flex items-center gap-2 mb-3 pb-2 border-b border-white/10">
                                <div className="w-2 h-2 rounded-full bg-(--color-primary) animate-pulse" />
                                <h4 className="font-semibold text-sm text-(--color-foreground)">
                                    {skill.name}
                                </h4>
                            </div>

                            {/* Experience Context */}
                            <p className="text-xs text-(--color-muted-foreground) mb-3 leading-relaxed">
                                {proofOfWork.context}
                            </p>

                            {/* Related Projects */}
                            {relatedProjects.length > 0 && (
                                <div className="space-y-1.5">
                                    <p className="text-xs font-medium text-(--color-foreground)/70 mb-2">
                                        Used in {relatedProjects.length} project{relatedProjects.length > 1 ? 's' : ''}:
                                    </p>
                                    <div className="space-y-1">
                                        {relatedProjects.slice(0, 4).map((project) => (
                                            <div
                                                key={project.id}
                                                className="flex items-start gap-2 text-xs"
                                            >
                                                <div className="w-1 h-1 rounded-full bg-(--color-primary)/60 mt-1.5 flex-shrink-0" />
                                                <span className="text-(--color-foreground)/80 leading-tight">
                                                    {project.title}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Arrow pointer */}
                            <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-px">
                                <div className="w-3 h-3 rotate-45 bg-card/95 border-r border-b border-white/20" />
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
