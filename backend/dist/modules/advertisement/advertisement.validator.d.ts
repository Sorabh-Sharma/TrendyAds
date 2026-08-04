import { z } from 'zod';
export declare const createAdSchema: z.ZodObject<{
    title: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    type: z.ZodDefault<z.ZodEnum<["BANNER", "VIDEO", "NATIVE", "SPONSORED"]>>;
    mediaUrl: z.ZodUnion<[z.ZodOptional<z.ZodString>, z.ZodLiteral<"">]>;
    targetUrl: z.ZodUnion<[z.ZodOptional<z.ZodString>, z.ZodLiteral<"">]>;
    tags: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    budget: z.ZodOptional<z.ZodNumber>;
    campaignId: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    title: string;
    type: "BANNER" | "VIDEO" | "NATIVE" | "SPONSORED";
    description?: string | undefined;
    mediaUrl?: string | undefined;
    targetUrl?: string | undefined;
    tags?: string[] | undefined;
    budget?: number | undefined;
    campaignId?: string | undefined;
}, {
    title: string;
    description?: string | undefined;
    type?: "BANNER" | "VIDEO" | "NATIVE" | "SPONSORED" | undefined;
    mediaUrl?: string | undefined;
    targetUrl?: string | undefined;
    tags?: string[] | undefined;
    budget?: number | undefined;
    campaignId?: string | undefined;
}>;
export declare const updateAdSchema: z.ZodObject<{
    title: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    type: z.ZodOptional<z.ZodDefault<z.ZodEnum<["BANNER", "VIDEO", "NATIVE", "SPONSORED"]>>>;
    mediaUrl: z.ZodOptional<z.ZodUnion<[z.ZodOptional<z.ZodString>, z.ZodLiteral<"">]>>;
    targetUrl: z.ZodOptional<z.ZodUnion<[z.ZodOptional<z.ZodString>, z.ZodLiteral<"">]>>;
    tags: z.ZodOptional<z.ZodOptional<z.ZodArray<z.ZodString, "many">>>;
    budget: z.ZodOptional<z.ZodOptional<z.ZodNumber>>;
    campaignId: z.ZodOptional<z.ZodOptional<z.ZodString>>;
} & {
    status: z.ZodOptional<z.ZodEnum<["DRAFT", "PENDING_REVIEW", "ACTIVE", "PAUSED", "REJECTED", "ARCHIVED"]>>;
}, "strip", z.ZodTypeAny, {
    title?: string | undefined;
    description?: string | undefined;
    type?: "BANNER" | "VIDEO" | "NATIVE" | "SPONSORED" | undefined;
    status?: "DRAFT" | "PENDING_REVIEW" | "ACTIVE" | "PAUSED" | "REJECTED" | "ARCHIVED" | undefined;
    mediaUrl?: string | undefined;
    targetUrl?: string | undefined;
    tags?: string[] | undefined;
    budget?: number | undefined;
    campaignId?: string | undefined;
}, {
    title?: string | undefined;
    description?: string | undefined;
    type?: "BANNER" | "VIDEO" | "NATIVE" | "SPONSORED" | undefined;
    status?: "DRAFT" | "PENDING_REVIEW" | "ACTIVE" | "PAUSED" | "REJECTED" | "ARCHIVED" | undefined;
    mediaUrl?: string | undefined;
    targetUrl?: string | undefined;
    tags?: string[] | undefined;
    budget?: number | undefined;
    campaignId?: string | undefined;
}>;
//# sourceMappingURL=advertisement.validator.d.ts.map