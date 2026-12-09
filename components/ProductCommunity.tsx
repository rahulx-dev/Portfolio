"use client";

import { useEffect, useRef, useState, FormEvent } from "react";
import MagneticButton from "./MagneticButton";

interface ReviewItem {
  id: string;
  name: string;
  rating: number;
  comment: string;
  createdAt: string;
  updatedAt: string;
  isOwner: boolean;
}

interface CommunityState {
  totalDownloads: number | null;
  totalUsers: number | null;
  reviewCount: number;
  averageRating: number | null;
  reviews: ReviewItem[];
}

const MIN_COMMENT = 20;
const MAX_COMMENT = 500;

function formatDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return "";
  }
}

function StarRow({
  value,
  onChange,
  readonly = false,
}: {
  value: number;
  onChange?: (val: number) => void;
  readonly?: boolean;
}) {
  return (
    <div className="inline-flex items-center gap-1" role={readonly ? undefined : "radiogroup"} aria-label="Star rating">
      {[1, 2, 3, 4, 5].map((star) => {
        const active = star <= value;
        if (readonly) {
          return (
            <span
              key={star}
              aria-hidden="true"
              className={`text-sm ${active ? "text-[#A3E635]" : "text-[#333333]"}`}
            >
              ★
            </span>
          );
        }
        return (
          <button
            key={star}
            type="button"
            role="radio"
            aria-checked={value === star}
            aria-label={`${star} star${star > 1 ? "s" : ""}`}
            onClick={() => onChange?.(star)}
            className={`min-h-[44px] min-w-[38px] flex items-center justify-center text-lg transition-transform active:scale-90 cursor-pointer ${
              active ? "text-[#A3E635]" : "text-[#404040] hover:text-[#8F8F8F]"
            }`}
          >
            ★
          </button>
        );
      })}
    </div>
  );
}

