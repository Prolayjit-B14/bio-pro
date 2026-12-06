import { useEffect } from 'react';
import { BookOpen, ExternalLink, Github, Users, Wrench, X } from 'lucide-react';
import type { ContentBlock } from '../types/platform';
import { ResilientImage } from './ResilientImage';
import { TechnicalDiagram } from './TechnicalDiagram';

interface ProjectDetailModalProps {
  project: ContentBlock | null;
  onClose: () => void;
  accentColor?: string;
  onTrackClick?: (project: ContentBlock, label: string) => void;
}

export function ProjectDetailModal({
  project,
  onClose,
  accentColor = '#2563EB',
  onTrackClick,
}: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={`Project details: ${project.title}`}
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl bg-white text-neutral-900 rounded-2xl border border-neutral-200 overflow-hidden shadow-2xl my-auto max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Visual Header */}
        <div className="relative h-56 sm:h-72 w-full bg-slate-950 shrink-0">
          {project.imageUrl ? (
            <ResilientImage
              src={project.imageUrl}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <TechnicalDiagram
              type={project.meta.diagramType || 'rtl'}
              title={project.title}
              accentColor={accentColor}
            />
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute top-4 right-4 p-2 rounded-lg bg-black/70 text-white hover:bg-black transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Structured Details */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-technical text-neutral-500 mb-2">
              <span>{project.category}</span>
              {project.meta.projectStatus && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{project.meta.projectStatus}</span>
                </>
              )}
              {project.meta.year && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{project.meta.year}</span>
                </>
              )}
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950">
              {project.title}
            </h2>
            {project.subtitle && (
              <p className="text-base text-neutral-600 mt-1">{project.subtitle}</p>
            )}
          </div>

          <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
            {project.summary}
          </p>

          {/* Key Metadata Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-4 border-y border-neutral-200">
            <div>
              <p className="text-xs text-neutral-500 flex items-center gap-1.5">
                <Wrench className="w-3.5 h-3.5" />
                My Role
              </p>
              <p className="text-sm font-semibold text-neutral-900 mt-1">
                {project.meta.role || 'Lead Engineer'}
              </p>
            </div>
            <div>
              <p className="text-xs text-neutral-500 flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5" />
                Team Structure
              </p>
              <p className="text-sm font-semibold text-neutral-900 mt-1">
                {project.meta.team || 'Individual Project'}
              </p>
            </div>
            <div>
              <p className="text-xs text-neutral-500">Measured Outcome</p>
              <p className="text-sm font-semibold text-neutral-900 mt-1">
                {project.meta.metric || 'Verified Prototype'}
              </p>
            </div>
          </div>

          {/* Technology Stack as clean unboxed typographic list */}
          {project.tags.length > 0 && (
            <div>
              <p className="text-xs font-medium text-neutral-500 mb-1.5">
                Technology Stack
              </p>
              <p className="text-sm font-technical text-neutral-800">
                {project.tags.join(' · ')}
              </p>
            </div>
          )}

          {/* Action Links */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            {project.externalUrl && (
              <a
                href={project.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => onTrackClick?.(project, `${project.title} (GitHub)`)}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white rounded-lg transition-opacity hover:opacity-90"
                style={{ backgroundColor: accentColor }}
              >
                <Github className="w-4 h-4" />
                GitHub Repository
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => onTrackClick?.(project, `${project.title} (Demo)`)}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold border border-neutral-300 text-neutral-900 rounded-lg hover:bg-neutral-50 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                Live Demo
              </a>
            )}
            {project.docUrl && (
              <a
                href={project.docUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => onTrackClick?.(project, `${project.title} (Docs)`)}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold border border-neutral-300 text-neutral-900 rounded-lg hover:bg-neutral-50 transition-colors"
              >
                <BookOpen className="w-4 h-4" />
                Documentation
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
