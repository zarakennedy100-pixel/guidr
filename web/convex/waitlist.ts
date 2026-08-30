import { mutation } from "./_generated/server";
import { v } from "convex/values";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const join = mutation({
  args: {
    email: v.string(),
    company: v.string(),
  },
  handler: async (mutationContext, { email, company }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const trimmedCompany = company.trim();

    if (!EMAIL_PATTERN.test(normalizedEmail)) {
      throw new Error("Please enter a valid email address.");
    }

    const existingSignup = await mutationContext.db
      .query("waitlist")
      .withIndex("by_email", (query) => query.eq("email", normalizedEmail))
      .unique();

    // Re-submitting the same email should look like success to the visitor
    // rather than creating a duplicate row.
    if (existingSignup) {
      return { alreadyOnWaitlist: true };
    }

    await mutationContext.db.insert("waitlist", {
      email: normalizedEmail,
      company: trimmedCompany,
      submittedAt: Date.now(),
    });

    return { alreadyOnWaitlist: false };
  },
});