export default function ProductCommunity({ slug }: { slug: string }) {
  const [data, setData] = useState<CommunityState>({
    totalDownloads: null,
    totalUsers: null,
    reviewCount: 0,
    averageRating: null,
    reviews: [],
  });
  const [loading, setLoading] = useState(true);

  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [botField, setBotField] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [formMsg, setFormMsg] = useState<{ type: "error" | "success"; text: string } | null>(null);
  const startedAtRef = useRef<number>(0);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editRating, setEditRating] = useState(5);
  const [editComment, setEditComment] = useState("");
  const [savingEdit, setSavingEdit] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    startedAtRef.current = Date.now();

    const load = async () => {
      try {
        const res = await fetch(`/api/products/${slug}/reviews`, { cache: "no-store" });
        if (!res.ok || !active) return;
        const json = await res.json();
        if (!active) return;
        setData({
          totalDownloads: typeof json.totalDownloads === "number" ? json.totalDownloads : 0,
          totalUsers: typeof json.totalUsers === "number" ? json.totalUsers : 0,
          reviewCount: typeof json.reviewCount === "number" ? json.reviewCount : 0,
          averageRating: typeof json.averageRating === "number" ? json.averageRating : null,
          reviews: Array.isArray(json.reviews) ? json.reviews : [],
        });
      } catch {
        // Keep UI graceful if offline
      } finally {
        if (active) setLoading(false);
      }
    };

    load();

    const onStatsUpdated = (e: Event) => {
      const detail = (e as CustomEvent<{ slug: string; totalDownloads: number; totalUsers: number }>).detail;
      if (detail && detail.slug === slug) {
        setData((prev) => ({
          ...prev,
          totalDownloads: detail.totalDownloads,
          totalUsers: detail.totalUsers,
        }));
      }
    };

    const onDownloadClicked = (e: Event) => {
      const detail = (e as CustomEvent<{ slug: string }>).detail;
      if (detail && detail.slug === slug) {
        setData((prev) => ({
          ...prev,
          totalDownloads: prev.totalDownloads !== null ? prev.totalDownloads + 1 : prev.totalDownloads,
        }));
      }
    };

    const onVisibility = () => {
      if (document.visibilityState === "visible") load();
    };
    const timer = setInterval(() => {
      if (document.visibilityState === "visible") load();
    }, 20000);

    window.addEventListener("product-stats-updated", onStatsUpdated);
    window.addEventListener("product-download-clicked", onDownloadClicked);
    window.addEventListener("focus", load);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      active = false;
      clearInterval(timer);
      window.removeEventListener("product-stats-updated", onStatsUpdated);
      window.removeEventListener("product-download-clicked", onDownloadClicked);
      window.removeEventListener("focus", load);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [slug]);

  const myReview = data.reviews.find((r) => r.isOwner);
  const hasMyReview = Boolean(myReview);

  useEffect(() => {
    if (!hasMyReview) {
      startedAtRef.current = Date.now();
    }
  }, [hasMyReview]);
  const trimmedCommentLen = comment.trim().length;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormMsg(null);

    if (name.trim().length < 2) {
      setFormMsg({ type: "error", text: "Enter your name (at least 2 characters)." });
      return;
    }
    if (trimmedCommentLen < MIN_COMMENT) {
      setFormMsg({ type: "error", text: `Write at least ${MIN_COMMENT} characters for a genuine review.` });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(`/api/products/${slug}/reviews`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          rating,
          comment: comment.trim(),
          botField,
          startedAt: startedAtRef.current || Date.now(),
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setFormMsg({ type: "error", text: json?.error || "Could not post review." });
        return;
      }

      setName("");
      setComment("");
      setRating(5);
      startedAtRef.current = Date.now();
      setFormMsg({ type: "success", text: "Thanks! Your review is live." });
      setData((prev) => ({
        ...prev,
        totalDownloads: typeof json.totalDownloads === "number" ? json.totalDownloads : prev.totalDownloads,
        totalUsers: typeof json.totalUsers === "number" ? json.totalUsers : prev.totalUsers,
        reviewCount: typeof json.reviewCount === "number" ? json.reviewCount : prev.reviewCount,
        averageRating: typeof json.averageRating === "number" ? json.averageRating : prev.averageRating,
        reviews: Array.isArray(json.reviews) ? json.reviews : prev.reviews,
      }));
    } catch {
      setFormMsg({ type: "error", text: "Unable to post review right now." });
    } finally {
      setSubmitting(false);
    }
  };

  const handleSaveEdit = async (id: string) => {
    setActionError(null);
    if (editComment.trim().length < MIN_COMMENT) {
      setActionError(`Review must be at least ${MIN_COMMENT} characters.`);
      return;
    }

    setSavingEdit(true);
    try {
      const res = await fetch(`/api/products/${slug}/reviews`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id,
          rating: editRating,
          comment: editComment.trim(),
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setActionError(json?.error || "Unable to update review.");
        return;
      }
      setEditingId(null);
      setData((prev) => ({
        ...prev,
        reviewCount: typeof json.reviewCount === "number" ? json.reviewCount : prev.reviewCount,
        averageRating: typeof json.averageRating === "number" ? json.averageRating : prev.averageRating,
        reviews: Array.isArray(json.reviews) ? json.reviews : prev.reviews,
      }));
    } catch {
      setActionError("Unable to update review right now.");
    } finally {
      setSavingEdit(false);
    }
  };

  const handleDelete = async (id: string) => {
    setActionError(null);
    setDeleting(true);
    try {
      const res = await fetch(`/api/products/${slug}/reviews`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      const json = await res.json();
      if (!res.ok) {
        setActionError(json?.error || "Unable to delete review.");
        return;
      }
      setConfirmDeleteId(null);
      setEditingId(null);
      setData((prev) => ({
        ...prev,
        reviewCount: typeof json.reviewCount === "number" ? json.reviewCount : prev.reviewCount,
        averageRating: typeof json.averageRating === "number" ? json.averageRating : prev.averageRating,
        reviews: Array.isArray(json.reviews) ? json.reviews : prev.reviews,
      }));
    } catch {
      setActionError("Unable to delete review right now.");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <section id="reviews" className="mb-20 sm:mb-28 scroll-mt-24">
      {/* Real-time Stats Strip */}
      <div className="mb-14">
        <p className="font-mono-label text-xs sm:text-sm text-[#A3E635] tracking-widest mb-4">
          LIVE METRICS
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          <div className="bg-[#141414] border border-[#262626] p-6">
            <span className="font-mono-label text-[11px] text-[#8F8F8F] tracking-widest block mb-2">
              TOTAL DOWNLOADS
            </span>
            <p className="font-heading text-3xl sm:text-4xl font-bold text-white tabular-nums">
              {data.totalDownloads !== null ? data.totalDownloads : "—"}
            </p>
          </div>

          <div className="bg-[#141414] border border-[#262626] p-6">
            <span className="font-mono-label text-[11px] text-[#8F8F8F] tracking-widest block mb-2">
              TOTAL USERS
            </span>
            <p className="font-heading text-3xl sm:text-4xl font-bold text-white tabular-nums">
              {data.totalUsers !== null ? data.totalUsers : "—"}
            </p>
          </div>

          <div className="bg-[#141414] border border-[#262626] p-6">
            <span className="font-mono-label text-[11px] text-[#8F8F8F] tracking-widest block mb-2">
              CUSTOMER REVIEWS
            </span>
            <p className="font-heading text-3xl sm:text-4xl font-bold text-[#A3E635] tabular-nums">
              {data.averageRating !== null
                ? `★ ${data.averageRating} (${data.reviewCount})`
                : data.reviewCount}
            </p>
          </div>
        </div>
      </div>

      {/* Customer Reviews + Form */}
      <div className="mb-10">
        <p className="font-mono-label text-xs sm:text-sm text-[#A3E635] tracking-widest mb-3">
          CUSTOMER REVIEWS
        </p>
        <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight uppercase mb-2">
          Real user feedback
        </h2>
        <p className="font-body text-sm sm:text-base text-[#A3A3A3]">
          No login needed. One review per network, minimum 20 characters.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-start">
        {/* Left: Write Review Box (or Your Review notice) */}
        <div className="lg:col-span-5 bg-[#141414] border border-[#262626] p-6 sm:p-8">
          {myReview ? (
            <div>
              <span className="font-mono-label text-xs text-[#A3E635] tracking-widest block mb-2">
                REVIEW SUBMITTED
              </span>
              <p className="font-heading text-xl font-bold text-white mb-2">
                Thanks, {myReview.name}.
              </p>
              <p className="font-body text-sm text-[#A3A3A3] leading-relaxed">
                You already posted a review from this network. You can edit or delete your review anytime from the list.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <p className="hidden" aria-hidden="true">
                <label>
                  Leave empty:
                  <input
                    name="bot-field"
                    tabIndex={-1}
                    autoComplete="off"
                    value={botField}
                    onChange={(e) => setBotField(e.target.value)}
                  />
                </label>
              </p>

              <div className="flex items-center justify-between">
                <span className="font-mono-label text-xs text-[#8F8F8F]">YOUR RATING</span>
                <StarRow value={rating} onChange={setRating} />
              </div>

              <div className="relative">
                <input
                  id={`review-name-${slug}`}
                  type="text"
                  required
                  maxLength={50}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder=" "
                  className="peer w-full px-4 pt-6 pb-2.5 bg-[#0F0F0F] border border-[#262626] focus:border-[#A3E635] focus:shadow-[0_0_0_3px_rgba(163,230,53,0.12)] text-white text-sm focus:outline-none transition-all"
                />
                <label
                  htmlFor={`review-name-${slug}`}
                  className="pointer-events-none absolute left-4 top-2 font-mono-label text-[10px] text-[#8F8F8F] transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-xs peer-focus:top-2 peer-focus:text-[10px] peer-focus:text-[#A3E635]"
                >
                  Your name
                </label>
              </div>

              <div>
                <div className="relative">
                  <textarea
                    id={`review-comment-${slug}`}
                    required
                    rows={4}
                    maxLength={MAX_COMMENT}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder=" "
                    className="peer w-full px-4 pt-6 pb-2.5 bg-[#0F0F0F] border border-[#262626] focus:border-[#A3E635] focus:shadow-[0_0_0_3px_rgba(163,230,53,0.12)] text-white text-sm focus:outline-none transition-all resize-none"
                  />
                  <label
                    htmlFor={`review-comment-${slug}`}
                    className="pointer-events-none absolute left-4 top-2 font-mono-label text-[10px] text-[#8F8F8F] transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-xs peer-focus:top-2 peer-focus:text-[10px] peer-focus:text-[#A3E635]"
                  >
                    Your review (min 20 chars)
                  </label>
                </div>
                <div className="mt-1.5 flex items-center justify-between font-mono-label text-[10px]">
                  <span className={trimmedCommentLen >= MIN_COMMENT ? "text-[#A3E635]" : "text-[#8F8F8F]"}>
                    {trimmedCommentLen}/{MIN_COMMENT} MIN CHARS
                  </span>
                  <span className="text-[#8F8F8F] tabular-nums">
                    {comment.length}/{MAX_COMMENT}
                  </span>
                </div>
              </div>

              {formMsg && (
                <p
                  role={formMsg.type === "error" ? "alert" : "status"}
                  className={`font-body text-xs p-3 border bg-[#0F0F0F] ${
                    formMsg.type === "error"
                      ? "border-[#7F1D1D] text-[#FCA5A5]"
                      : "border-[#A3E635]/50 text-[#A3E635]"
                  }`}
                >
                  {formMsg.text}
                </p>
              )}

              <MagneticButton className="w-full">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full min-h-[48px] px-8 py-3 bg-[#A3E635] hover:bg-white text-[#0A0A0A] font-mono-label text-xs sm:text-sm font-bold tracking-widest transition-colors rounded-full disabled:opacity-60 cursor-pointer"
                >
                  {submitting ? "POSTING..." : "POST REVIEW →"}
                </button>
              </MagneticButton>
            </form>
          )}
        </div>

        {/* Right: Reviews List */}
        <div className="lg:col-span-7 space-y-4">
          {actionError && (
            <p role="alert" className="font-body text-xs text-[#FCA5A5] bg-[#141414] border border-[#7F1D1D] p-3">
              {actionError}
            </p>
          )}

          {loading ? (
            <div className="bg-[#141414] border border-[#262626] p-8 font-mono-label text-xs text-[#8F8F8F]">
              LOADING REVIEWS...
            </div>
          ) : data.reviews.length === 0 ? (
            <div className="bg-[#141414] border border-[#262626] p-8">
              <p className="font-heading text-lg font-bold text-white mb-1">
                No reviews yet
              </p>
              <p className="font-body text-sm text-[#8F8F8F]">
                Be the first to share honest feedback after trying the app.
              </p>
            </div>
          ) : (
            data.reviews.map((rev) => {
              const isEditing = editingId === rev.id;
              const isConfirmingDelete = confirmDeleteId === rev.id;

              return (
                <div
                  key={rev.id}
                  className={`bg-[#141414] border p-6 sm:p-7 transition-colors ${
                    rev.isOwner ? "border-[#A3E635]/60" : "border-[#262626]"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                      <span className="font-heading text-base sm:text-lg font-bold text-white">
                        {rev.name}
                      </span>
                      {rev.isOwner && (
                        <span className="font-mono-label text-[10px] px-2 py-0.5 bg-[#0A0A0A] border border-[#A3E635] text-[#A3E635]">
                          YOU
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-3">
                      <StarRow value={rev.rating} readonly />
                      <span className="font-mono-label text-[10px] text-[#8F8F8F]">
                        {formatDate(rev.createdAt)}
                        {rev.updatedAt !== rev.createdAt ? " • EDITED" : ""}
                      </span>
                    </div>
                  </div>

                  {isEditing ? (
                    <div className="space-y-3 mt-4">
                      <div className="flex items-center justify-between">
                        <span className="font-mono-label text-[10px] text-[#8F8F8F]">UPDATE RATING</span>
                        <StarRow value={editRating} onChange={setEditRating} />
                      </div>
                      <textarea
                        rows={3}
                        maxLength={MAX_COMMENT}
                        value={editComment}
                        onChange={(e) => setEditComment(e.target.value)}
                        className="w-full p-3 bg-[#0F0F0F] border border-[#262626] focus:border-[#A3E635] text-white text-sm focus:outline-none resize-none"
                      />
                      <div className="flex items-center justify-between">
                        <span className="font-mono-label text-[10px] text-[#8F8F8F]">
                          {editComment.trim().length}/{MIN_COMMENT} MIN CHARS
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingId(null);
                              setActionError(null);
                            }}
                            className="min-h-[44px] px-4 font-mono-label text-xs text-[#8F8F8F] hover:text-white cursor-pointer"
                          >
                            CANCEL
                          </button>
                          <button
                            type="button"
                            disabled={savingEdit}
                            onClick={() => handleSaveEdit(rev.id)}
                            className="min-h-[44px] px-5 bg-[#A3E635] text-[#0A0A0A] font-mono-label text-xs font-bold rounded-full hover:bg-white transition-colors cursor-pointer disabled:opacity-60"
                          >
                            {savingEdit ? "SAVING..." : "SAVE"}
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <>
                      <p className="font-body text-sm sm:text-base text-[#D4D4D4] leading-relaxed whitespace-pre-line">
                        {rev.comment}
                      </p>

                      {rev.isOwner && (
                        <div className="mt-4 pt-3 border-t border-[#262626] flex flex-wrap items-center gap-4">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingId(rev.id);
                              setEditRating(rev.rating);
                              setEditComment(rev.comment);
                              setConfirmDeleteId(null);
                              setActionError(null);
                            }}
                            className="min-h-[44px] font-mono-label text-xs text-[#A3E635] hover:text-white transition-colors cursor-pointer"
                          >
                            EDIT
                          </button>

                          {isConfirmingDelete ? (
                            <div className="flex items-center gap-3">
                              <button
                                type="button"
                                disabled={deleting}
                                onClick={() => handleDelete(rev.id)}
                                className="min-h-[44px] font-mono-label text-xs text-[#FCA5A5] hover:text-white transition-colors cursor-pointer"
                              >
                                {deleting ? "DELETING..." : "CONFIRM DELETE"}
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="min-h-[44px] font-mono-label text-xs text-[#8F8F8F] hover:text-white cursor-pointer"
                              >
                                CANCEL
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(rev.id)}
                              className="min-h-[44px] font-mono-label text-xs text-[#8F8F8F] hover:text-[#FCA5A5] transition-colors cursor-pointer"
                            >
                              DELETE
                            </button>
                          )}
                        </div>
                      )}
                    </>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
