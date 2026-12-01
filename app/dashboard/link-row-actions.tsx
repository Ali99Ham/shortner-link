"use client";

import { useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { FieldError } from "@/components/ui/field";
import { deleteLink } from "./actions";
import { LinkDialog } from "./link-dialog";

type EditableLink = {
  id: number;
  slug: string;
  destinationUrl: string;
};

export function LinkRowActions({ link }: { link: EditableLink }) {
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [error, setError] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  async function handleDelete(event: React.MouseEvent<HTMLButtonElement>) {
    event.preventDefault();
    setError("");
    setIsDeleting(true);

    try {
      const result = await deleteLink({ id: link.id });

      if (!result.success) {
        setError(result.message);
        return;
      }

      setDeleteOpen(false);
    } catch {
      setError("We couldn’t delete this link. Please try again.");
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <>
      <LinkDialog
        link={link}
        triggerLabel="Edit"
        triggerIcon={<Pencil data-icon="inline-start" />}
      />
      <AlertDialog
        open={deleteOpen}
        onOpenChange={(open) => {
          setDeleteOpen(open);
          if (open) setError("");
        }}
      >
        <AlertDialogTrigger
          render={
            <Button
              variant="ghost"
              size="icon"
              aria-label={`Delete link ${link.slug}`}
            />
          }
        >
          <Trash2 aria-hidden="true" />
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this short link?</AlertDialogTitle>
            <AlertDialogDescription>
              The short link /{link.slug} will stop working and can’t be
              restored.
            </AlertDialogDescription>
          </AlertDialogHeader>
          {error && <FieldError>{error}</FieldError>}
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              disabled={isDeleting}
              onClick={handleDelete}
            >
              {isDeleting ? "Deleting…" : "Delete link"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
