import { useState } from "react";
import { getCommentsByArticle, mockComments } from "@/lib/mockData";
import { relativeTime } from "@/lib/formatTime";

interface CommentSectionProps {
  articleId: string;
}

export default function CommentSection({ articleId }: CommentSectionProps) {
  const [comments, setComments] = useState(getCommentsByArticle(articleId));
  const [username, setUsername] = useState("");
  const [commentText, setCommentText] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !commentText.trim()) return;

    const newComment = {
      id: `c-${Date.now()}`,
      articleId,
      username: username.trim(),
      comment: commentText.trim(),
      timestamp: new Date().toISOString(),
    };

    setComments((prev) => [newComment, ...prev]);
    setCommentText("");
  };

  return (
    <section className="mt-12 pt-8 border-t border-border">
      <h2 className="font-headline text-xl font-bold text-foreground mb-6">
        Comments ({comments.length})
      </h2>

      {/* Add comment form */}
      <form onSubmit={handleSubmit} className="mb-8 space-y-3">
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Your name"
          className="w-full border border-border bg-background px-4 py-3 font-body text-sm text-foreground placeholder:text-stone outline-none focus:border-signal"
        />
        <textarea
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
          placeholder="Write a comment..."
          rows={3}
          className="w-full border border-border bg-background px-4 py-3 font-body text-sm text-foreground placeholder:text-stone outline-none focus:border-signal resize-none"
        />
        <button
          type="submit"
          className="bg-foreground text-background font-body text-sm font-semibold px-6 py-2.5 hover:bg-signal transition-colors"
        >
          Post Comment
        </button>
      </form>

      {/* Comments list */}
      <div className="space-y-0">
        {comments.map((comment) => (
          <div key={comment.id} className="py-4 border-b border-border last:border-0">
            <div className="flex items-center gap-3 mb-2">
              <span className="font-body text-sm font-bold text-foreground">
                {comment.username}
              </span>
              <span className="font-body text-xs text-stone">
                {relativeTime(comment.timestamp)}
              </span>
            </div>
            <p className="font-body text-sm text-foreground leading-relaxed">
              {comment.comment}
            </p>
          </div>
        ))}
        {comments.length === 0 && (
          <p className="font-body text-sm text-stone py-4">
            No comments yet. Be the first to comment.
          </p>
        )}
      </div>
    </section>
  );
}
