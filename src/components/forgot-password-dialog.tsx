import { useEffect, useState } from "react";
import { Loader2, MailCheck } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type ForgotPasswordDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialEmail: string;
};

export function ForgotPasswordDialog({
  open,
  onOpenChange,
  initialEmail,
}: ForgotPasswordDialogProps) {
  const [email, setEmail] = useState(initialEmail);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sentTo, setSentTo] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setEmail(initialEmail);
    setError(null);
    setSentTo(null);
  }, [initialEmail, open]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const registeredEmail = email.trim();

    setLoading(true);
    setError(null);

    try {
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(registeredEmail, {
        redirectTo: `${window.location.origin}/reset-password`,
      });

      if (resetError) {
        setError(resetError.message);
        toast.error(resetError.message);
        return;
      }

      setSentTo(registeredEmail);
      toast.success("Password reset email sent");
    } catch {
      const message = "We couldn't send the reset email. Check your connection and try again.";
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[calc(100%-2rem)] max-w-md rounded-lg">
        <DialogHeader>
          <DialogTitle>Reset your password</DialogTitle>
          <DialogDescription>
            Enter your registered email address and we&apos;ll send you a secure password reset link.
          </DialogDescription>
        </DialogHeader>

        {sentTo ? (
          <div className="space-y-5" role="status" aria-live="polite">
            <div className="rounded-lg border border-success/30 bg-success/10 p-4 text-sm">
              <MailCheck className="mb-3 h-6 w-6 text-success" />
              <p className="font-medium">Check your email</p>
              <p className="mt-1 text-muted-foreground">
                A password reset link has been sent to <span className="font-medium text-foreground">{sentTo}</span>.
              </p>
            </div>
            <Button type="button" className="w-full" onClick={() => onOpenChange(false)}>
              Back to sign in
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="recovery-email">Registered email</Label>
              <Input
                id="recovery-email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                required
                autoFocus
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </div>

            {error && (
              <p role="alert" className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
                {error}
              </p>
            )}

            <Button type="submit" disabled={loading} className="w-full">
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Send reset email
            </Button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
