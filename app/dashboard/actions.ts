"use server";

import { randomBytes } from "node:crypto";
import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import {
  createLinkForUser,
  deleteLinkForUser,
  linkSlugExists,
  updateLinkForUser,
} from "@/data/links";

const destinationUrlSchema = z.url({ protocol: /^https?$/ });
const slugSchema = z
  .string()
  .trim()
  .transform((slug) => slug.toLowerCase())
  .pipe(
    z
      .string()
      .min(1, "Enter a short link name.")
      .max(64, "Short link names can be up to 64 characters.")
      .regex(
        /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
        "Use lowercase letters, numbers, and single hyphens."
      )
  );

const createLinkSchema = z
  .object({
    destinationUrl: destinationUrlSchema,
    slug: z.string().trim().optional(),
  })
  .strict();

const updateLinkSchema = z
  .object({
    id: z.number().int().positive(),
    destinationUrl: destinationUrlSchema,
    slug: slugSchema,
  })
  .strict();

const deleteLinkSchema = z
  .object({
    id: z.number().int().positive(),
  })
  .strict();

export type LinkActionResult =
  | { success: true }
  | { success: false; message: string };

export async function createLink(input: {
  destinationUrl: string;
  slug?: string;
}): Promise<LinkActionResult> {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("Unauthorized");
  }

  const parsedInput = createLinkSchema.safeParse(input);

  if (!parsedInput.success) {
    return {
      success: false,
      message: parsedInput.error.issues[0]?.message ?? "Check your link details.",
    };
  }

  const slug = parsedInput.data.slug
    ? slugSchema.safeParse(parsedInput.data.slug)
    : undefined;

  if (slug && !slug.success) {
    return {
      success: false,
      message: slug.error.issues[0]?.message ?? "Check your short link name.",
    };
  }

  let resolvedSlug = slug?.success
    ? slug.data
    : randomBytes(5).toString("hex");

  if (await linkSlugExists(resolvedSlug)) {
    if (parsedInput.data.slug) {
      return {
        success: false,
        message: "That short link name is already in use.",
      };
    }

    for (let attempt = 0; attempt < 4; attempt += 1) {
      resolvedSlug = randomBytes(5).toString("hex");
      if (!(await linkSlugExists(resolvedSlug))) {
        break;
      }
    }

    if (await linkSlugExists(resolvedSlug)) {
      return {
        success: false,
        message: "Could not generate an available short link. Try again.",
      };
    }
  }

  await createLinkForUser({
    userId,
    slug: resolvedSlug,
    destinationUrl: parsedInput.data.destinationUrl,
  });
  revalidatePath("/dashboard");

  return { success: true };
}

export async function updateLink(input: {
  id: number;
  destinationUrl: string;
  slug: string;
}): Promise<LinkActionResult> {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("Unauthorized");
  }

  const parsedInput = updateLinkSchema.safeParse(input);

  if (!parsedInput.success) {
    return {
      success: false,
      message: parsedInput.error.issues[0]?.message ?? "Check your link details.",
    };
  }

  if (
    await linkSlugExists(parsedInput.data.slug, parsedInput.data.id)
  ) {
    return {
      success: false,
      message: "That short link name is already in use.",
    };
  }

  const updated = await updateLinkForUser({
    ...parsedInput.data,
    userId,
  });

  if (!updated) {
    return { success: false, message: "That link could not be found." };
  }

  revalidatePath("/dashboard");
  return { success: true };
}

export async function deleteLink(input: {
  id: number;
}): Promise<LinkActionResult> {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("Unauthorized");
  }

  const parsedInput = deleteLinkSchema.safeParse(input);

  if (!parsedInput.success) {
    return {
      success: false,
      message: "That link could not be found.",
    };
  }

  const deleted = await deleteLinkForUser({
    ...parsedInput.data,
    userId,
  });

  if (!deleted) {
    return { success: false, message: "That link could not be found." };
  }

  revalidatePath("/dashboard");
  return { success: true };
}
