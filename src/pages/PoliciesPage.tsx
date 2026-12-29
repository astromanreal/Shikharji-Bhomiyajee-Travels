import { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Check,
  Plus,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { DEFAULT_POLICY_RULES } from '../data/siteData';
import type { PolicyRule } from '../types';

interface PoliciesPageProps {
  rules: PolicyRule[];
  onSaveRules: (rules: PolicyRule[]) => void;
  onNavigateContact: () => void;
}

export function PoliciesPage({
  rules,
  onSaveRules,
  onNavigateContact,
}: PoliciesPageProps) {
  const [manageMode, setManageMode] = useState(false);
  const [draftRules, setDraftRules] = useState<PolicyRule[]>(rules);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('Booking');
  const [newDesc, setNewDesc] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);

  const visiblePublicRules = rules.filter((r) => r.enabled);

  const openManage = () => {
    setDraftRules(rules);
    setManageMode(true);
  };

  const persistAndNotify = (next: PolicyRule[]) => {
    onSaveRules(next);
    setDraftRules(next);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2600);
  };

  const handleUpdate = (id: string, patch: Partial<PolicyRule>) => {
    setDraftRules((prev) =>
      prev.map((rule) => (rule.id === id ? { ...rule, ...patch } : rule))
    );
  };

  const handleMove = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= draftRules.length) return;
    const copy = [...draftRules];
    [copy[index], copy[target]] = [copy[target], copy[index]];
    setDraftRules(copy);
  };

  const handleDelete = (id: string) => {
    setDraftRules((prev) => prev.filter((r) => r.id !== id));
  };

  const handleAddRule = () => {
    if (!newTitle.trim() || !newDesc.trim()) return;
    const added: PolicyRule = {
      id: `rule-${Date.now()}`,
      title: newTitle.trim(),
      category: newCategory.trim() || 'General',
      description: newDesc.trim(),
      enabled: true,
    };
    setDraftRules((prev) => [...prev, added]);
    setNewTitle('');
    setNewDesc('');
  };

  const handleSaveAll = () => {
    persistAndNotify(draftRules);
    setManageMode(false);
  };

  const handleResetDefaults = () => {
    persistAndNotify(DEFAULT_POLICY_RULES);
    setManageMode(false);
  };

  return (
    <div className="page-enter">
      {/* Header */}
      <section className="border-b border-[#E2E2DA] bg-[#F4F4F0]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 md:py-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium text-[#525860]">
              Booking Terms &amp; Policies
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#14181F] tracking-tight [text-wrap:balance]">
              Clear, flexible basic rules for smooth travel.
            </h1>
            <p className="text-[15px] text-[#525860] leading-relaxed">
              These standard guidelines help avoid confusion on IDs, slot confirmations,
              fuel/tolls, night halts, and cancellations. In this client-ready demo, the
              business owner can customize, reorder, add, or hide rules freely.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {savedNotice && (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1B4332]">
                <Check className="w-3.5 h-3.5" />
                Rules updated
              </span>
            )}
            {!manageMode ? (
              <button
                type="button"
                onClick={openManage}
                className="px-4 py-2.5 text-xs font-semibold text-[#14181F] bg-white border border-[#D4D4CB] hover:bg-[#F9F9F6] rounded-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                Customize Rules (Client Demo)
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={handleResetDefaults}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#525860] hover:text-[#14181F] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset Defaults
                </button>
                <button
                  type="button"
                  onClick={() => setManageMode(false)}
                  className="px-3.5 py-2 text-xs font-medium text-[#525860] bg-white border border-[#D4D4CB] rounded-sm hover:bg-[#F9F9F6] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSaveAll}
                  className="px-4 py-2 text-xs font-semibold text-white bg-[#1B4332] hover:bg-[#143326] rounded-sm cursor-pointer"
                >
                  Save Rules
                </button>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14 md:py-16">
        {!manageMode ? (
          <div className="space-y-12">
            {visiblePublicRules.length === 0 ? (
              <div className="p-8 border border-[#E2E2DA] bg-[#F9F9F6] rounded-sm text-center space-y-3">
                <p className="text-sm text-[#525860]">
                  No policy rules are currently enabled for public display.
                </p>
                <button
                  type="button"
                  onClick={openManage}
                  className="text-sm font-semibold text-[#1B4332] underline underline-offset-4 cursor-pointer"
                >
                  Manage or restore default rules
                </button>
              </div>
            ) : (
              <div className="divide-y divide-[#E2E2DA] border-y border-[#E2E2DA]">
                {visiblePublicRules.map((rule, idx) => (
                  <article
                    key={rule.id}
                    className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-7 items-baseline"
                  >
                    <div className="md:col-span-4 space-y-1">
                      <p className="text-xs font-mono text-[#525860] tabular-nums">
                        {String(idx + 1).padStart(2, '0')} · {rule.category}
                      </p>
                      <h2 className="font-serif text-2xl font-semibold text-[#14181F]">
                        {rule.title}
                      </h2>
                    </div>
                    <p className="md:col-span-8 text-sm sm:text-[15px] text-[#323840] leading-relaxed max-w-2xl">
                      {rule.description}
                    </p>
                  </article>
                ))}
              </div>
            )}

            <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs text-[#525860] max-w-xl leading-relaxed">
                Final booking terms are confirmed over call or WhatsApp before trip
                dispatch. Special exemptions (e.g., sangh bulk bookings or medical delays)
                can be discussed directly.
              </p>
              <button
                type="button"
                onClick={onNavigateContact}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-[#1B4332] hover:bg-[#143326] rounded-sm transition-colors cursor-pointer self-start sm:self-auto whitespace-nowrap"
              >
                Ask About Terms
              </button>
            </div>
          </div>
        ) : (
          /* Customizable Client Editor */
          <div className="space-y-8">
            <div className="p-4 bg-[#F9F9F6] border border-[#D9D9CF] rounded-sm text-xs text-[#525860] leading-relaxed">
              Changes made here are saved locally in your browser for demo review. Toggle
              visibility, reorder items, edit phrasing, or add new policies below, then
              click <strong className="text-[#14181F]">Save Rules</strong>.
            </div>

            <div className="space-y-4">
              {draftRules.map((rule, idx) => (
                <div
                  key={rule.id}
                  className="bg-white border border-[#E2E2DA] rounded-sm p-5 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <label className="inline-flex items-center gap-2 text-xs font-medium text-[#14181F] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={rule.enabled}
                        onChange={(e) =>
                          handleUpdate(rule.id, { enabled: e.target.checked })
                        }
                        className="accent-[#1B4332] w-4 h-4"
                      />
                      <span>Show publicly ({rule.enabled ? 'Visible' : 'Hidden'})</span>
                    </label>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        aria-label="Move rule up"
                        disabled={idx === 0}
                        onClick={() => handleMove(idx, -1)}
                        className="p-1.5 text-[#525860] hover:text-[#14181F] disabled:opacity-30 border border-[#E2E2DA] rounded-sm cursor-pointer"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        aria-label="Move rule down"
                        disabled={idx === draftRules.length - 1}
                        onClick={() => handleMove(idx, 1)}
                        className="p-1.5 text-[#525860] hover:text-[#14181F] disabled:opacity-30 border border-[#E2E2DA] rounded-sm cursor-pointer"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        aria-label="Delete rule"
                        onClick={() => handleDelete(rule.id)}
                        className="p-1.5 text-red-700 hover:bg-red-50 border border-[#E2E2DA] rounded-sm cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                    <input
                      type="text"
                      value={rule.title}
                      onChange={(e) =>
                        handleUpdate(rule.id, { title: e.target.value })
                      }
                      aria-label="Rule title"
                      className="sm:col-span-3 h-10 px-3 text-sm font-medium bg-[#FCFCFB] border border-[#D4D4CB] rounded-sm text-[#14181F]"
                    />
                    <input
                      type="text"
                      value={rule.category}
                      onChange={(e) =>
                        handleUpdate(rule.id, { category: e.target.value })
                      }
                      aria-label="Rule category"
                      className="h-10 px-3 text-sm bg-[#FCFCFB] border border-[#D4D4CB] rounded-sm text-[#14181F]"
                    />
                  </div>

                  <textarea
                    rows={2}
                    value={rule.description}
                    onChange={(e) =>
                      handleUpdate(rule.id, { description: e.target.value })
                    }
                    aria-label="Rule description"
                    className="w-full p-3 text-sm bg-[#FCFCFB] border border-[#D4D4CB] rounded-sm text-[#323840]"
                  />
                </div>
              ))}
            </div>

            {/* Add New Rule Form */}
            <div className="bg-[#F4F4F0] border border-[#E2E2DA] rounded-sm p-6 space-y-4">
              <h2 className="font-serif text-xl font-semibold text-[#14181F]">
                Add a Custom Rule
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <input
                  type="text"
                  placeholder="Rule heading (e.g., Peak Season Advance)"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="sm:col-span-3 h-10 px-3 text-sm bg-white border border-[#D4D4CB] rounded-sm"
                />
                <input
                  type="text"
                  placeholder="Category"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  className="h-10 px-3 text-sm bg-white border border-[#D4D4CB] rounded-sm"
                />
              </div>
              <textarea
                rows={2}
                placeholder="Write clear terms to display to travelers..."
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                className="w-full p-3 text-sm bg-white border border-[#D4D4CB] rounded-sm"
              />
              <button
                type="button"
                disabled={!newTitle.trim() || !newDesc.trim()}
                onClick={handleAddRule}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#14181F] bg-white border border-[#D4D4CB] hover:bg-[#FCFCFB] disabled:opacity-40 rounded-sm cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Rule to Draft
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
