"use client";

import {
  Eye,
  EyeOff,
  Loader2,
  Pencil,
  Search,
  Settings,
  X,
} from "lucide-react";
import { useMemo, useState, type FormEvent, type ReactNode } from "react";

import {
  useSettingQuery,
  useSettingsQuery,
  useUpdateSettingMutation,
} from "@/src/features/admin/settings/hooks";
import type { AdminSetting } from "@/src/features/admin/settings/types";

const EMPTY_SETTINGS: AdminSetting[] = [];

function getErrorText(error: unknown, fallback: string) {
  return error instanceof Error ? error.message : fallback;
}

export function AdminSettingsPage({
  settingKeys,
}: {
  settingKeys: string[];
}) {
  const settingsQuery = useSettingsQuery();
  const [searchText, setSearchText] = useState("");
  const [settingToEdit, setSettingToEdit] = useState<AdminSetting | null>(null);
  const [revealedSettingIds, setRevealedSettingIds] = useState<Set<string>>(
    () => new Set(),
  );

  const settings = settingsQuery.data?.data ?? EMPTY_SETTINGS;
  const rows = useMemo(() => {
    const settingsByKey = new Map(
      settings.map((setting) => [setting.key, setting]),
    );
    const searchTerm = searchText.trim().toLocaleLowerCase();

    return settingKeys
      .map((key) => ({ key, setting: settingsByKey.get(key) ?? null }))
      .filter(
        ({ key, setting }) =>
          !searchTerm ||
          key.toLocaleLowerCase().includes(searchTerm) ||
          setting?.value.toLocaleLowerCase().includes(searchTerm),
      );
  }, [searchText, settingKeys, settings]);
  const queryError = settingsQuery.error
    ? getErrorText(settingsQuery.error, "Unable to load settings.")
    : "";

  const configuredCount = rows.filter((row) => row.setting).length;

  function toggleSettingValue(settingId: string) {
    setRevealedSettingIds((currentIds) => {
      const nextIds = new Set(currentIds);

      if (nextIds.has(settingId)) {
        nextIds.delete(settingId);
      } else {
        nextIds.add(settingId);
      }

      return nextIds;
    });
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--color-ocean)]">
            Configuration
          </p>
          <h1 className="mt-2 text-3xl font-bold text-[var(--color-deep-ocean)] sm:text-4xl">
            Settings
          </h1>
          <p className="mt-3 max-w-[720px] text-base leading-[1.7] text-[var(--color-muted)]">
            Edit values for the predefined site settings. Keys are fixed and
            settings must be seeded by the backend.
          </p>
        </div>
      </div>

      <section className="grid gap-4 sm:grid-cols-2">
        <SummaryCard label="Settings in catalog" value={settingKeys.length} />
        <SummaryCard label="Seeded settings" value={configuredCount} />
      </section>

      <section className="rounded-lg border border-black/5 bg-white p-4 shadow-[0_12px_30px_rgba(0,69,96,0.08)]">
        <label className="relative block sm:max-w-[480px]">
          <Search
            aria-hidden="true"
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-muted)]"
            size={18}
          />
          <span className="sr-only">Search settings</span>
          <input
            className="h-11 w-full rounded-lg border border-black/10 bg-white pl-10 pr-3 text-sm text-[var(--color-deep-ocean)] outline-none transition placeholder:text-[var(--color-muted)] focus:border-[var(--color-ocean)] focus:ring-4 focus:ring-orange-500/15"
            onChange={(event) => setSearchText(event.target.value)}
            placeholder="Search by key or value"
            type="search"
            value={searchText}
          />
        </label>
      </section>

      {queryError ? (
        <div
          className="flex flex-col gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 sm:flex-row sm:items-center sm:justify-between"
          role="alert"
        >
          <span>{queryError}</span>
          <button
            className="font-bold underline"
            onClick={() => void settingsQuery.refetch()}
            type="button"
          >
            Retry
          </button>
        </div>
      ) : null}

      <section className="overflow-hidden rounded-lg border border-black/5 bg-white shadow-[0_12px_30px_rgba(0,69,96,0.08)]">
        <div className="flex items-center justify-between border-b border-black/5 px-4 py-3">
          <p className="text-sm font-bold text-[var(--color-deep-ocean)]">
            Settings list
          </p>
          {settingsQuery.isFetching ? (
            <span className="flex items-center gap-2 text-xs font-semibold text-[var(--color-muted)]">
              <Loader2 className="animate-spin" size={15} />
              Updating
            </span>
          ) : null}
        </div>

        {!queryError && settingsQuery.isLoading ? (
          <div className="grid min-h-[320px] place-items-center text-[var(--color-deep-ocean)]">
            <div className="flex items-center gap-3 text-sm font-semibold">
              <Loader2 className="animate-spin" size={20} />
              <span>Loading settings</span>
            </div>
          </div>
        ) : null}

        {!queryError &&
        !settingsQuery.isLoading &&
        rows.length === 0 ? (
          <div className="grid min-h-[320px] place-items-center px-4 py-12 text-center">
            <div>
              <Settings
                className="mx-auto text-[var(--color-ocean)]"
                size={36}
              />
              <h2 className="mt-4 text-xl font-bold text-[var(--color-deep-ocean)]">
                No matching settings
              </h2>
              <p className="mt-2 text-sm text-[var(--color-muted)]">
                Try a different search term.
              </p>
            </div>
          </div>
        ) : null}

        {!queryError && !settingsQuery.isLoading && rows.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <thead className="border-b border-black/5 bg-slate-50 text-xs font-bold uppercase tracking-[0.12em] text-[var(--color-muted)]">
                <tr>
                  <th className="w-[240px] px-4 py-3.5">Key</th>
                  <th className="px-4 py-3.5">Value</th>
                  <th className="w-[150px] px-4 py-3.5">Updated</th>
                  <th className="w-[112px] px-4 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/5">
                {rows.map(({ key, setting }) => {
                  const isRevealed = setting
                    ? revealedSettingIds.has(setting.id)
                    : false;

                  return (
                    <tr
                      className="transition hover:bg-slate-50/60"
                      key={key}
                    >
                      <td className="break-all px-4 py-3.5 align-top font-mono text-sm font-semibold text-[var(--color-deep-ocean)]">
                        {key}
                      </td>
                      <td className="max-w-[520px] px-4 py-3.5 align-top">
                        {setting ? (
                          <div className="flex items-start gap-2">
                            <p className="line-clamp-3 min-w-0 flex-1 whitespace-pre-wrap break-words text-sm text-[var(--color-muted)]">
                              {setting.value === "#"
                                ? "Not configured (#)"
                                : isRevealed
                                  ? setting.value || "Empty value"
                                  : setting.value
                                    ? "••••••••••••"
                                    : "Empty value"}
                            </p>
                            {setting.value && setting.value !== "#" ? (
                              <button
                                aria-label={
                                  isRevealed
                                    ? `Hide value for ${key}`
                                    : `Reveal value for ${key}`
                                }
                                className="grid size-8 shrink-0 place-items-center rounded-lg border border-black/10 text-[var(--color-deep-ocean)] transition hover:border-[var(--color-ocean)] hover:text-[var(--color-ocean)]"
                                onClick={() =>
                                  toggleSettingValue(setting.id)
                                }
                                type="button"
                              >
                                {isRevealed ? (
                                  <EyeOff size={16} />
                                ) : (
                                  <Eye size={16} />
                                )}
                              </button>
                            ) : null}
                          </div>
                        ) : (
                          <span className="text-sm font-semibold text-amber-700">
                            Not seeded in database
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3.5 align-top text-xs text-[var(--color-muted)]">
                        {setting ? (
                          <time dateTime={setting.updatedAt}>
                            {new Date(setting.updatedAt).toLocaleDateString(
                              "en-GB",
                              {
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                              },
                            )}
                          </time>
                        ) : (
                          "—"
                        )}
                      </td>
                      <td className="px-4 py-3.5 align-top">
                        <div className="flex justify-end gap-2">
                          <button
                            aria-label={`Edit ${key}`}
                            className="grid size-9 place-items-center rounded-lg border border-black/10 text-[var(--color-deep-ocean)] transition hover:border-[var(--color-ocean)] hover:text-[var(--color-ocean)] disabled:cursor-not-allowed disabled:opacity-40"
                            disabled={!setting}
                            onClick={() => {
                              if (setting) {
                                setSettingToEdit(setting);
                              }
                            }}
                            type="button"
                          >
                            <Pencil size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : null}
      </section>

      {settingToEdit ? (
        <EditSettingPanel
          setting={settingToEdit}
          onClose={() => setSettingToEdit(null)}
        />
      ) : null}
    </div>
  );
}

function SummaryCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-lg border border-black/5 bg-white p-5 shadow-[0_12px_30px_rgba(0,69,96,0.08)]">
      <p className="text-sm font-semibold text-[var(--color-muted)]">{label}</p>
      <p className="mt-3 text-3xl font-bold text-[var(--color-deep-ocean)]">
        {value}
      </p>
    </div>
  );
}

function EditSettingPanel({
  onClose,
  setting,
}: {
  onClose: () => void;
  setting: AdminSetting;
}) {
  const settingQuery = useSettingQuery(setting.id);

  return (
    <ModalFrame
      eyebrow="Edit setting"
      onClose={onClose}
      title={setting.key}
    >
      {settingQuery.isLoading ? (
        <div className="grid min-h-56 place-items-center">
          <div className="flex items-center gap-3 text-sm font-semibold text-[var(--color-deep-ocean)]">
            <Loader2 className="animate-spin" size={20} />
            <span>Loading setting</span>
          </div>
        </div>
      ) : null}

      {settingQuery.error ? (
        <div className="space-y-4 p-5">
          <p
            className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            role="alert"
          >
            {getErrorText(settingQuery.error, "Unable to load setting.")}
          </p>
          <button
            className="h-10 rounded-lg border border-black/10 px-4 text-sm font-bold text-[var(--color-deep-ocean)]"
            onClick={() => void settingQuery.refetch()}
            type="button"
          >
            Retry
          </button>
        </div>
      ) : null}

      {settingQuery.data ? (
        <SettingForm
          initialSetting={settingQuery.data.data}
          onClose={onClose}
        />
      ) : null}
    </ModalFrame>
  );
}

function SettingForm({
  initialSetting,
  onClose,
}: {
  initialSetting: AdminSetting;
  onClose: () => void;
}) {
  const updateMutation = useUpdateSettingMutation();
  const [value, setValue] = useState(initialSetting.value);
  const [isValueVisible, setIsValueVisible] = useState(false);
  const [fieldError, setFieldError] = useState("");
  const isPending = updateMutation.isPending;
  const submitError = getErrorText(updateMutation.error, "");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFieldError("");

    if (!initialSetting.key) {
      setFieldError("The setting key is missing.");
      return;
    }

    updateMutation.mutate(
      { id: initialSetting.id, key: initialSetting.key, value },
      { onSuccess: onClose },
    );
  }

  return (
    <form className="space-y-5 p-5" onSubmit={handleSubmit}>
      <div>
        <p className="mb-2 text-sm font-semibold text-[var(--color-deep-ocean)]">
          Key (read-only)
        </p>
        <code className="block break-all rounded-lg bg-slate-50 px-3 py-2.5 font-mono text-sm text-[var(--color-deep-ocean)]">
          {initialSetting.key}
        </code>
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between gap-3">
          <span
            className="text-sm font-semibold text-[var(--color-deep-ocean)]"
            id="setting-value-label"
          >
            Value
          </span>
          {initialSetting ? (
            <button
              aria-pressed={isValueVisible}
              className="flex items-center gap-1.5 text-xs font-bold text-[var(--color-ocean)] hover:underline"
              onClick={() => setIsValueVisible((visible) => !visible)}
              type="button"
            >
              {isValueVisible ? <EyeOff size={15} /> : <Eye size={15} />}
              <span>{isValueVisible ? "Hide value" : "Reveal to edit"}</span>
            </button>
          ) : null}
        </div>

        {isValueVisible ? (
          <textarea
            className="min-h-36 w-full resize-y rounded-lg border border-black/10 px-3 py-2.5 font-mono text-sm text-[var(--color-deep-ocean)] outline-none focus:border-[var(--color-ocean)]"
            aria-labelledby="setting-value-label"
            onChange={(event) => setValue(event.target.value)}
            placeholder="Enter the setting value"
            value={value}
          />
        ) : (
          <div
            className="flex min-h-36 items-center justify-center rounded-lg border border-dashed border-black/15 bg-slate-50 px-4 text-center text-sm text-[var(--color-muted)]"
            aria-labelledby="setting-value-label"
          >
            {value ? "Value hidden. Reveal it to review or edit." : "Empty value"}
          </div>
        )}
        <p className="mt-2 text-xs leading-relaxed text-[var(--color-muted)]">
          The value is stored and sent as plain text. Keep its format exactly as
          required by the setting.
        </p>
      </div>

      {fieldError || submitError ? (
        <p
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          role="alert"
        >
          {fieldError || submitError}
        </p>
      ) : null}

      <div className="flex flex-col-reverse gap-2 border-t border-black/5 pt-5 sm:flex-row sm:justify-end">
        <button
          className="h-11 rounded-lg border border-black/10 px-4 text-sm font-bold text-[var(--color-deep-ocean)] transition hover:border-[var(--color-ocean)] disabled:opacity-60"
          disabled={isPending}
          onClick={onClose}
          type="button"
        >
          Cancel
        </button>
        <button
          className="flex h-11 items-center justify-center gap-2 rounded-lg bg-[var(--color-ocean)] px-4 text-sm font-bold text-white transition hover:bg-[var(--color-deep-ocean)] disabled:cursor-not-allowed disabled:opacity-70"
          disabled={isPending}
          type="submit"
        >
          {isPending ? (
            <Loader2 className="animate-spin" size={18} />
          ) : (
            <Pencil size={17} />
          )}
          <span>
            {isPending
              ? "Saving..."
              : "Save value"}
          </span>
        </button>
      </div>
    </form>
  );
}

function ModalFrame({
  children,
  eyebrow,
  onClose,
  title,
}: {
  children: ReactNode;
  eyebrow: string;
  onClose: () => void;
  title: string;
}) {
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-[1px]">
      <section
        aria-labelledby="setting-modal-title"
        aria-modal="true"
        className="flex h-full w-full max-w-[640px] flex-col overflow-y-auto border-l border-[#dfe9e6] bg-white shadow-2xl"
        role="dialog"
      >
        <div className="flex items-center justify-between border-b border-black/5 px-5 py-4">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-ocean)]">
              {eyebrow}
            </p>
            <h2
              className="mt-1 truncate text-xl font-bold text-[var(--color-deep-ocean)]"
              id="setting-modal-title"
            >
              {title}
            </h2>
          </div>
          <button
            aria-label="Close settings panel"
            className="ml-3 grid size-9 shrink-0 place-items-center rounded-lg border border-black/10 text-[var(--color-deep-ocean)]"
            onClick={onClose}
            type="button"
          >
            <X size={18} />
          </button>
        </div>
        {children}
      </section>
    </div>
  );
}

