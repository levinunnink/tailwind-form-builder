"use client";

import { useState } from "react";
import Link from "next/link";
import { useFormStore } from "@/store/formStore";
import { FormPreview } from "./FormPreview";
import { FieldPalette } from "./FieldPalette";
import { FieldEditor } from "./FieldEditor";
import { FormSettings } from "./FormSettings";
import { TemplateSelector } from "./TemplateSelector";
import { ExportModal } from "@/components/Export/ExportModal";
import { Button } from "@/components/ui/Button";
import { Icons } from "@/components/ui/Icons";
import Image from "next/image";

export function FormBuilder() {
  const [showSettings, setShowSettings] = useState(false);
  const [showExport, setShowExport] = useState(false);
  const [showTemplates, setShowTemplates] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { fields, selectedFieldId, config, selectField } = useFormStore();

  return (
    <div className="h-screen bg-background flex overflow-hidden relative">
      {/* Left Panel - Form Preview */}
      <div
        className={`flex-1 h-screen overflow-y-auto border-r border-border graph-paper-subtle relative ${config.darkMode ? "" : "preview-light-mode"}`}
        onClick={() => selectField(null)}
      >
        <div className="max-w-2xl mx-auto">
          <FormPreview />
        </div>

        {/* Mobile Menu Button - Top Right */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setSidebarOpen(true);
          }}
          className="lg:hidden fixed top-4 right-4 p-3 bg-card border border-border rounded-lg shadow-lg text-foreground hover:bg-accent transition-colors z-40"
          title="Open Menu"
        >
          <Icons.Menu className="w-6 h-6" />
        </button>

        {/* Floating About Button - Bottom Left */}
        <Link
          href="/about"
          onClick={(e) => {
            e.stopPropagation();
          }}
          className="fixed bottom-4 left-4 p-2 bg-card border border-border rounded-full shadow-md text-muted-foreground hover:text-foreground hover:bg-accent transition-colors z-40"
          title="About"
        >
          <Image src={"/info.png"} alt="info" width={60} height={60} />
        </Link>
      </div>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Right Panel - Sidebar */}
      <div className={`
        w-80 bg-card h-screen flex flex-col flex-shrink-0 shadow-[-4px_0_12px_rgba(0,0,0,0.08)]
        lg:relative fixed right-0 top-0 z-50
        transition-transform duration-300 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'}
      `}>
        {/* Mobile Close Button */}
        <button
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden absolute top-4 right-4 p-2 text-muted-foreground hover:text-foreground hover:bg-accent rounded z-10"
          title="Close"
        >
          <Icons.X className="w-5 h-5" />
        </button>

        {/* Top - Settings & Templates */}
        <div className="relative bg-card dark:bg-card border-b border-border">

          <div className="p-4 space-y-3">
          <h1 className="text-2xl text-foreground">
            Tailwind Form Builder
          </h1>
          <h2 className="text-sm">
            Create beautiful, responsive HTML forms in minutes with our free drag-and-drop form builder.
            Built for Tailwind CSS, export clean code for HTML, React, or Vue. No signup or login required.
          </h2>
          <div className="flex flex-row space-x-3 items-center">
            <a
              href="https://github.com/levinunnink/tailwind-form-builder"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              <Icons.GitHub className="w-3.5 h-3.5" />
              Star on GitHub
            </a>
            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              <Icons.Info className="w-3.5 h-3.5" />
              Learn more
            </Link>
          </div>
          </div>
        </div>

        {/* Middle - Field Palette (scrollable) */}
        <div className="flex-1 p-4 overflow-y-auto">
          <FieldPalette />
        </div>

        {/* Bottom - Export Button (fixed) */}

         <div className="p-4 border-t border-border">
          <Button variant="outline" size="sm" className="w-full justify-center" onClick={() => setShowSettings(true)}>
            <Icons.Settings className="w-4 h-4 mr-2" />
            Form Settings
          </Button>
        </div>
        <div className="p-4 border-t border-border">
          <Button
            variant="ghost"
            className="w-full !bg-foreground !text-background hover:!bg-foreground/80"
            onClick={() => setShowExport(true)}
            disabled={fields.length === 0}
          >
            <Icons.Code className="w-4 h-4 mr-2" />
            Export Code
          </Button>
        </div>
      </div>

      {/* Slide-out Field Editor */}
      {selectedFieldId && <FieldEditor />}

      {/* Settings Panel */}
      {showSettings && <FormSettings onClose={() => setShowSettings(false)} />}

      {/* Export Modal */}
      {showExport && <ExportModal onClose={() => setShowExport(false)} />}

      {/* Template Selector Modal */}
      {showTemplates && <TemplateSelector onClose={() => setShowTemplates(false)} />}
    </div>
  );
}
