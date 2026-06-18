"use client";

import { useState } from "react";

const placementsConfig = [
  { key: "belowHeader", label: "Below Header", desc: "Appears after the navigation bar on every page" },
  { key: "beforeContent", label: "Before Content", desc: "Appears before the main content on blog posts" },
  { key: "afterParagraph", label: "After Paragraph", desc: "Appears after specific paragraphs in blog posts", hasParagraphOpts: true },
  { key: "sidebar", label: "Sidebar", desc: "Appears in the sidebar area" },
  { key: "beforeFooter", label: "Before Footer", desc: "Appears before the footer on every page" },
];

export default function AdsPage() {
  const [config, setConfig] = useState<any>(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useState(() => {
    fetch("/admin/api/ads")
      .then((r) => r.json())
      .then((data) => {
        const placements = data.placements || {};
        for (const p of placementsConfig) {
          if (!placements[p.key]) {
            placements[p.key] = { enabled: false, code: "", paragraphTargets: p.key === "afterParagraph" ? "3" : "" };
          }
        }
        data.placements = placements;
        setConfig(data);
      });
  });

  const handleSave = async () => {
    setSaving(true);
    await fetch("/admin/api/ads", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(config),
    });
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const updatePlacement = (key: string, field: string, value: any) => {
    setConfig({
      ...config,
      placements: {
        ...config.placements,
        [key]: { ...config.placements[key], [field]: value },
      },
    });
  };

  if (!config) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="flex items-center gap-3 text-gray-500">
          <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          Loading...
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Ads Manager</h2>
          <p className="text-gray-500 mt-1">Script injection, ad placements, and ads.txt editor</p>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="inline-flex items-center gap-2 bg-primary-600 text-white text-sm font-medium px-5 py-2.5 rounded-xl hover:bg-primary-700 disabled:opacity-50 transition-colors shadow-lg shadow-primary-600/20"
        >
          {saving ? (
            <><svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>Saving...</>
          ) : saved ? (
            <><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>Saved!</>
          ) : (
            <><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" /></svg>Save All Changes</>
          )}
        </button>
      </div>

      <div className="space-y-6">

        {/* === Script Injection === */}
        <section className="bg-white rounded-2xl border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-1">Script Injection</h3>
          <p className="text-sm text-gray-500 mb-5">Inject custom scripts into specific positions on every page</p>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                {"<head>"} Scripts
              </label>
              <textarea
                rows={4}
                value={config.headScripts}
                onChange={(e) => setConfig({ ...config, headScripts: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm font-mono focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                placeholder="<script>console.log('head script');</script>"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                {"<body>"} Scripts (top)
              </label>
              <textarea
                rows={4}
                value={config.bodyScripts}
                onChange={(e) => setConfig({ ...config, bodyScripts: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm font-mono focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                placeholder="<script>console.log('body script');</script>"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                {"<footer>"} / Before {"</body>"} Scripts
              </label>
              <textarea
                rows={4}
                value={config.footerScripts}
                onChange={(e) => setConfig({ ...config, footerScripts: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm font-mono focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                placeholder="<script>console.log('footer script');</script>"
              />
            </div>
          </div>
        </section>

        {/* === Ad Placements === */}
        <section className="bg-white rounded-2xl border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-1">Ad Placements</h3>
          <p className="text-sm text-gray-500 mb-5">Insert ad codes at specific positions on your site</p>

          <div className="space-y-4">
            {placementsConfig.map(({ key, label, desc, hasParagraphOpts }) => {
              const p = config.placements[key] || { enabled: false, code: "", paragraphTargets: "" };
              return (
                <div
                  key={key}
                  className={`rounded-xl border transition-all ${p.enabled ? "border-primary-200 bg-primary-50/30 ring-1 ring-primary-500/10" : "border-gray-200"}`}
                >
                  <div className="p-5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          id={`placement-${key}`}
                          checked={p.enabled}
                          onChange={(e) => updatePlacement(key, "enabled", e.target.checked)}
                          className="w-5 h-5 rounded border-gray-300 text-primary-600 focus:ring-primary-500 cursor-pointer"
                        />
                        <div>
                          <label htmlFor={`placement-${key}`} className="font-medium text-gray-900 cursor-pointer select-none">
                            {label}
                          </label>
                          <p className="text-xs text-gray-400 mt-0.5">{desc}</p>
                        </div>
                      </div>
                      {p.enabled && (
                        <span className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full bg-green-50 text-green-700">
                          <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                          Active
                        </span>
                      )}
                    </div>

                    {p.enabled && (
                      <div className="mt-4 ml-8 space-y-3">
                        {hasParagraphOpts && (
                          <div>
                            <label className="block text-xs font-medium text-gray-500 mb-1">
                              Insert after paragraph(s)
                            </label>
                            <input
                              type="text"
                              value={p.paragraphTargets || "3"}
                              onChange={(e) => updatePlacement(key, "paragraphTargets", e.target.value)}
                              className="w-full max-w-xs px-3 py-2 border border-gray-300 rounded-lg text-sm font-mono focus:outline-none focus:ring-2 focus:ring-primary-500"
                              placeholder='e.g. "3", "1,3,5", or "random"'
                            />
                            <p className="text-xs text-gray-400 mt-1">
                              Comma-separated numbers (e.g. 1,3,5) or type &quot;random&quot; for a random paragraph
                            </p>
                          </div>
                        )}
                        <div>
                          <label className="block text-xs font-medium text-gray-500 mb-1">Ad Code</label>
                          <textarea
                            rows={3}
                            value={p.code}
                            onChange={(e) => updatePlacement(key, "code", e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm font-mono focus:outline-none focus:ring-2 focus:ring-primary-500"
                            placeholder="<div>Ad code here...</div>"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* === ads.txt === */}
        <section className="bg-white rounded-2xl border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-1">ads.txt</h3>
          <p className="text-sm text-gray-500 mb-4">Served at <code className="bg-gray-100 px-1.5 py-0.5 rounded text-xs font-mono">/ads.txt</code></p>
          <textarea
            rows={5}
            value={config.adsTxt}
            onChange={(e) => setConfig({ ...config, adsTxt: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm font-mono focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            placeholder="google.com, pub-0000000000000000, DIRECT, f08c47fec0942fa0"
          />
        </section>

      </div>
    </div>
  );
}
