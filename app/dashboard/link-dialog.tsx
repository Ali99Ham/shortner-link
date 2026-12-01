"use client";

import { useId, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { createLink, updateLink } from "./actions";

type EditableLink = {
  id: number;
  slug: string;
  destinationUrl: string;
};

export function LinkDialog({
  link,
  triggerLabel,
  triggerIcon,
}: {
  link?: EditableLink;
  triggerLabel: string;
  triggerIcon?: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [destinationUrl, setDestinationUrl] = useState(
    link?.destinationUrl ?? ""
  );
  const [slug, setSlug] = useState(link?.slug ?? "");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const inputId = useId();
  const destinationId = `${inputId}-destination`;
  const slugId = `${inputId}-slug`;

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const result = link
        ? await updateLink({ id: link.id, destinationUrl, slug })
        : await createLink({
            destinationUrl,
            slug: slug.trim() || undefined,
          });

      if (!result.success) {
        setError(result.message);
        return;
      }

      setOpen(false);
    } catch {
      setError("We couldn’t save your link. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        setOpen(nextOpen);
        if (nextOpen) setError("");
      }}
    >
      <DialogTrigger render={<Button />}>
        {triggerIcon}
        {triggerLabel}
      </DialogTrigger>
      <DialogContent>
        <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>{link ? "Edit link" : "Create a short link"}</DialogTitle>
            <DialogDescription>
              {link
                ? "Update the destination or change your short link name."
                : "Paste a destination URL and choose a short name if you like."}
            </DialogDescription>
          </DialogHeader>

          <FieldGroup>
            <Field>
              <FieldLabel htmlFor={destinationId}>Destination URL</FieldLabel>
              <Input
                id={destinationId}
                type="url"
                autoComplete="url"
                placeholder="https://example.com/your-page"
                value={destinationUrl}
                onChange={(event) => setDestinationUrl(event.target.value)}
                required
              />
              <FieldDescription>
                Use a complete URL beginning with http:// or https://.
              </FieldDescription>
            </Field>
            <Field>
              <FieldLabel htmlFor={slugId}>Short link name</FieldLabel>
              <Input
                id={slugId}
                autoComplete="off"
                placeholder={link ? "your-link-name" : "auto-generated"}
                value={slug}
                onChange={(event) => setSlug(event.target.value)}
                required={Boolean(link)}
                maxLength={64}
              />
              <FieldDescription>
                Lowercase letters, numbers, and hyphens only.
                {!link && " Leave blank to generate one automatically."}
              </FieldDescription>
            </Field>
          </FieldGroup>

          {error && <FieldError>{error}</FieldError>}

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              disabled={isSubmitting}
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting
                ? "Saving…"
                : link
                  ? "Save changes"
                  : "Create link"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
